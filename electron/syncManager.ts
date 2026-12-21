import { BSON } from 'bson';
import fs from 'node:fs/promises';
import { createReadStream, createWriteStream, existsSync, watch, type FSWatcher } from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream as WebReadableStream } from 'node:stream/web';
import type { BsonStore } from './bsonStore';
import type {
  BackupBrowseResult,
  BackupData,
  BackupFolderEntry,
  BackupItem,
  BackupProgress,
  ConnectedClient,
  FileMapData,
  SyncConfig,
  SyncOperation,
  SyncStatus,
} from '../src/types';

export function normalizePosixSubPath(raw: string): string {
  return raw
    .split(/[/\\]+/)
    .filter((seg) => seg && seg !== '.')
    .join('/');
}

export function resolveSafePath(rootDir: string, relPath: string): string | null {
  const base = path.resolve(rootDir);
  if (!relPath || !relPath.trim()) {
    return base;
  }
  const segments = relPath.split(/[/\\]+/).filter((seg) => seg && seg !== '.');
  if (segments.some((seg) => seg === '..')) {
    return null;
  }
  const resolved = path.resolve(base, ...segments);
  if (resolved !== base && !resolved.startsWith(base + path.sep)) {
    return null;
  }
  return resolved;
}

export async function listBackupDirectoryEntries(
  rootDir: string,
  rawSubPath = ''
): Promise<{ entries: BackupFolderEntry[]; subPath: string }> {
  const subPath = normalizePosixSubPath(rawSubPath);
  const targetDir = resolveSafePath(rootDir, subPath);
  if (!targetDir || !existsSync(targetDir)) {
    throw new Error('Folder not found.');
  }
  const dirStat = await fs.stat(targetDir);
  if (!dirStat.isDirectory()) {
    throw new Error('Selected path is not a folder.');
  }

  const dirents = await fs.readdir(targetDir, { withFileTypes: true });
  const entries: BackupFolderEntry[] = [];

  for (const dirent of dirents) {
    if (!dirent.isDirectory() && !dirent.isFile()) continue;
    const childPath = path.join(targetDir, dirent.name);
    let sizeBytes = 0;
    let modifiedAt: string | null = null;
    try {
      const stat = await fs.stat(childPath);
      sizeBytes = dirent.isDirectory() ? 0 : stat.size;
      modifiedAt = stat.mtime.toISOString();
    } catch {
      // keep defaults if stat fails on an entry
    }
    entries.push({
      name: dirent.name,
      relativePath: subPath ? `${subPath}/${dirent.name}` : dirent.name,
      kind: dirent.isDirectory() ? 'folder' : 'file',
      sizeBytes,
      modifiedAt,
    });
  }

  entries.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'folder' ? -1 : 1;
    return a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true });
  });

  return { entries, subPath };
}

function getLocalLanIps(): string[] {
  const nets = os.networkInterfaces();
  const ips: string[] = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] ?? []) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

function buildBaseUrl(adminIp: string, port: number): string {
  const raw = adminIp.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  if (!raw) return '';
  if (raw.includes(':')) return `http://${raw}`;
  return `http://${raw}:${port}`;
}

export class SyncManager {
  private readonly store: BsonStore;
  private readonly onDataUpdated: (data: FileMapData) => void;
  private readonly onBackupUpdated: (backup: BackupData) => void;
  private readonly onBackupProgress: (progress: BackupProgress | null) => void;
  private readonly onStatusChanged: (status: SyncStatus) => void;

  private config: SyncConfig = { role: 'standalone', adminIp: '', port: 4747 };
  private server: http.Server | null = null;
  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private adminOnline = false;
  private lastSyncedAt: string | null = null;
  private lastError: string | null = null;
  private syncing = false;
  private uploading = false;
  private readonly connectedClients = new Map<string, ConnectedClient>();
  private readonly watchers = new Map<string, FSWatcher>();
  private readonly watchTimers = new Map<string, ReturnType<typeof setTimeout>>();

  private recordClient(req: http.IncomingMessage, lastAction: string): void {
    const rawIp = req.socket.remoteAddress ?? 'unknown';
    const ip = rawIp.replace(/^::ffff:/, '');
    this.connectedClients.set(ip, {
      ip,
      lastSeenAt: new Date().toISOString(),
      lastAction,
    });
  }

  constructor(
    store: BsonStore,
    callbacks: {
      onDataUpdated: (data: FileMapData) => void;
      onBackupUpdated: (backup: BackupData) => void;
      onBackupProgress: (progress: BackupProgress | null) => void;
      onStatusChanged: (status: SyncStatus) => void;
    }
  ) {
    this.store = store;
    this.onDataUpdated = callbacks.onDataUpdated;
    this.onBackupUpdated = callbacks.onBackupUpdated;
    this.onBackupProgress = callbacks.onBackupProgress;
    this.onStatusChanged = callbacks.onStatusChanged;
  }

  async init(): Promise<void> {
    this.config = await this.store.loadSyncConfig();
    await this.applyMode();
  }

  async dispose(): Promise<void> {
    this.stopPolling();
    this.stopWatchers();
    await this.stopServer();
  }

  private stopWatchers(): void {
    for (const timer of this.watchTimers.values()) {
      clearTimeout(timer);
    }
    this.watchTimers.clear();
    for (const w of this.watchers.values()) {
      try {
        w.close();
      } catch {
        // ignore close errors
      }
    }
    this.watchers.clear();
  }

  async refreshBackupWatchers(): Promise<void> {
    this.stopWatchers();
    if (this.config.role !== 'employee') return;

    const backup = await this.store.loadBackupData();
    for (const item of backup.items) {
      if (!existsSync(item.sourcePath)) continue;
      try {
        const watcher = watch(item.sourcePath, { recursive: true }, () => {
          const existingTimer = this.watchTimers.get(item.id);
          if (existingTimer) clearTimeout(existingTimer);
          const timer = setTimeout(() => {
            this.watchTimers.delete(item.id);
            void this.forceUploadItem(item.id);
          }, 1200);
          this.watchTimers.set(item.id, timer);
        });
        this.watchers.set(item.id, watcher);
      } catch {
        // recursive watch may not be supported on some filesystems
      }
    }
  }

  async getStatus(): Promise<SyncStatus> {
    const queue = await this.store.loadSyncQueue();
    return {
      role: this.config.role,
      adminIp: this.config.adminIp,
      port: this.config.port,
      serverRunning: Boolean(this.server?.listening),
      localIps: getLocalLanIps(),
      adminOnline: this.config.role === 'admin' ? true : this.adminOnline,
      pendingCount: queue.length,
      lastSyncedAt: this.lastSyncedAt,
      lastError: this.lastError,
      connectedClients: Array.from(this.connectedClients.values()).sort((a, b) =>
        b.lastSeenAt.localeCompare(a.lastSeenAt)
      ),
    };
  }

  async setConfig(next: SyncConfig): Promise<SyncStatus> {
    this.config = {
      role: next.role,
      adminIp: next.adminIp.trim(),
      port: next.port > 0 ? next.port : 4747,
    };
    await this.store.saveSyncConfig(this.config);
    this.lastError = null;
    await this.applyMode();
    const status = await this.getStatus();
    this.onStatusChanged(status);
    return status;
  }

  private async emitStatus(): Promise<void> {
    this.onStatusChanged(await this.getStatus());
  }

  private async applyMode(): Promise<void> {
    this.stopPolling();
    await this.stopServer();
    this.adminOnline = false;

    if (this.config.role === 'admin') {
      await this.startServer();
    } else if (this.config.role === 'employee') {
      this.startPolling();
      await this.refreshBackupWatchers();
      void this.syncNow();
    }
  }

  private startPolling(): void {
    this.stopPolling();
    this.pollTimer = setInterval(() => {
      if (this.config.role === 'employee') {
        void this.syncNow();
      }
    }, 3000);
  }

  private stopPolling(): void {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  private async stopServer(): Promise<void> {
    if (!this.server) return;
    const srv = this.server;
    this.server = null;
    await new Promise<void>((resolve) => {
      srv.close(() => resolve());
    });
  }

  private async startServer(): Promise<void> {
    const srv = http.createServer(async (req, res) => {
      const url = (req.url ?? '/').split('?')[0];

      try {
        if (req.method === 'GET' && url === '/api/ping') {
          this.recordClient(req, 'Ping');
          void this.emitStatus();
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              ok: true,
              role: 'admin',
              timestamp: new Date().toISOString(),
            })
          );
          return;
        }

        if (req.method === 'GET' && url === '/api/bson/blueprint') {
          this.recordClient(req, 'Downloaded blueprint.bson');
          void this.emitStatus();
          const buf = await this.store.readRawBson('blueprint');
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': buf.byteLength,
          });
          res.end(buf);
          return;
        }

        if (req.method === 'GET' && url === '/api/bson/files') {
          this.recordClient(req, 'Downloaded files.bson');
          void this.emitStatus();
          const buf = await this.store.readRawBson('files');
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': buf.byteLength,
          });
          res.end(buf);
          return;
        }

        if (req.method === 'GET' && url === '/api/bson/backup') {
          this.recordClient(req, 'Synced backup.bson');
          void this.emitStatus();
          const backup = await this.store.loadBackupData();
          const buf = BSON.serialize(backup);
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': buf.byteLength,
          });
          res.end(buf);
          return;
        }

        if (req.method === 'POST' && url === '/api/backup/upload') {
          this.recordClient(req, 'Uploading backup file');
          const rawRel = req.headers['x-relative-path'];
          const relPath = decodeURIComponent(
            Array.isArray(rawRel) ? rawRel[0] : rawRel ?? ''
          ).replace(/^[/\\]+/, '');

          const backup = await this.store.loadBackupData();
          if (!backup.destinationPath) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(
              JSON.stringify({
                error: 'Admin has not selected a backup destination folder yet.',
              })
            );
            return;
          }

          if (!relPath || relPath.includes('..')) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid relative file path' }));
            return;
          }

          const targetPath = path.join(backup.destinationPath, relPath);
          await fs.mkdir(path.dirname(targetPath), { recursive: true });

          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          await fs.writeFile(targetPath, Buffer.concat(chunks));
          void this.emitStatus();

          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, targetPath }));
          return;
        }

        if (req.method === 'GET' && url === '/api/backup/browse') {
          this.recordClient(req, 'Browsing backup folder');
          const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
          const itemId = parsedUrl.searchParams.get('itemId') ?? '';
          const subPath = parsedUrl.searchParams.get('subPath') ?? '';
          const backup = await this.store.loadBackupData();
          const item = backup.items.find((i) => i.id === itemId);
          if (!item || !backup.destinationPath) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backup item not found on Admin' }));
            return;
          }
          const rootTarget =
            item.backupTargetPath && existsSync(item.backupTargetPath)
              ? item.backupTargetPath
              : path.join(backup.destinationPath, item.name);
          if (!existsSync(rootTarget)) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backed up folder not found on Admin disk' }));
            return;
          }
          const resolved = resolveSafePath(rootTarget, subPath);
          if (!resolved) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid folder path' }));
            return;
          }
          try {
            const listed = await listBackupDirectoryEntries(rootTarget, subPath);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(
              JSON.stringify({
                ok: true,
                itemName: item.name,
                subPath: listed.subPath,
                entries: listed.entries,
                source: 'backup',
              })
            );
          } catch (browseErr) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(
              JSON.stringify({
                error: browseErr instanceof Error ? browseErr.message : 'Could not open folder',
              })
            );
          }
          return;
        }

        if (req.method === 'GET' && url === '/api/backup/files') {
          this.recordClient(req, 'Listing backup files');
          const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
          const itemId = parsedUrl.searchParams.get('itemId') ?? '';
          const rawSubPath = parsedUrl.searchParams.get('subPath') ?? '';
          const backup = await this.store.loadBackupData();
          const item = backup.items.find((i) => i.id === itemId);
          if (!item || !backup.destinationPath) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backup item not found on Admin' }));
            return;
          }
          const rootTarget =
            item.backupTargetPath && existsSync(item.backupTargetPath)
              ? item.backupTargetPath
              : path.join(backup.destinationPath, item.name);
          if (!existsSync(rootTarget)) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backed up files not found on Admin disk' }));
            return;
          }
          const subPath = normalizePosixSubPath(rawSubPath);
          const scanTarget = resolveSafePath(rootTarget, subPath);
          if (!scanTarget || !existsSync(scanTarget)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid backup subfolder path' }));
            return;
          }
          const baseName = subPath ? path.join(item.name, ...subPath.split('/')) : item.name;
          const files = await this.collectFiles(scanTarget, baseName);
          const entryPaths = (await this.collectFiles(scanTarget, subPath)).map((f) =>
            normalizePosixSubPath(f.relativePath)
          );
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              ok: true,
              files: files.map((f) => f.relativePath),
              entryPaths,
            })
          );
          return;
        }

        if (req.method === 'GET' && url === '/api/backup/file') {
          this.recordClient(req, 'Downloading backup file');
          const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
          const itemId = parsedUrl.searchParams.get('itemId') ?? '';
          const subPath = parsedUrl.searchParams.get('subPath') ?? '';
          const relPath = (parsedUrl.searchParams.get('rel') ?? '').replace(/^[/\\]+/, '');
          const backup = await this.store.loadBackupData();
          if (!backup.destinationPath) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Admin backup location not configured' }));
            return;
          }

          let fullPath: string | null = null;
          if (itemId && subPath) {
            const item = backup.items.find((i) => i.id === itemId);
            if (!item) {
              res.writeHead(404, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Backup item not found on Admin' }));
              return;
            }
            const rootTarget =
              item.backupTargetPath && existsSync(item.backupTargetPath)
                ? item.backupTargetPath
                : path.join(backup.destinationPath, item.name);
            fullPath = resolveSafePath(rootTarget, subPath);
          } else if (relPath) {
            fullPath = resolveSafePath(backup.destinationPath, relPath);
          }

          if (!fullPath) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid backup file request' }));
            return;
          }
          if (!existsSync(fullPath)) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'File not found on Admin' }));
            return;
          }
          const stat = await fs.stat(fullPath);
          if (!stat.isFile()) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Requested path is not a file' }));
            return;
          }
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': stat.size,
          });
          createReadStream(fullPath)
            .on('error', () => {
              if (!res.headersSent) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to read file on Admin' }));
              } else {
                res.destroy();
              }
            })
            .pipe(res);
          return;
        }

        if (req.method === 'POST' && url === '/api/backup/mark-done') {
          this.recordClient(req, 'Completed backup upload');
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
            itemId?: string;
          };
          const backup = await this.store.loadBackupData();
          const now = new Date().toISOString();
          const items = backup.items.map((item) =>
            item.id === body.itemId
              ? {
                  ...item,
                  backedUp: true,
                  lastBackedUpAt: now,
                  backupTargetPath: backup.destinationPath
                    ? path.join(backup.destinationPath, item.name)
                    : item.backupTargetPath,
                  lastError: null,
                }
              : item
          );
          const next = { ...backup, items };
          await this.store.saveBackupData(next);
          this.onBackupUpdated(next);
          void this.emitStatus();

          const reply = BSON.serialize(next);
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': reply.byteLength,
          });
          res.end(reply);
          return;
        }

        if (req.method === 'POST' && url === '/api/sync') {
          this.recordClient(req, 'Synced changes');
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const bodyBuf = Buffer.concat(chunks);
          const decoded = BSON.deserialize(bodyBuf) as { ops?: SyncOperation[] };
          const ops = Array.isArray(decoded.ops) ? decoded.ops : [];

          const updated = await this.store.applySyncOperations(ops);
          const updatedBackup = await this.store.loadBackupData();
          this.lastSyncedAt = new Date().toISOString();
          this.onDataUpdated(updated);
          if (ops.some((o) => o.type === 'replace_backup')) {
            this.onBackupUpdated(updatedBackup);
          }
          void this.emitStatus();

          const reply = BSON.serialize({
            ok: true,
            data: updated,
            backup: updatedBackup,
          });
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': reply.byteLength,
          });
          res.end(reply);
          return;
        }

        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            error: err instanceof Error ? err.message : 'Server error',
          })
        );
      }
    });

    await new Promise<void>((resolve) => {
      srv.on('error', (err) => {
        this.lastError = err.message;
        resolve();
      });
      srv.listen(this.config.port, '0.0.0.0', () => {
        this.server = srv;
        this.lastError = null;
        resolve();
      });
    });
  }

  private async collectFiles(
    sourcePath: string,
    baseName: string
  ): Promise<{ fullPath: string; relativePath: string }[]> {
    const stat = await fs.stat(sourcePath);
    if (!stat.isDirectory()) {
      return [{ fullPath: sourcePath, relativePath: baseName }];
    }
    const results: { fullPath: string; relativePath: string }[] = [];
    const entries = await fs.readdir(sourcePath, { withFileTypes: true });
    for (const entry of entries) {
      const childFull = path.join(sourcePath, entry.name);
      const childRel = path.join(baseName, entry.name);
      if (entry.isDirectory()) {
        const sub = await this.collectFiles(childFull, childRel);
        results.push(...sub);
      } else if (entry.isFile()) {
        results.push({ fullPath: childFull, relativePath: childRel });
      }
    }
    return results;
  }

  private async uploadSingleItem(item: BackupItem, baseUrl: string): Promise<BackupData | null> {
    const filesToSend = await this.collectFiles(item.sourcePath, item.name);
    const totalFiles = Math.max(1, filesToSend.length);
    let doneFiles = 0;

    this.onBackupProgress({
      itemId: item.id,
      itemName: item.name,
      mode: 'upload',
      doneFiles: 0,
      totalFiles,
      percent: 0,
    });

    for (const f of filesToSend) {
      const content = await fs.readFile(f.fullPath);
      const res = await fetch(`${baseUrl}/api/backup/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'x-item-id': item.id,
          'x-relative-path': encodeURIComponent(f.relativePath),
        },
        body: new Uint8Array(content),
        signal: AbortSignal.timeout(120000),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `Upload failed (${res.status})`);
      }
      doneFiles += 1;
      this.onBackupProgress({
        itemId: item.id,
        itemName: item.name,
        mode: 'upload',
        doneFiles,
        totalFiles,
        percent: Math.round((doneFiles / totalFiles) * 100),
      });
    }

    const doneRes = await fetch(`${baseUrl}/api/backup/mark-done`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId: item.id }),
      signal: AbortSignal.timeout(15000),
    });
    if (doneRes.ok) {
      const bkpBuf = Buffer.from(await doneRes.arrayBuffer());
      const updated = BSON.deserialize(bkpBuf) as BackupData;
      await this.store.saveBackupData(updated);
      this.onBackupUpdated(updated);
      return updated;
    }
    return null;
  }

  async forceUploadItem(
    itemId: string
  ): Promise<{ data: BackupData; ok: boolean; error?: string }> {
    const localBackup = await this.store.loadBackupData();
    const item = localBackup.items.find((i) => i.id === itemId);
    if (!item) {
      return { data: localBackup, ok: false, error: 'Backup item not found.' };
    }
    if (!existsSync(item.sourcePath)) {
      return {
        data: localBackup,
        ok: false,
        error: 'Source file or folder not found on this PC.',
      };
    }
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { data: localBackup, ok: false, error: 'Admin IP is not set.' };
    }
    if (this.uploading) {
      return { data: localBackup, ok: false, error: 'Upload already in progress.' };
    }

    this.uploading = true;
    try {
      const updated = await this.uploadSingleItem(item, baseUrl);
      this.adminOnline = true;
      this.lastSyncedAt = new Date().toISOString();
      this.lastError = null;
      await this.emitStatus();
      return { data: updated ?? (await this.store.loadBackupData()), ok: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upload failed';
      this.lastError = message;
      await this.emitStatus();
      return { data: localBackup, ok: false, error: message };
    } finally {
      this.uploading = false;
      this.onBackupProgress(null);
    }
  }

  async uploadPendingBackups(): Promise<void> {
    if (this.config.role !== 'employee') return;
    if (this.uploading) return;
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) return;

    const localBackup = await this.store.loadBackupData();
    const pendingItems = localBackup.items.filter(
      (item: BackupItem) => !item.backedUp && existsSync(item.sourcePath)
    );
    if (pendingItems.length === 0) return;

    this.uploading = true;
    try {
      for (const item of pendingItems) {
        try {
          await this.uploadSingleItem(item, baseUrl);
        } catch (err) {
          this.lastError =
            err instanceof Error ? err.message : 'Failed to upload backup';
          await this.emitStatus();
        }
      }
    } finally {
      this.uploading = false;
      this.onBackupProgress(null);
    }
  }

  async downloadBackupItemFromAdmin(
    item: BackupItem,
    saveDir: string
  ): Promise<{ ok: boolean; savedPath?: string; error?: string }> {
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { ok: false, error: 'Admin IP is not configured.' };
    }
    try {
      const listRes = await fetch(
        `${baseUrl}/api/backup/files?itemId=${encodeURIComponent(item.id)}`,
        { signal: AbortSignal.timeout(10000) }
      );
      if (!listRes.ok) {
        const errText = await listRes.text();
        throw new Error(errText || 'Could not list backup files on Admin.');
      }
      const listJson = (await listRes.json()) as { files?: string[] };
      const relFiles = Array.isArray(listJson.files) ? listJson.files : [];
      if (relFiles.length === 0) {
        throw new Error('No files found in this backup on Admin.');
      }

      const totalFiles = relFiles.length;
      let doneFiles = 0;

      this.onBackupProgress({
        itemId: item.id,
        itemName: item.name,
        mode: 'download',
        doneFiles: 0,
        totalFiles,
        percent: 0,
      });

      for (const rel of relFiles) {
        const fileRes = await fetch(
          `${baseUrl}/api/backup/file?rel=${encodeURIComponent(rel)}`,
          { signal: AbortSignal.timeout(120000) }
        );
        if (!fileRes.ok) {
          throw new Error(`Failed downloading ${rel}`);
        }
        const buf = Buffer.from(await fileRes.arrayBuffer());
        const outPath = path.join(saveDir, rel);
        await fs.mkdir(path.dirname(outPath), { recursive: true });
        await fs.writeFile(outPath, buf);

        doneFiles += 1;
        this.onBackupProgress({
          itemId: item.id,
          itemName: item.name,
          mode: 'download',
          doneFiles,
          totalFiles,
          percent: Math.round((doneFiles / totalFiles) * 100),
        });
      }

      this.onBackupProgress(null);
      return { ok: true, savedPath: path.join(saveDir, item.name) };
    } catch (err) {
      this.onBackupProgress(null);
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Download failed',
      };
    }
  }

  async browseBackupFolderFromAdmin(
    item: BackupItem,
    rawSubPath = ''
  ): Promise<BackupBrowseResult> {
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { ok: false, error: 'Admin IP is not configured.' };
    }
    const subPath = normalizePosixSubPath(rawSubPath);
    try {
      const res = await fetch(
        `${baseUrl}/api/backup/browse?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(subPath)}`,
        { signal: AbortSignal.timeout(10000) }
      );
      const data = (await res.json()) as Partial<BackupBrowseResult>;
      if (!res.ok || !data.ok) {
        return {
          ok: false,
          error: data.error ?? `Failed to browse folder (${res.status})`,
        };
      }
      return {
        ok: true,
        itemName: data.itemName ?? item.name,
        subPath: data.subPath ?? subPath,
        entries: Array.isArray(data.entries) ? data.entries : [],
        source: 'backup',
      };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Could not reach Admin server.',
      };
    }
  }

  async downloadBackupEntryFromAdmin(
    item: BackupItem,
    rawRelativePath: string,
    kind: 'file' | 'folder',
    saveTarget: string
  ): Promise<{ ok: boolean; savedPath?: string; error?: string }> {
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { ok: false, error: 'Admin IP is not configured.' };
    }
    const relPath = normalizePosixSubPath(rawRelativePath);
    const entryName = relPath.split('/').filter(Boolean).pop() ?? item.name;
    try {
      if (kind === 'file') {
        this.onBackupProgress({
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles: 0,
          totalFiles: 1,
          percent: 0,
        });
        const fileRes = await fetch(
          `${baseUrl}/api/backup/file?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(relPath)}`,
          { signal: AbortSignal.timeout(120000) }
        );
        if (!fileRes.ok) {
          throw new Error(`Failed downloading ${entryName}`);
        }
        await fs.mkdir(path.dirname(saveTarget), { recursive: true });
        if (fileRes.body) {
          await pipeline(
            Readable.fromWeb(fileRes.body as unknown as WebReadableStream),
            createWriteStream(saveTarget)
          );
        } else {
          const buf = Buffer.from(await fileRes.arrayBuffer());
          await fs.writeFile(saveTarget, buf);
        }
        this.onBackupProgress({
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles: 1,
          totalFiles: 1,
          percent: 100,
        });
        return { ok: true, savedPath: saveTarget };
      }

      // Folder download
      const listRes = await fetch(
        `${baseUrl}/api/backup/files?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(relPath)}`,
        { signal: AbortSignal.timeout(10000) }
      );
      if (!listRes.ok) {
        const errText = await listRes.text();
        throw new Error(errText || 'Could not list folder files on Admin.');
      }
      const listJson = (await listRes.json()) as { entryPaths?: string[]; files?: string[] };
      const entryPaths = Array.isArray(listJson.entryPaths) ? listJson.entryPaths : [];
      if (entryPaths.length === 0) {
        const fallbackDir = path.join(saveTarget, entryName);
        await fs.mkdir(fallbackDir, { recursive: true });
        return { ok: true, savedPath: fallbackDir };
      }

      const relSegs = relPath.split('/').filter(Boolean);
      const prefixLen = Math.max(0, relSegs.length - 1);
      const totalFiles = entryPaths.length;
      let doneFiles = 0;

      this.onBackupProgress({
        itemId: item.id,
        itemName: entryName,
        mode: 'download',
        doneFiles: 0,
        totalFiles,
        percent: 0,
      });

      for (const entryRel of entryPaths) {
        const fileRes = await fetch(
          `${baseUrl}/api/backup/file?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(entryRel)}`,
          { signal: AbortSignal.timeout(120000) }
        );
        if (!fileRes.ok) {
          throw new Error(`Failed downloading ${entryRel}`);
        }
        const outSegs = normalizePosixSubPath(entryRel).split('/').slice(prefixLen);
        const outPath = resolveSafePath(saveTarget, outSegs.join('/'));
        if (!outPath) {
          throw new Error(`Invalid output path for ${entryRel}`);
        }
        await fs.mkdir(path.dirname(outPath), { recursive: true });
        if (fileRes.body) {
          await pipeline(
            Readable.fromWeb(fileRes.body as unknown as WebReadableStream),
            createWriteStream(outPath)
          );
        } else {
          const buf = Buffer.from(await fileRes.arrayBuffer());
          await fs.writeFile(outPath, buf);
        }

        doneFiles += 1;
        this.onBackupProgress({
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles,
          totalFiles,
          percent: Math.round((doneFiles / totalFiles) * 100),
        });
      }

      return { ok: true, savedPath: path.join(saveTarget, entryName) };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Download failed',
      };
    } finally {
      setTimeout(() => {
        this.onBackupProgress(null);
      }, 400);
    }
  }

  async enqueueOperation(op: SyncOperation): Promise<void> {
    if (this.config.role !== 'employee') return;
    const queue = await this.store.loadSyncQueue();
    queue.push(op);
    await this.store.saveSyncQueue(queue);
    await this.emitStatus();
    if (op.type === 'replace_backup') {
      void this.syncNow().then(() => this.uploadPendingBackups());
    } else {
      void this.syncNow();
    }
  }

  async downloadFromAdmin(): Promise<{
    ok: boolean;
    error?: string;
    data?: FileMapData;
  }> {
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { ok: false, error: 'Please enter the Admin IP address first.' };
    }

    try {
      const [bpRes, filesRes, backupRes] = await Promise.all([
        fetch(`${baseUrl}/api/bson/blueprint`, { signal: AbortSignal.timeout(5000) }),
        fetch(`${baseUrl}/api/bson/files`, { signal: AbortSignal.timeout(5000) }),
        fetch(`${baseUrl}/api/bson/backup`, { signal: AbortSignal.timeout(5000) }),
      ]);

      if (!bpRes.ok || !filesRes.ok) {
        throw new Error('Admin server returned an error.');
      }

      const bpBuf = Buffer.from(await bpRes.arrayBuffer());
      const filesBuf = Buffer.from(await filesRes.arrayBuffer());

      await this.store.writeRawBson('blueprint', bpBuf);
      await this.store.writeRawBson('files', filesBuf);

      if (backupRes.ok) {
        const bkpBuf = Buffer.from(await backupRes.arrayBuffer());
        const bkpDoc = BSON.deserialize(bkpBuf) as Partial<BackupData>;
        const backupData: BackupData = {
          destinationPath: typeof bkpDoc.destinationPath === 'string' ? bkpDoc.destinationPath : '',
          items: Array.isArray(bkpDoc.items) ? bkpDoc.items : [],
        };
        await this.store.saveBackupData(backupData);
        this.onBackupUpdated(backupData);
      }

      const data = await this.store.load();
      this.adminOnline = true;
      this.lastSyncedAt = new Date().toISOString();
      this.lastError = null;
      this.onDataUpdated(data);
      await this.emitStatus();
      return { ok: true, data };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Could not reach Admin server';
      this.adminOnline = false;
      this.lastError = message;
      await this.emitStatus();
      return { ok: false, error: message };
    }
  }

  async syncNow(): Promise<{
    ok: boolean;
    syncedCount: number;
    error?: string;
    data?: FileMapData;
  }> {
    if (this.config.role !== 'employee') {
      return { ok: true, syncedCount: 0 };
    }
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { ok: false, syncedCount: 0, error: 'Admin IP is not set.' };
    }
    if (this.syncing) {
      return { ok: false, syncedCount: 0 };
    }

    this.syncing = true;
    try {
      const queue = await this.store.loadSyncQueue();

      if (queue.length === 0) {
        const pingRes = await fetch(`${baseUrl}/api/ping`, {
          signal: AbortSignal.timeout(3500),
        });
        if (!pingRes.ok) throw new Error('Admin server unreachable');

        // Also pull latest backup.bson so Employee sees Admin's green ticks automatically
        try {
          const bkpRes = await fetch(`${baseUrl}/api/bson/backup`, {
            signal: AbortSignal.timeout(4000),
          });
          if (bkpRes.ok) {
            const bkpBuf = Buffer.from(await bkpRes.arrayBuffer());
            const bkpDoc = BSON.deserialize(bkpBuf) as Partial<BackupData>;
            const backupData: BackupData = {
              destinationPath: typeof bkpDoc.destinationPath === 'string' ? bkpDoc.destinationPath : '',
              items: Array.isArray(bkpDoc.items) ? bkpDoc.items : [],
            };
            await this.store.saveBackupData(backupData);
            this.onBackupUpdated(backupData);
          }
        } catch {
          // ignore backup pull failure on transient timeout
        }

        this.adminOnline = true;
        this.lastError = null;
        await this.emitStatus();
        await this.uploadPendingBackups();
        return { ok: true, syncedCount: 0 };
      }

      const body = BSON.serialize({ ops: queue });
      const res = await fetch(`${baseUrl}/api/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream' },
        body: new Uint8Array(body),
        signal: AbortSignal.timeout(6000),
      });

      if (!res.ok) {
        throw new Error(`Sync failed (${res.status})`);
      }

      const replyBuf = Buffer.from(await res.arrayBuffer());
      const decoded = BSON.deserialize(replyBuf) as {
        ok?: boolean;
        data?: FileMapData;
        backup?: BackupData;
      };

      await this.store.saveSyncQueue([]);
      if (decoded.data) {
        await this.store.saveBlueprint(decoded.data.locations);
        await this.store.saveFiles(decoded.data.files);
        this.onDataUpdated(decoded.data);
      }
      if (decoded.backup) {
        await this.store.saveBackupData(decoded.backup);
        this.onBackupUpdated(decoded.backup);
      }

      this.adminOnline = true;
      this.lastSyncedAt = new Date().toISOString();
      this.lastError = null;
      await this.emitStatus();
      await this.uploadPendingBackups();
      return { ok: true, syncedCount: queue.length, data: decoded.data };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Admin offline';
      this.adminOnline = false;
      this.lastError = message;
      await this.emitStatus();
      return { ok: false, syncedCount: 0, error: message };
    } finally {
      this.syncing = false;
    }
  }
}
