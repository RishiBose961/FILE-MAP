import { BSON } from 'bson';
import fs from 'node:fs/promises';
import { createReadStream, createWriteStream, existsSync, watch, type FSWatcher } from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import type { BsonStore } from './bsonStore';
import { toLocalMonthKey } from '../src/utils/backupPdfHelper';
import {
  getNormalizedDestinations,
  normalizeBackupData,
  resolveBackupDestination,
} from '../src/utils/backupDestHelper';
import { ZipStreamWriter, type ZipInputFile } from './zipBuilder';
import type {
  BackupBrowseResult,
  BackupData,
  BackupFileProgressItem,
  BackupFolderEntry,
  BackupItem,
  BackupProgress,
  BackupReportFileEntry,
  BackupReportFilesResult,
  BackupZipRequest,
  BackupZipResult,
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

export interface CollectedBackupFile {
  fullPath: string;
  relativePath: string; // POSIX relative path starting with baseName (or empty if baseName is '')
  sizeBytes: number;
  mtimeMs: number;
}

export interface CollectBackupResult {
  files: CollectedBackupFile[];
  emptyDirs: string[];
  totalBytes: number;
  scanErrors: { path: string; error: string }[];
}

export interface BatchFailure {
  name: string;
  error: string;
}

function getErrorCode(err: unknown): string {
  if (err && typeof err === 'object') {
    const rec = err as { code?: unknown; cause?: { code?: unknown } };
    if (typeof rec.code === 'string') return rec.code;
    if (rec.cause && typeof rec.cause.code === 'string') return rec.cause.code;
  }
  return '';
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err ?? 'Unknown error');
}

export function isTransientError(err: unknown): boolean {
  const code = getErrorCode(err);
  if (
    [
      'EBUSY',
      'EAGAIN',
      'EMFILE',
      'ENFILE',
      'ECONNRESET',
      'ETIMEDOUT',
      'EPIPE',
      'ECONNABORTED',
      'ECONNREFUSED',
      'UND_ERR_SOCKET',
      'UND_ERR_CONNECT_TIMEOUT',
      'UND_ERR_HEADERS_TIMEOUT',
      'UND_ERR_BODY_TIMEOUT',
      'ABORT_ERR',
    ].includes(code)
  ) {
    return true;
  }
  const msg = getErrorMessage(err).toLowerCase();
  return (
    msg.includes('fetch failed') ||
    msg.includes('socket hang up') ||
    msg.includes('timeout') ||
    msg.includes('timed out') ||
    msg.includes('terminated') ||
    msg.includes('econnreset') ||
    msg.includes('ebusy') ||
    msg.includes('http 500') ||
    msg.includes('http 502') ||
    msg.includes('http 503') ||
    msg.includes('http 504')
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function yieldEventLoop(): Promise<void> {
  return new Promise((resolve) => setImmediate(resolve));
}

function upsertRecentFile(
  recent: BackupFileProgressItem[],
  entry: BackupFileProgressItem,
  maxItems = 14
): BackupFileProgressItem[] {
  const without = recent.filter((r) => r.name !== entry.name);
  const next = [entry, ...without];
  if (next.length <= maxItems) return next;
  // Keep active item first and keep most recent items capped
  const active = next.filter((r) => r.status === 'active');
  const rest = next.filter((r) => r.status !== 'active').slice(0, Math.max(0, maxItems - active.length));
  return [...active, ...rest];
}

export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 3
): Promise<T> {
  let attempt = 0;
  for (;;) {
    try {
      return await fn();
    } catch (err) {
      attempt += 1;
      if (attempt >= maxRetries || !isTransientError(err)) {
        throw err;
      }
      const delayMs = attempt === 1 ? 300 : attempt === 2 ? 900 : 2000;
      await sleep(delayMs);
    }
  }
}

export function formatBatchErrorSummary(
  totalFiles: number,
  succeeded: number,
  failed: BatchFailure[]
): string | null {
  if (failed.length === 0) return null;
  const first = failed[0];
  return `${succeeded}/${totalFiles} completed, ${failed.length} failed (first: ${first.name} — ${first.error})`;
}

export async function shouldSkipUnchangedFile(
  targetPath: string,
  srcSize: number,
  srcMtimeMs: number
): Promise<boolean> {
  try {
    const stat = await fs.stat(targetPath);
    if (!stat.isFile()) return false;
    return stat.size === srcSize && Math.abs(stat.mtimeMs - srcMtimeMs) < 2000;
  } catch {
    return false;
  }
}

export async function collectBackupFiles(
  sourcePath: string,
  baseName: string,
  onProgress?: (count: number, currentPath: string) => void
): Promise<CollectBackupResult> {
  const files: CollectedBackupFile[] = [];
  const emptyDirs: string[] = [];
  const scanErrors: { path: string; error: string }[] = [];
  let totalBytes = 0;
  let lastEmitAt = 0;
  let visitedCount = 0;
  const cleanBase = normalizePosixSubPath(baseName);

  const walk = async (currentFull: string, currentRel: string): Promise<void> => {
    visitedCount += 1;
    if (visitedCount % 50 === 0) {
      await yieldEventLoop();
    }

    let stat;
    try {
      // lstat avoids following symlinks / Windows junctions into infinite loops
      stat = await fs.lstat(currentFull);
    } catch (err) {
      scanErrors.push({ path: currentRel || currentFull, error: getErrorMessage(err) });
      return;
    }

    if (stat.isSymbolicLink()) {
      return;
    }

    if (stat.isFile()) {
      files.push({
        fullPath: currentFull,
        relativePath: currentRel,
        sizeBytes: stat.size,
        mtimeMs: stat.mtimeMs,
      });
      totalBytes += stat.size;
      const now = Date.now();
      if (onProgress && (files.length === 1 || now - lastEmitAt >= 100)) {
        lastEmitAt = now;
        onProgress(files.length, currentRel);
      }
      return;
    }

    if (!stat.isDirectory()) return;

    let dirents;
    try {
      dirents = await fs.readdir(currentFull, { withFileTypes: true });
    } catch (err) {
      scanErrors.push({ path: currentRel || currentFull, error: getErrorMessage(err) });
      return;
    }

    if (dirents.length === 0) {
      if (currentRel) emptyDirs.push(currentRel);
      return;
    }

    for (const entry of dirents) {
      if (entry.isSymbolicLink()) continue;
      const childFull = path.join(currentFull, entry.name);
      const childRel = currentRel ? `${currentRel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        await walk(childFull, childRel);
      } else if (entry.isFile()) {
        visitedCount += 1;
        if (visitedCount % 50 === 0) {
          await yieldEventLoop();
        }
        try {
          const fileStat = await fs.lstat(childFull);
          if (fileStat.isSymbolicLink() || !fileStat.isFile()) continue;
          files.push({
            fullPath: childFull,
            relativePath: childRel,
            sizeBytes: fileStat.size,
            mtimeMs: fileStat.mtimeMs,
          });
          totalBytes += fileStat.size;
          const now = Date.now();
          if (onProgress && (files.length === 1 || now - lastEmitAt >= 100)) {
            lastEmitAt = now;
            onProgress(files.length, childRel);
          }
        } catch (err) {
          scanErrors.push({ path: childRel, error: getErrorMessage(err) });
        }
      }
    }
  };

  await walk(sourcePath, cleanBase);
  return { files, emptyDirs, totalBytes, scanErrors };
}

export function resolveItemBackupRootOnDisk(
  backup: BackupData,
  item: BackupItem,
  opts?: { backupOnly?: boolean; clientIp?: string | null }
): { path: string; source: 'backup' | 'source' } | null {
  if (item.backupTargetPath && existsSync(item.backupTargetPath)) {
    return { path: item.backupTargetPath, source: 'backup' };
  }

  const resolvedDest = resolveBackupDestination(backup, {
    item,
    clientIp: opts?.clientIp,
  });
  if (resolvedDest?.path) {
    const candidate = path.join(resolvedDest.path, item.name);
    if (existsSync(candidate)) {
      return { path: candidate, source: 'backup' };
    }
  }

  // Fallback: check all other configured destinations (in case item was moved/reassigned)
  for (const d of getNormalizedDestinations(backup)) {
    if (!d.path) continue;
    const candidate = path.join(d.path, item.name);
    if (existsSync(candidate)) {
      return { path: candidate, source: 'backup' };
    }
  }

  if (backup.destinationPath) {
    const legacyCandidate = path.join(backup.destinationPath, item.name);
    if (existsSync(legacyCandidate)) {
      return { path: legacyCandidate, source: 'backup' };
    }
  }

  if (!opts?.backupOnly && existsSync(item.sourcePath)) {
    return { path: item.sourcePath, source: 'source' };
  }

  return null;
}

export async function collectBackupReportFiles(
  backup: BackupData,
  opts?: { backupOnly?: boolean }
): Promise<BackupReportFileEntry[]> {
  const results: BackupReportFileEntry[] = [];
  for (const item of backup.items) {
    const root = resolveItemBackupRootOnDisk(backup, item, {
      backupOnly: opts?.backupOnly,
    });
    if (!root) continue;

    const scan = await collectBackupFiles(root.path, '');
    for (const f of scan.files) {
      const rel = normalizePosixSubPath(f.relativePath) || item.name;
      const fileName = rel.split('/').pop() || item.name;
      const modifiedIso = new Date(f.mtimeMs).toISOString();
      results.push({
        itemId: item.id,
        itemName: item.name,
        itemKind: item.kind,
        relativePath: rel,
        fileName,
        sizeBytes: f.sizeBytes,
        modifiedAt: modifiedIso,
        monthKey: toLocalMonthKey(f.mtimeMs),
        lastBackedUpAt: item.lastBackedUpAt,
        source: root.source,
      });
    }
  }
  return results;
}

export async function collectBackupZipEntries(
  backup: BackupData,
  req: BackupZipRequest,
  opts?: { backupOnly?: boolean }
): Promise<{
  files: ZipInputFile[];
  emptyDirs: string[];
  label: string;
  suggestedFileName: string;
}> {
  const dateTag = new Date().toISOString().slice(0, 10);
  const sanitizeZipSlug = (s: string) =>
    s
      .replace(/[<>:"/\\|?*]+/g, '-')
      .trim()
      .slice(0, 60);

  const files: ZipInputFile[] = [];
  const emptyDirs: string[] = [];

  if (req.mode === 'entry' && req.itemId && req.subPath) {
    const item = backup.items.find((i) => i.id === req.itemId);
    if (!item) throw new Error('Backup item not found.');
    const root = resolveItemBackupRootOnDisk(backup, item, { backupOnly: opts?.backupOnly });
    if (!root) throw new Error('Backed up folder not found on disk.');
    const subPath = normalizePosixSubPath(req.subPath);
    const targetPath = resolveSafePath(root.path, subPath);
    if (!targetPath || !existsSync(targetPath)) {
      throw new Error('Selected file or folder not found on disk.');
    }
    const baseName = subPath.split('/').filter(Boolean).pop() || item.name;
    const scan = await collectBackupFiles(targetPath, baseName);
    for (const f of scan.files) {
      files.push({
        entryName: normalizePosixSubPath(f.relativePath) || baseName,
        fullPath: f.fullPath,
        sizeBytes: f.sizeBytes,
        mtimeMs: f.mtimeMs,
      });
    }
    emptyDirs.push(...scan.emptyDirs);
    return {
      files,
      emptyDirs,
      label: baseName,
      suggestedFileName: `${sanitizeZipSlug(baseName) || 'backup'}.zip`,
    };
  }

  if (req.mode === 'item' && req.itemId) {
    const item = backup.items.find((i) => i.id === req.itemId);
    if (!item) throw new Error('Backup item not found.');
    const root = resolveItemBackupRootOnDisk(backup, item, { backupOnly: opts?.backupOnly });
    if (!root) throw new Error('Backed up item not found on disk.');
    const scan = await collectBackupFiles(root.path, item.name);
    for (const f of scan.files) {
      files.push({
        entryName: normalizePosixSubPath(f.relativePath) || item.name,
        fullPath: f.fullPath,
        sizeBytes: f.sizeBytes,
        mtimeMs: f.mtimeMs,
      });
    }
    emptyDirs.push(...scan.emptyDirs);
    return {
      files,
      emptyDirs,
      label: item.name,
      suggestedFileName: `${sanitizeZipSlug(item.name) || 'backup'}.zip`,
    };
  }

  // mode === 'all' (optionally filtered by destinationId)
  const dests = getNormalizedDestinations(backup);
  const defaultDest = dests.find((d) => d.isDefault) ?? dests[0];
  const filterDest =
    req.destinationId && req.destinationId !== 'all'
      ? dests.find((d) => d.id === req.destinationId)
      : null;

  const targetItems = filterDest
    ? backup.items.filter((i) => (i.destinationId || defaultDest?.id || '') === filterDest.id)
    : backup.items;

  const multipleDests = !filterDest && dests.length > 1;
  for (const item of targetItems) {
    const root = resolveItemBackupRootOnDisk(backup, item, { backupOnly: opts?.backupOnly });
    if (!root) continue;
    const dest = resolveBackupDestination(backup, { item });
    const prefix = multipleDests && dest ? `${dest.name}/${item.name}` : item.name;
    const scan = await collectBackupFiles(root.path, prefix);
    for (const f of scan.files) {
      files.push({
        entryName: normalizePosixSubPath(f.relativePath) || prefix,
        fullPath: f.fullPath,
        sizeBytes: f.sizeBytes,
        mtimeMs: f.mtimeMs,
      });
    }
    emptyDirs.push(...scan.emptyDirs);
  }

  const label = filterDest ? `${filterDest.name} Backups` : 'All Backups';
  const slug = filterDest
    ? `filemap-${sanitizeZipSlug(filterDest.name).toLowerCase()}-backups-${dateTag}.zip`
    : `filemap-all-backups-${dateTag}.zip`;

  return { files, emptyDirs, label, suggestedFileName: slug };
}

async function copySingleFileWithProgress(
  srcPath: string,
  tmpPath: string,
  onBytes?: (bytesCopied: number) => void
): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    let settled = false;
    let bytesCopied = 0;
    const rs = createReadStream(srcPath, { highWaterMark: 64 * 1024 });
    const ws = createWriteStream(tmpPath);

    const finish = (err?: unknown) => {
      if (settled) return;
      settled = true;
      if (err) {
        rs.destroy();
        ws.destroy();
        reject(err);
      } else {
        resolve();
      }
    };

    rs.on('data', (chunk) => {
      bytesCopied += typeof chunk === 'string' ? Buffer.byteLength(chunk) : chunk.length;
      if (onBytes) onBytes(bytesCopied);
    });
    rs.on('error', finish);
    ws.on('error', finish);
    ws.on('finish', () => finish());
    rs.pipe(ws);
  });
}

let tempCounter = 0;
function makeTempPartPath(targetPath: string): string {
  tempCounter += 1;
  return `${targetPath}.${process.pid}.${tempCounter}.filemap.part`;
}

export async function runWithConcurrency<T>(
  items: T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<void>
): Promise<void> {
  if (items.length === 0) return;
  let nextIndex = 0;
  const workerCount = Math.max(1, Math.min(concurrency, items.length));
  const runners = Array.from({ length: workerCount }, async () => {
    for (;;) {
      const idx = nextIndex;
      nextIndex += 1;
      if (idx >= items.length) return;
      await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
}

export async function copyBackupPathWithProgress(options: {
  srcPath: string;
  destPath: string;
  itemId: string;
  itemName: string;
  mode: 'backup' | 'download';
  onProgress: (progress: BackupProgress) => void;
}): Promise<{
  ok: boolean;
  totalFiles: number;
  copiedFiles: number;
  skippedFiles: number;
  failedFiles: BatchFailure[];
  errorSummary: string | null;
}> {
  const { srcPath, destPath, itemId, itemName, mode, onProgress } = options;

  onProgress({
    itemId,
    itemName,
    mode,
    doneFiles: 0,
    totalFiles: 0,
    percent: 0,
    phase: 'scanning',
    currentFile: 'Scanning files...',
    failedFiles: 0,
    skippedFiles: 0,
    bytesDone: 0,
    totalBytes: 0,
  });

  const srcStat = await fs.stat(srcPath);
  const failedFiles: BatchFailure[] = [];

  if (srcStat.isFile()) {
    const fileName = path.basename(srcPath);
    let lastEmitAt = 0;
    onProgress({
      itemId,
      itemName,
      mode,
      doneFiles: 0,
      totalFiles: 1,
      percent: 0,
      phase: 'transferring',
      currentFile: fileName,
      currentFilePercent: 0,
      currentFileBytesDone: 0,
      currentFileTotalBytes: srcStat.size,
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: srcStat.size,
      recentFiles: [
        {
          name: fileName,
          status: 'active',
          percent: 0,
          sizeBytes: srcStat.size,
          bytesDone: 0,
        },
      ],
    });
    const skipped = await shouldSkipUnchangedFile(destPath, srcStat.size, srcStat.mtimeMs);
    if (skipped) {
      onProgress({
        itemId,
        itemName,
        mode,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: 'transferring',
        currentFile: fileName,
        currentFilePercent: 100,
        currentFileBytesDone: srcStat.size,
        currentFileTotalBytes: srcStat.size,
        failedFiles: 0,
        skippedFiles: 1,
        bytesDone: srcStat.size,
        totalBytes: srcStat.size,
        recentFiles: [
          {
            name: fileName,
            status: 'skipped',
            percent: 100,
            sizeBytes: srcStat.size,
            bytesDone: srcStat.size,
          },
        ],
      });
      return {
        ok: true,
        totalFiles: 1,
        copiedFiles: 0,
        skippedFiles: 1,
        failedFiles: [],
        errorSummary: null,
      };
    }

    try {
      await fs.mkdir(path.dirname(destPath), { recursive: true });
      await withRetry(async () => {
        const tmpPath = makeTempPartPath(destPath);
        try {
          await copySingleFileWithProgress(srcPath, tmpPath, (bytesCopied) => {
            const now = Date.now();
            if (now - lastEmitAt < 80 && bytesCopied < srcStat.size) return;
            lastEmitAt = now;
            const filePct =
              srcStat.size > 0
                ? Math.min(100, Math.round((bytesCopied / srcStat.size) * 100))
                : 100;
            onProgress({
              itemId,
              itemName,
              mode,
              doneFiles: 0,
              totalFiles: 1,
              percent: filePct,
              phase: 'transferring',
              currentFile: fileName,
              currentFilePercent: filePct,
              currentFileBytesDone: bytesCopied,
              currentFileTotalBytes: srcStat.size,
              failedFiles: 0,
              skippedFiles: 0,
              bytesDone: bytesCopied,
              totalBytes: srcStat.size,
              recentFiles: [
                {
                  name: fileName,
                  status: 'active',
                  percent: filePct,
                  sizeBytes: srcStat.size,
                  bytesDone: bytesCopied,
                },
              ],
            });
          });
          const mtime = new Date(srcStat.mtimeMs);
          await fs.utimes(tmpPath, mtime, mtime).catch(() => {});
          await fs.rename(tmpPath, destPath);
        } catch (err) {
          await fs.unlink(tmpPath).catch(() => {});
          throw err;
        }
      }, 2);
      onProgress({
        itemId,
        itemName,
        mode,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: 'transferring',
        currentFile: fileName,
        currentFilePercent: 100,
        currentFileBytesDone: srcStat.size,
        currentFileTotalBytes: srcStat.size,
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: srcStat.size,
        totalBytes: srcStat.size,
        recentFiles: [
          {
            name: fileName,
            status: 'done',
            percent: 100,
            sizeBytes: srcStat.size,
            bytesDone: srcStat.size,
          },
        ],
      });
      return {
        ok: true,
        totalFiles: 1,
        copiedFiles: 1,
        skippedFiles: 0,
        failedFiles: [],
        errorSummary: null,
      };
    } catch (err) {
      const msg = getErrorMessage(err);
      failedFiles.push({ name: fileName, error: msg });
      onProgress({
        itemId,
        itemName,
        mode,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: 'transferring',
        currentFile: fileName,
        currentFilePercent: 0,
        currentFileBytesDone: 0,
        currentFileTotalBytes: srcStat.size,
        failedFiles: 1,
        skippedFiles: 0,
        bytesDone: srcStat.size,
        totalBytes: srcStat.size,
        recentFiles: [
          {
            name: fileName,
            status: 'failed',
            percent: 0,
            sizeBytes: srcStat.size,
            bytesDone: 0,
            error: msg,
          },
        ],
      });
      return {
        ok: false,
        totalFiles: 1,
        copiedFiles: 0,
        skippedFiles: 0,
        failedFiles,
        errorSummary: msg,
      };
    }
  }

  // Folder copy with per-file progress, skip-unchanged, retry, and fault tolerance
  const scan = await collectBackupFiles(srcPath, '', (count, currentPath) => {
    onProgress({
      itemId,
      itemName,
      mode,
      doneFiles: 0,
      totalFiles: count,
      percent: 0,
      phase: 'scanning',
      currentFile: currentPath,
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0,
    });
  });

  for (const se of scan.scanErrors) {
    failedFiles.push({ name: se.path, error: se.error });
  }

  await fs.mkdir(destPath, { recursive: true });
  const createdDirs = new Set<string>([path.resolve(destPath)]);

  for (const emptyRel of scan.emptyDirs) {
    const dirFull = resolveSafePath(destPath, emptyRel);
    if (dirFull && !createdDirs.has(dirFull)) {
      await fs.mkdir(dirFull, { recursive: true }).catch(() => {});
      createdDirs.add(dirFull);
    }
  }

  const totalFiles = scan.files.length;
  const totalBytes = scan.totalBytes;
  if (totalFiles === 0) {
    const summary = formatBatchErrorSummary(
      scan.scanErrors.length,
      0,
      failedFiles
    );
    onProgress({
      itemId,
      itemName,
      mode,
      doneFiles: 0,
      totalFiles: 0,
      percent: 100,
      phase: 'transferring',
      currentFile: '',
      failedFiles: failedFiles.length,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0,
    });
    return {
      ok: failedFiles.length === 0,
      totalFiles: 0,
      copiedFiles: 0,
      skippedFiles: 0,
      failedFiles,
      errorSummary: summary,
    };
  }

  let doneFiles = 0;
  let copiedFiles = 0;
  let skippedFiles = 0;
  let bytesDone = 0;
  let lastEmitAt = 0;
  let recentFiles: BackupFileProgressItem[] = [];

  const emitProgress = (
    currentFile: string,
    currentFileBytesDone: number,
    currentFileTotalBytes: number,
    force = false
  ) => {
    const now = Date.now();
    if (!force && now - lastEmitAt < 80) return;
    lastEmitAt = now;
    const filePct =
      currentFileTotalBytes > 0
        ? Math.min(100, Math.round((currentFileBytesDone / currentFileTotalBytes) * 100))
        : 100;
    const overallPct = Math.min(100, Math.round((doneFiles / totalFiles) * 100));
    onProgress({
      itemId,
      itemName,
      mode,
      doneFiles,
      totalFiles,
      percent: overallPct,
      phase: 'transferring',
      currentFile,
      currentFilePercent: filePct,
      currentFileBytesDone,
      currentFileTotalBytes,
      failedFiles: failedFiles.length,
      skippedFiles,
      bytesDone,
      totalBytes,
      recentFiles,
    });
  };

  for (const file of scan.files) {
    await yieldEventLoop();

    const targetFile = resolveSafePath(destPath, file.relativePath);
    if (!targetFile) {
      failedFiles.push({ name: file.relativePath, error: 'Invalid destination path' });
      recentFiles = upsertRecentFile(recentFiles, {
        name: file.relativePath,
        status: 'failed',
        percent: 0,
        sizeBytes: file.sizeBytes,
        bytesDone: 0,
        error: 'Invalid destination path',
      });
      doneFiles += 1;
      bytesDone += file.sizeBytes;
      emitProgress(file.relativePath, 0, file.sizeBytes, doneFiles === totalFiles);
      continue;
    }

    const skipped = await shouldSkipUnchangedFile(targetFile, file.sizeBytes, file.mtimeMs);
    if (skipped) {
      skippedFiles += 1;
      recentFiles = upsertRecentFile(recentFiles, {
        name: file.relativePath,
        status: 'skipped',
        percent: 100,
        sizeBytes: file.sizeBytes,
        bytesDone: file.sizeBytes,
      });
      doneFiles += 1;
      bytesDone += file.sizeBytes;
      emitProgress(file.relativePath, file.sizeBytes, file.sizeBytes, doneFiles === 1 || doneFiles === totalFiles);
      continue;
    }

    recentFiles = upsertRecentFile(recentFiles, {
      name: file.relativePath,
      status: 'active',
      percent: file.sizeBytes === 0 ? 100 : 0,
      sizeBytes: file.sizeBytes,
      bytesDone: 0,
    });
    emitProgress(file.relativePath, 0, file.sizeBytes, doneFiles === 0);

    const parentDir = path.dirname(targetFile);
    try {
      if (!createdDirs.has(parentDir)) {
        await fs.mkdir(parentDir, { recursive: true });
        createdDirs.add(parentDir);
      }
      await withRetry(async () => {
        const tmpPath = makeTempPartPath(targetFile);
        try {
          await copySingleFileWithProgress(file.fullPath, tmpPath, (copied) => {
            const pct =
              file.sizeBytes > 0
                ? Math.min(100, Math.round((copied / file.sizeBytes) * 100))
                : 100;
            recentFiles = upsertRecentFile(recentFiles, {
              name: file.relativePath,
              status: 'active',
              percent: pct,
              sizeBytes: file.sizeBytes,
              bytesDone: copied,
            });
            emitProgress(file.relativePath, copied, file.sizeBytes, false);
          });
          const mtime = new Date(file.mtimeMs);
          await fs.utimes(tmpPath, mtime, mtime).catch(() => {});
          await fs.rename(tmpPath, targetFile);
        } catch (err) {
          await fs.unlink(tmpPath).catch(() => {});
          throw err;
        }
      }, 2);
      copiedFiles += 1;
      recentFiles = upsertRecentFile(recentFiles, {
        name: file.relativePath,
        status: 'done',
        percent: 100,
        sizeBytes: file.sizeBytes,
        bytesDone: file.sizeBytes,
      });
    } catch (err) {
      const msg = getErrorMessage(err);
      failedFiles.push({ name: file.relativePath, error: msg });
      recentFiles = upsertRecentFile(recentFiles, {
        name: file.relativePath,
        status: 'failed',
        percent: 0,
        sizeBytes: file.sizeBytes,
        bytesDone: 0,
        error: msg,
      });
    }

    doneFiles += 1;
    bytesDone += file.sizeBytes;
    emitProgress(file.relativePath, file.sizeBytes, file.sizeBytes, doneFiles === 1 || doneFiles === totalFiles);
  }

  const succeeded = copiedFiles + skippedFiles;
  const errorSummary = formatBatchErrorSummary(
    totalFiles + scan.scanErrors.length,
    succeeded,
    failedFiles
  );

  return {
    ok: failedFiles.length === 0,
    totalFiles,
    copiedFiles,
    skippedFiles,
    failedFiles,
    errorSummary,
  };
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

function getReqClientIp(req: http.IncomingMessage): string {
  return (req.socket.remoteAddress ?? '').replace(/^::ffff:/, '').trim();
}

function getReqDeviceId(req: http.IncomingMessage): string | null {
  const rawHdr = req.headers['x-device-id'];
  const hdr = (Array.isArray(rawHdr) ? rawHdr[0] : rawHdr ?? '').trim();
  if (hdr) return hdr;
  try {
    const parsed = new URL(req.url ?? '/', 'http://localhost');
    const q = (parsed.searchParams.get('deviceId') ?? '').trim();
    return q || null;
  } catch {
    return null;
  }
}

function isBackupItemVisibleToDevice(
  item: BackupItem,
  backup: BackupData,
  deviceId: string | null,
  clientIp: string | null
): boolean {
  if (!deviceId) return true;
  if (item.ownerDeviceId) {
    return item.ownerDeviceId === deviceId;
  }
  // Legacy item without ownerDeviceId: only visible if its destination is assigned to this client's IP
  if (clientIp) {
    const cleanIp = clientIp.replace(/^::ffff:/, '').trim();
    const dest = resolveBackupDestination(backup, { item });
    if (dest?.assignedIp && dest.assignedIp.replace(/^::ffff:/, '').trim() === cleanIp) {
      return true;
    }
  }
  return false;
}

function filterBackupForDevice(
  backup: BackupData,
  deviceId: string | null,
  clientIp: string | null
): BackupData {
  if (!deviceId) return backup;
  return {
    ...backup,
    items: backup.items.filter((item) =>
      isBackupItemVisibleToDevice(item, backup, deviceId, clientIp)
    ),
  };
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
  private readonly uploadCooldownUntil = new Map<string, number>();
  private readonly pendingRetryByItemId = new Map<
    string,
    { itemId: string; ownerDeviceId?: string; ownerIp?: string; requestedAt: string }
  >();
  private lastStatusEmitAt = 0;

  requestRemoteRetry(item: BackupItem): void {
    this.pendingRetryByItemId.set(item.id, {
      itemId: item.id,
      ownerDeviceId: item.ownerDeviceId,
      ownerIp: item.ownerIp,
      requestedAt: new Date().toISOString(),
    });
  }

  clearRemoteRetry(itemId: string): void {
    this.pendingRetryByItemId.delete(itemId);
  }

  private consumePendingRetriesForClient(
    deviceId: string | null,
    clientIp: string
  ): string[] {
    if (this.pendingRetryByItemId.size === 0) return [];
    const matched: string[] = [];
    for (const [id, req] of this.pendingRetryByItemId.entries()) {
      const deviceMatch = Boolean(deviceId && req.ownerDeviceId && req.ownerDeviceId === deviceId);
      const ipMatch = Boolean(
        !req.ownerDeviceId && clientIp && req.ownerIp && req.ownerIp === clientIp
      );
      if (deviceMatch || ipMatch || (!req.ownerDeviceId && !req.ownerIp)) {
        matched.push(id);
      }
    }
    for (const id of matched) {
      this.pendingRetryByItemId.delete(id);
    }
    return matched;
  }
  private emitStatusTimer: ReturnType<typeof setTimeout> | null = null;
  private progressClearTimer: ReturnType<typeof setTimeout> | null = null;

  private emitProgressSafe(progress: BackupProgress | null): void {
    if (this.progressClearTimer) {
      clearTimeout(this.progressClearTimer);
      this.progressClearTimer = null;
    }
    this.onBackupProgress(progress);
  }

  private scheduleClearProgress(delayMs = 1200): void {
    if (this.progressClearTimer) {
      clearTimeout(this.progressClearTimer);
    }
    this.progressClearTimer = setTimeout(() => {
      this.progressClearTimer = null;
      this.onBackupProgress(null);
    }, delayMs);
  }

  private emitStatusThrottled(): void {
    const now = Date.now();
    if (now - this.lastStatusEmitAt >= 500) {
      this.lastStatusEmitAt = now;
      void this.emitStatus();
      return;
    }
    if (!this.emitStatusTimer) {
      this.emitStatusTimer = setTimeout(() => {
        this.emitStatusTimer = null;
        this.lastStatusEmitAt = Date.now();
        void this.emitStatus();
      }, Math.max(50, 500 - (now - this.lastStatusEmitAt)));
    }
  }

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
    if (this.emitStatusTimer) {
      clearTimeout(this.emitStatusTimer);
      this.emitStatusTimer = null;
    }
    if (this.progressClearTimer) {
      clearTimeout(this.progressClearTimer);
      this.progressClearTimer = null;
    }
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
            if (this.uploading) return;
            if ((this.uploadCooldownUntil.get(item.id) ?? 0) > Date.now()) return;
            void this.forceUploadItem(item.id);
          }, 1500);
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
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const retryItemIds = this.consumePendingRetriesForClient(deviceId, clientIp);
          void this.emitStatus();
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              ok: true,
              role: 'admin',
              timestamp: new Date().toISOString(),
              retryItemIds,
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
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const backup = await this.store.loadBackupData();
          const scoped = filterBackupForDevice(backup, deviceId, clientIp);
          const buf = BSON.serialize(scoped);
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': buf.byteLength,
          });
          res.end(buf);
          return;
        }

        if (req.method === 'POST' && url === '/api/backup/check') {
          this.recordClient(req, 'Checking backup files');
          const clientIp = (req.socket.remoteAddress ?? '').replace(/^::ffff:/, '');
          const backup = await this.store.loadBackupData();
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
            itemId?: string;
            destinationId?: string;
            files?: { relativePath?: string; sizeBytes?: number; mtimeMs?: number }[];
          };
          const item = body.itemId ? backup.items.find((i) => i.id === body.itemId) : null;
          const dest = resolveBackupDestination(backup, {
            item,
            destinationId: body.destinationId,
            clientIp,
          });
          if (!dest?.path) {
            res.writeHead(400, { 'Content-Type': 'application/json', 'Connection': 'close' });
            res.end(
              JSON.stringify({
                error: 'Admin has not selected a backup destination folder yet.',
              })
            );
            return;
          }
          const list = Array.isArray(body.files) ? body.files : [];
          const skip: string[] = [];
          for (let i = 0; i < list.length; i += 1) {
            if (i > 0 && i % 100 === 0) {
              await yieldEventLoop();
            }
            const f = list[i];
            if (!f.relativePath) continue;
            const targetPath = resolveSafePath(dest.path, f.relativePath);
            if (!targetPath) continue;
            if (
              typeof f.sizeBytes === 'number' &&
              typeof f.mtimeMs === 'number' &&
              (await shouldSkipUnchangedFile(targetPath, f.sizeBytes, f.mtimeMs))
            ) {
              skip.push(f.relativePath);
            }
          }
          res.writeHead(200, { 'Content-Type': 'application/json', 'Connection': 'close' });
          res.end(JSON.stringify({ ok: true, skip }));
          return;
        }

        if (req.method === 'POST' && url === '/api/backup/upload') {
          req.setTimeout(60000, () => {
            req.destroy(new Error('Upload request timed out on Admin'));
          });
          this.recordClient(req, 'Uploading backup file');
          const clientIp = (req.socket.remoteAddress ?? '').replace(/^::ffff:/, '');
          const rawRel = req.headers['x-relative-path'];
          const relPath = decodeURIComponent(
            Array.isArray(rawRel) ? rawRel[0] : rawRel ?? ''
          ).replace(/^[/\\]+/, '');
          const rawItemId = Array.isArray(req.headers['x-item-id'])
            ? req.headers['x-item-id'][0]
            : req.headers['x-item-id'];
          const rawDestId = Array.isArray(req.headers['x-destination-id'])
            ? req.headers['x-destination-id'][0]
            : req.headers['x-destination-id'];

          const backup = await this.store.loadBackupData();
          const item = rawItemId ? backup.items.find((i) => i.id === rawItemId) : null;
          const dest = resolveBackupDestination(backup, {
            item,
            destinationId: rawDestId || null,
            clientIp,
          });
          if (!dest?.path) {
            req.resume();
            res.writeHead(400, { 'Content-Type': 'application/json', 'Connection': 'close' });
            res.end(
              JSON.stringify({
                error: 'Admin has not selected a backup destination folder yet.',
              })
            );
            return;
          }

          const targetPath = relPath ? resolveSafePath(dest.path, relPath) : null;
          if (!targetPath) {
            req.resume();
            res.writeHead(400, { 'Content-Type': 'application/json', 'Connection': 'close' });
            res.end(JSON.stringify({ error: 'Invalid relative file path' }));
            return;
          }

          const rawSize = Array.isArray(req.headers['x-file-size'])
            ? req.headers['x-file-size'][0]
            : req.headers['x-file-size'];
          const rawMtime = Array.isArray(req.headers['x-file-mtime'])
            ? req.headers['x-file-mtime'][0]
            : req.headers['x-file-mtime'];
          const skipIfMatch = req.headers['x-skip-if-match'] === '1';
          const srcSize = rawSize !== undefined ? Number(rawSize) : NaN;
          const srcMtimeMs = rawMtime !== undefined ? Number(rawMtime) : NaN;

          if (
            skipIfMatch &&
            Number.isFinite(srcSize) &&
            Number.isFinite(srcMtimeMs) &&
            (await shouldSkipUnchangedFile(targetPath, srcSize, srcMtimeMs))
          ) {
            req.resume();
            this.emitStatusThrottled();
            res.writeHead(200, { 'Content-Type': 'application/json', 'Connection': 'close' });
            res.end(JSON.stringify({ ok: true, skipped: true, targetPath }));
            return;
          }

          await fs.mkdir(path.dirname(targetPath), { recursive: true });
          const tmpPath = makeTempPartPath(targetPath);
          const ws = createWriteStream(tmpPath);
          const onAborted = () => {
            ws.destroy(new Error('Client aborted upload'));
          };
          req.once('aborted', onAborted);
          try {
            await pipeline(req, ws);
            req.off('aborted', onAborted);
            if (Number.isFinite(srcMtimeMs) && srcMtimeMs > 0) {
              const mtime = new Date(srcMtimeMs);
              await fs.utimes(tmpPath, mtime, mtime).catch(() => {});
            }
            await withRetry(() => fs.rename(tmpPath, targetPath), 3);
            this.emitStatusThrottled();
            res.writeHead(200, { 'Content-Type': 'application/json', 'Connection': 'close' });
            res.end(JSON.stringify({ ok: true, skipped: false, targetPath }));
          } catch (uploadErr) {
            req.off('aborted', onAborted);
            await fs.unlink(tmpPath).catch(() => {});
            if (!res.headersSent) {
              res.writeHead(500, { 'Content-Type': 'application/json', 'Connection': 'close' });
              res.end(
                JSON.stringify({
                  error: getErrorMessage(uploadErr),
                })
              );
            }
          }
          return;
        }

        if (req.method === 'GET' && url === '/api/backup/report-files') {
          this.recordClient(req, 'Generating backup report');
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const backup = await this.store.loadBackupData();
          const scoped = filterBackupForDevice(backup, deviceId, clientIp);
          const files = await collectBackupReportFiles(scoped, { backupOnly: true });
          this.emitStatusThrottled();
          res.writeHead(200, { 'Content-Type': 'application/json', 'Connection': 'close' });
          res.end(JSON.stringify({ ok: true, files }));
          return;
        }

        if (req.method === 'GET' && url === '/api/backup/zip') {
          this.recordClient(req, 'Downloading backup ZIP');
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
          const modeParam = parsedUrl.searchParams.get('mode');
          const mode: BackupZipRequest['mode'] =
            modeParam === 'item' || modeParam === 'entry' ? modeParam : 'all';
          const itemId = parsedUrl.searchParams.get('itemId') ?? undefined;
          const subPath = parsedUrl.searchParams.get('subPath') ?? undefined;
          const destinationId = parsedUrl.searchParams.get('destinationId') ?? undefined;

          const backup = await this.store.loadBackupData();
          const scoped = filterBackupForDevice(backup, deviceId, clientIp);
          if (itemId && !scoped.items.some((i) => i.id === itemId)) {
            res.writeHead(403, { 'Content-Type': 'application/json', 'Connection': 'close' });
            res.end(JSON.stringify({ error: 'Access denied to this backup item' }));
            return;
          }
          const bundle = await collectBackupZipEntries(
            scoped,
            { mode, itemId, subPath, destinationId },
            { backupOnly: true }
          );

          res.writeHead(200, {
            'Content-Type': 'application/zip',
            'Connection': 'close',
            'Content-Disposition': `attachment; filename="${bundle.suggestedFileName.replace(/"/g, '')}"`,
            'x-zip-file-count': String(bundle.files.length),
          });
          this.emitStatusThrottled();

          const writer = new ZipStreamWriter(res);
          for (const dir of bundle.emptyDirs) {
            await writer.addEmptyDir(dir);
          }
          for (const file of bundle.files) {
            if (res.destroyed) break;
            await yieldEventLoop();
            try {
              await writer.addFile(file.entryName, file.fullPath, file.mtimeMs, file.sizeBytes);
            } catch {
              // Skip unreadable/locked files cleanly
            }
          }
          if (!res.destroyed) {
            await writer.finalize();
            res.end();
          }
          return;
        }

        if (req.method === 'GET' && url === '/api/backup/browse') {
          this.recordClient(req, 'Browsing backup folder');
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
          const itemId = parsedUrl.searchParams.get('itemId') ?? '';
          const subPath = parsedUrl.searchParams.get('subPath') ?? '';
          const backup = await this.store.loadBackupData();
          const item = backup.items.find((i) => i.id === itemId);
          if (!item) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backup item not found on Admin' }));
            return;
          }
          if (!isBackupItemVisibleToDevice(item, backup, deviceId, clientIp)) {
            res.writeHead(403, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Access denied to this backup folder' }));
            return;
          }
          const root = resolveItemBackupRootOnDisk(backup, item, { backupOnly: true });
          if (!root) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backed up folder not found on Admin disk' }));
            return;
          }
          const rootTarget = root.path;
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
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
          const itemId = parsedUrl.searchParams.get('itemId') ?? '';
          const rawSubPath = parsedUrl.searchParams.get('subPath') ?? '';
          const backup = await this.store.loadBackupData();
          const item = backup.items.find((i) => i.id === itemId);
          if (!item) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backup item not found on Admin' }));
            return;
          }
          if (!isBackupItemVisibleToDevice(item, backup, deviceId, clientIp)) {
            res.writeHead(403, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Access denied to this backup item' }));
            return;
          }
          const root = resolveItemBackupRootOnDisk(backup, item, { backupOnly: true });
          if (!root) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Backed up files not found on Admin disk' }));
            return;
          }
          const rootTarget = root.path;
          const subPath = normalizePosixSubPath(rawSubPath);
          const scanTarget = resolveSafePath(rootTarget, subPath);
          if (!scanTarget || !existsSync(scanTarget)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid backup subfolder path' }));
            return;
          }
          const scan = await collectBackupFiles(scanTarget, subPath);
          const entryPaths = scan.files.map((f) => normalizePosixSubPath(f.relativePath));
          const files = entryPaths.map((ep) =>
            ep ? path.join(item.name, ...ep.split('/')) : item.name
          );
          const fileMeta = scan.files.map((f) => ({
            entryPath: normalizePosixSubPath(f.relativePath),
            sizeBytes: f.sizeBytes,
            mtimeMs: f.mtimeMs,
          }));
          this.emitStatusThrottled();
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(
            JSON.stringify({
              ok: true,
              files,
              entryPaths,
              fileMeta,
              emptyDirs: scan.emptyDirs,
              totalBytes: scan.totalBytes,
            })
          );
          return;
        }

        if (req.method === 'GET' && url === '/api/backup/file') {
          this.recordClient(req, 'Downloading backup file');
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
          const itemId = parsedUrl.searchParams.get('itemId') ?? '';
          const subPath = parsedUrl.searchParams.get('subPath') ?? '';
          const relPath = (parsedUrl.searchParams.get('rel') ?? '').replace(/^[/\\]+/, '');
          const backup = await this.store.loadBackupData();

          let fullPath: string | null = null;
          if (itemId && subPath) {
            const item = backup.items.find((i) => i.id === itemId);
            if (!item) {
              res.writeHead(404, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Backup item not found on Admin' }));
              return;
            }
            if (!isBackupItemVisibleToDevice(item, backup, deviceId, clientIp)) {
              res.writeHead(403, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Access denied to this backup file' }));
              return;
            }
            const root = resolveItemBackupRootOnDisk(backup, item, { backupOnly: true });
            if (!root) {
              res.writeHead(404, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Backed up file not found on Admin disk' }));
              return;
            }
            fullPath = resolveSafePath(root.path, subPath);
          } else if (relPath) {
            for (const d of getNormalizedDestinations(backup)) {
              if (!d.path) continue;
              const candidate = resolveSafePath(d.path, relPath);
              if (candidate && existsSync(candidate)) {
                fullPath = candidate;
                break;
              }
            }
            if (!fullPath && backup.destinationPath) {
              fullPath = resolveSafePath(backup.destinationPath, relPath);
            }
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
            'x-file-mtime': String(Math.round(stat.mtimeMs)),
          });
          this.emitStatusThrottled();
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
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
            itemId?: string;
            destinationId?: string | null;
            lastError?: string | null;
            partial?: boolean;
          };
          const now = new Date().toISOString();
          if (body.itemId) {
            this.clearRemoteRetry(body.itemId);
          }
          const next = await this.store.mutateBackupData((backup) => {
            const items = backup.items.map((item) => {
              if (item.id !== body.itemId) return item;
              const dest = resolveBackupDestination(backup, {
                item,
                destinationId: body.destinationId,
                clientIp,
              });
              return {
                ...item,
                destinationId: dest?.id ?? item.destinationId ?? null,
                ownerDeviceId: item.ownerDeviceId || deviceId || undefined,
                ownerIp: clientIp || item.ownerIp,
                lastAttemptAt: now,
                retryRequestedAt: null,
                backedUp: body.partial ? false : true,
                lastBackedUpAt: now,
                backupTargetPath: dest?.path
                  ? path.join(dest.path, item.name)
                  : item.backupTargetPath,
                lastError: body.lastError ?? null,
              };
            });
            return { ...backup, items };
          });
          this.onBackupUpdated(next);
          void this.emitStatus();

          const scopedReply = filterBackupForDevice(next, deviceId, clientIp);
          const reply = BSON.serialize(scopedReply);
          res.writeHead(200, {
            'Content-Type': 'application/octet-stream',
            'Content-Length': reply.byteLength,
          });
          res.end(reply);
          return;
        }

        if (req.method === 'POST' && url === '/api/sync') {
          this.recordClient(req, 'Synced changes');
          const deviceId = getReqDeviceId(req);
          const clientIp = getReqClientIp(req);
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const bodyBuf = Buffer.concat(chunks);
          const decoded = BSON.deserialize(bodyBuf) as { ops?: SyncOperation[] };
          const rawOps = Array.isArray(decoded.ops) ? decoded.ops : [];

          // Enforce device isolation on backup ops when deviceId is provided
          let ops = rawOps;
          if (deviceId) {
            const currentBackup = await this.store.loadBackupData();
            ops = rawOps
              .map((op) => {
                if (op.type === 'upsert_backup_item' && op.item) {
                  return {
                    ...op,
                    item: {
                      ...op.item,
                      ownerDeviceId: op.item.ownerDeviceId || deviceId,
                      ownerIp: clientIp || op.item.ownerIp,
                    },
                  };
                }
                if (op.type === 'replace_backup' && op.backup) {
                  return {
                    ...op,
                    backup: {
                      ...op.backup,
                      items: (op.backup.items ?? []).map((it) => ({
                        ...it,
                        ownerDeviceId: it.ownerDeviceId || deviceId,
                        ownerIp: clientIp || it.ownerIp,
                      })),
                    },
                  };
                }
                return op;
              })
              .filter((op) => {
                if (op.type === 'delete_backup_item') {
                  const target = currentBackup.items.find((i) => i.id === op.itemId);
                  return !target || isBackupItemVisibleToDevice(target, currentBackup, deviceId, clientIp);
                }
                return true;
              });
          }

          const updated = await this.store.applySyncOperations(ops);
          const updatedBackup = await this.store.loadBackupData();
          this.lastSyncedAt = new Date().toISOString();
          this.onDataUpdated(updated);
          if (
            ops.some(
              (o) =>
                o.type === 'replace_backup' ||
                o.type === 'upsert_backup_item' ||
                o.type === 'delete_backup_item'
            )
          ) {
            this.onBackupUpdated(updatedBackup);
          }
          void this.emitStatus();

          const scopedReplyBackup = filterBackupForDevice(updatedBackup, deviceId, clientIp);
          const reply = BSON.serialize({
            ok: true,
            data: updated,
            backup: scopedReplyBackup,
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

    srv.keepAliveTimeout = 60000;
    srv.headersTimeout = 65000;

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

  private async fetchSkipSetFromAdmin(
    baseUrl: string,
    item: BackupItem,
    files: CollectedBackupFile[]
  ): Promise<Set<string>> {
    const skipSet = new Set<string>();
    const CHUNK_SIZE = 500;
    for (let i = 0; i < files.length; i += CHUNK_SIZE) {
      const slice = files.slice(i, i + CHUNK_SIZE);
      try {
        const res = await fetch(`${baseUrl}/api/backup/check`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Connection': 'close' },
          body: JSON.stringify({
            itemId: item.id,
            destinationId: item.destinationId ?? undefined,
            files: slice.map((f) => ({
              relativePath: f.relativePath,
              sizeBytes: f.sizeBytes,
              mtimeMs: Math.round(f.mtimeMs),
            })),
          }),
          signal: AbortSignal.timeout(30000),
        });
        if (res.status === 404) {
          // Older Admin build without batch check endpoint; fall back cleanly
          return skipSet;
        }
        if (!res.ok) return skipSet;
        const json = (await res.json()) as { skip?: string[] };
        if (Array.isArray(json.skip)) {
          for (const rel of json.skip) {
            skipSet.add(rel);
          }
        }
      } catch {
        // Non-fatal; individual upload handles it
        return skipSet;
      }
    }
    return skipSet;
  }

  private streamUploadFile(
    baseUrl: string,
    item: BackupItem,
    file: CollectedBackupFile,
    onBytes?: (bytesSent: number) => void
  ): Promise<{ ok: boolean; skipped: boolean }> {
    return new Promise((resolve, reject) => {
      let settled = false;
      let bytesSent = 0;
      const targetUrl = new URL(`${baseUrl}/api/backup/upload`);
      const rs = createReadStream(file.fullPath, { highWaterMark: 64 * 1024 });

      const done = (err?: unknown, result?: { ok: boolean; skipped: boolean }) => {
        if (settled) return;
        settled = true;
        clearTimeout(stallTimer);
        if (err) {
          rs.destroy();
          req.destroy();
          reject(err);
        } else {
          resolve(result ?? { ok: true, skipped: false });
        }
      };

      const resetStallTimer = () => {
        clearTimeout(stallTimer);
        stallTimer = setTimeout(() => {
          done(new Error(`Upload stalled for ${file.relativePath} (no progress for 25s)`));
        }, 25000);
      };

      let stallTimer = setTimeout(() => {
        done(new Error(`Upload stalled for ${file.relativePath} (no progress for 25s)`));
      }, 25000);

      const req = http.request(
        {
          hostname: targetUrl.hostname,
          port: targetUrl.port || 80,
          path: targetUrl.pathname,
          method: 'POST',
          agent: false, // Fresh socket per file — eliminates stale keep-alive deadlocks
          timeout: 25000,
          headers: {
            'Connection': 'close',
            'Content-Type': 'application/octet-stream',
            'Content-Length': String(file.sizeBytes),
            'x-item-id': item.id,
            'x-destination-id': item.destinationId ?? '',
            'x-relative-path': encodeURIComponent(file.relativePath),
            'x-file-size': String(file.sizeBytes),
            'x-file-mtime': String(Math.round(file.mtimeMs)),
            'x-skip-if-match': '0',
          },
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on('data', (chunk) => {
            resetStallTimer();
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          });
          res.on('end', () => {
            const text = Buffer.concat(chunks).toString('utf8');
            const status = res.statusCode ?? 0;
            if (status >= 200 && status < 300) {
              let skipped = false;
              try {
                const parsed = JSON.parse(text) as { skipped?: boolean };
                skipped = Boolean(parsed.skipped);
              } catch {
                // ignore parse errors
              }
              done(undefined, { ok: true, skipped });
            } else {
              done(new Error(text || `HTTP ${status}`));
            }
          });
          res.on('error', (err) => done(err));
          res.on('aborted', () => done(new Error('Response aborted by Admin')));
        }
      );

      req.on('timeout', () => {
        done(new Error(`Upload timed out for ${file.relativePath}`));
      });
      req.on('error', (err) => done(err));

      rs.on('data', (chunk) => {
        resetStallTimer();
        bytesSent += typeof chunk === 'string' ? Buffer.byteLength(chunk) : chunk.length;
        if (onBytes) onBytes(bytesSent);
      });
      rs.on('error', (err) => done(err));
      rs.pipe(req);
    });
  }

  private async streamDownloadFileToPath(
    urlStr: string,
    outPath: string,
    expectedSize?: number,
    expectedMtimeMs?: number,
    onBytes?: (bytesReceived: number, totalBytes: number) => void
  ): Promise<'downloaded' | 'skipped'> {
    if (
      expectedSize !== undefined &&
      expectedMtimeMs !== undefined &&
      (await shouldSkipUnchangedFile(outPath, expectedSize, expectedMtimeMs))
    ) {
      return 'skipped';
    }

    const myDeviceId = await this.store.getDeviceId();
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await withRetry(async () => {
      const tmpPath = makeTempPartPath(outPath);
      try {
        const mtimeMs = await new Promise<number | undefined>((resolve, reject) => {
          let settled = false;
          let bytesReceived = 0;
          let totalBytes = expectedSize ?? 0;
          const urlObj = new URL(urlStr);
          let ws: ReturnType<typeof createWriteStream> | null = null;

          const done = (err?: unknown, serverMtime?: number) => {
            if (settled) return;
            settled = true;
            clearTimeout(stallTimer);
            if (err) {
              req.destroy();
              if (ws) ws.destroy();
              reject(err);
            } else {
              resolve(serverMtime);
            }
          };

          const resetStallTimer = () => {
            clearTimeout(stallTimer);
            stallTimer = setTimeout(() => {
              done(new Error('Download stalled (no data for 25s)'));
            }, 25000);
          };

          let stallTimer = setTimeout(() => {
            done(new Error('Download stalled (no data for 25s)'));
          }, 25000);

          const req = http.get(
            {
              hostname: urlObj.hostname,
              port: urlObj.port || 80,
              path: `${urlObj.pathname}${urlObj.search}`,
              agent: false, // Fresh socket per file — no stale keep-alive hangs
              timeout: 25000,
              headers: {
                'Connection': 'close',
                'x-device-id': myDeviceId,
              },
            },
            (res) => {
              const status = res.statusCode ?? 0;
              if (status < 200 || status >= 300) {
                res.resume();
                done(new Error(`HTTP ${status}`));
                return;
              }
              const cl = Number(res.headers['content-length']);
              if (Number.isFinite(cl) && cl >= 0) totalBytes = cl;
              const rawMtime = res.headers['x-file-mtime'];
              const serverMtime = rawMtime ? Number(rawMtime) : expectedMtimeMs;

              ws = createWriteStream(tmpPath);
              ws.on('error', (err) => done(err));
              ws.on('finish', () => done(undefined, serverMtime));

              res.on('data', (chunk) => {
                resetStallTimer();
                bytesReceived += Buffer.isBuffer(chunk) ? chunk.length : Buffer.byteLength(chunk);
                if (onBytes) onBytes(bytesReceived, totalBytes);
              });
              res.on('error', (err) => done(err));
              res.on('aborted', () => done(new Error('Download aborted by Admin')));
              res.pipe(ws);
            }
          );

          req.on('timeout', () => done(new Error('Download timed out')));
          req.on('error', (err) => done(err));
        });

        if (mtimeMs && Number.isFinite(mtimeMs) && mtimeMs > 0) {
          const mtime = new Date(mtimeMs);
          await fs.utimes(tmpPath, mtime, mtime).catch(() => {});
        }
        await withRetry(() => fs.rename(tmpPath, outPath), 3);
      } catch (err) {
        await fs.unlink(tmpPath).catch(() => {});
        throw err;
      }
    }, 2);
    return 'downloaded';
  }

  private async uploadSingleItem(
    item: BackupItem,
    baseUrl: string
  ): Promise<{ data: BackupData | null; ok: boolean; error?: string }> {
    this.emitProgressSafe({
      itemId: item.id,
      itemName: item.name,
      mode: 'upload',
      doneFiles: 0,
      totalFiles: 0,
      percent: 0,
      phase: 'scanning',
      currentFile: 'Scanning files...',
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0,
      recentFiles: [],
    });

    const scan = await collectBackupFiles(item.sourcePath, item.name, (count, currentPath) => {
      this.emitProgressSafe({
        itemId: item.id,
        itemName: item.name,
        mode: 'upload',
        doneFiles: 0,
        totalFiles: count,
        percent: 0,
        phase: 'scanning',
        currentFile: currentPath,
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: 0,
        totalBytes: 0,
        recentFiles: [],
      });
    });

    const failedFiles: BatchFailure[] = scan.scanErrors.map((se) => ({
      name: se.path,
      error: se.error,
    }));

    const totalFiles = scan.files.length;
    const totalBytes = scan.totalBytes;

    if (totalFiles === 0) {
      const errorSummary = formatBatchErrorSummary(
        scan.scanErrors.length,
        0,
        failedFiles
      );
      if (failedFiles.length > 0) {
        return { data: null, ok: false, error: errorSummary ?? 'No readable files found' };
      }
      const doneRes = await fetch(`${baseUrl}/api/backup/mark-done`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Connection': 'close' },
        body: JSON.stringify({ itemId: item.id, partial: false, lastError: null }),
        signal: AbortSignal.timeout(15000),
      });
      if (doneRes.ok) {
        const bkpBuf = Buffer.from(await doneRes.arrayBuffer());
        const updated = BSON.deserialize(bkpBuf) as BackupData;
        await this.store.saveBackupData(updated);
        this.onBackupUpdated(updated);
        return { data: updated, ok: true };
      }
      return { data: null, ok: true };
    }

    // Batch-check which files are already on Admin with matching size & mtime
    this.emitProgressSafe({
      itemId: item.id,
      itemName: item.name,
      mode: 'upload',
      doneFiles: 0,
      totalFiles,
      percent: 0,
      phase: 'checking',
      currentFile: `Checking ${totalFiles.toLocaleString()} files with Admin...`,
      failedFiles: failedFiles.length,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes,
      recentFiles: [],
    });

    const skipSet = await this.fetchSkipSetFromAdmin(baseUrl, item, scan.files);

    let doneFiles = 0;
    let uploadedFiles = 0;
    let skippedFiles = 0;
    let bytesDone = 0;
    let lastEmitAt = 0;
    let recentFiles: BackupFileProgressItem[] = [];

    const emitProgress = (
      currentFile: string,
      currentFileBytesDone: number,
      currentFileTotalBytes: number,
      force = false
    ) => {
      const now = Date.now();
      if (!force && now - lastEmitAt < 80) return;
      lastEmitAt = now;
      const filePct =
        currentFileTotalBytes > 0
          ? Math.min(100, Math.round((currentFileBytesDone / currentFileTotalBytes) * 100))
          : 100;
      this.emitProgressSafe({
        itemId: item.id,
        itemName: item.name,
        mode: 'upload',
        doneFiles,
        totalFiles,
        percent: Math.min(100, Math.round((doneFiles / totalFiles) * 100)),
        phase: 'transferring',
        currentFile,
        currentFilePercent: filePct,
        currentFileBytesDone,
        currentFileTotalBytes,
        failedFiles: failedFiles.length,
        skippedFiles,
        bytesDone,
        totalBytes,
        recentFiles,
      });
    };

    // Strictly ONE file at a time — predictable, no socket contention, per-file circle progress!
    for (const file of scan.files) {
      await yieldEventLoop();

      if (skipSet.has(file.relativePath)) {
        skippedFiles += 1;
        recentFiles = upsertRecentFile(recentFiles, {
          name: file.relativePath,
          status: 'skipped',
          percent: 100,
          sizeBytes: file.sizeBytes,
          bytesDone: file.sizeBytes,
        });
        doneFiles += 1;
        bytesDone += file.sizeBytes;
        emitProgress(
          file.relativePath,
          file.sizeBytes,
          file.sizeBytes,
          doneFiles === 1 || doneFiles === totalFiles
        );
        continue;
      }

      recentFiles = upsertRecentFile(recentFiles, {
        name: file.relativePath,
        status: 'active',
        percent: file.sizeBytes === 0 ? 100 : 0,
        sizeBytes: file.sizeBytes,
        bytesDone: 0,
      });
      emitProgress(file.relativePath, 0, file.sizeBytes, true);

      try {
        const res = await withRetry(
          () =>
            this.streamUploadFile(baseUrl, item, file, (sent) => {
              const pct =
                file.sizeBytes > 0
                  ? Math.min(100, Math.round((sent / file.sizeBytes) * 100))
                  : 100;
              recentFiles = upsertRecentFile(recentFiles, {
                name: file.relativePath,
                status: 'active',
                percent: pct,
                sizeBytes: file.sizeBytes,
                bytesDone: sent,
              });
              emitProgress(file.relativePath, sent, file.sizeBytes, false);
            }),
          2
        );
        if (res.skipped) {
          skippedFiles += 1;
          recentFiles = upsertRecentFile(recentFiles, {
            name: file.relativePath,
            status: 'skipped',
            percent: 100,
            sizeBytes: file.sizeBytes,
            bytesDone: file.sizeBytes,
          });
        } else {
          uploadedFiles += 1;
          recentFiles = upsertRecentFile(recentFiles, {
            name: file.relativePath,
            status: 'done',
            percent: 100,
            sizeBytes: file.sizeBytes,
            bytesDone: file.sizeBytes,
          });
        }
      } catch (err) {
        const msg = getErrorMessage(err);
        failedFiles.push({ name: file.relativePath, error: msg });
        recentFiles = upsertRecentFile(recentFiles, {
          name: file.relativePath,
          status: 'failed',
          percent: 0,
          sizeBytes: file.sizeBytes,
          bytesDone: 0,
          error: msg,
        });
      }

      doneFiles += 1;
      bytesDone += file.sizeBytes;
      emitProgress(file.relativePath, file.sizeBytes, file.sizeBytes, true);
    }

    const succeeded = uploadedFiles + skippedFiles;
    const errorSummary = formatBatchErrorSummary(
      totalFiles + scan.scanErrors.length,
      succeeded,
      failedFiles
    );
    const hasFailures = failedFiles.length > 0;

    this.emitProgressSafe({
      itemId: item.id,
      itemName: item.name,
      mode: 'upload',
      doneFiles: totalFiles,
      totalFiles,
      percent: 100,
      phase: 'finalizing',
      currentFile: hasFailures ? errorSummary ?? 'Finished with errors' : 'Done',
      currentFilePercent: 100,
      currentFileBytesDone: 0,
      currentFileTotalBytes: 0,
      failedFiles: failedFiles.length,
      skippedFiles,
      bytesDone,
      totalBytes,
      recentFiles,
    });

    let updated: BackupData | null = null;
    try {
      const myDeviceId = await this.store.getDeviceId();
      const doneRes = await fetch(`${baseUrl}/api/backup/mark-done`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Connection': 'close',
          'x-device-id': myDeviceId,
        },
        body: JSON.stringify({
          itemId: item.id,
          destinationId: item.destinationId ?? null,
          partial: hasFailures,
          lastError: errorSummary,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (doneRes.ok) {
        const bkpBuf = Buffer.from(await doneRes.arrayBuffer());
        updated = BSON.deserialize(bkpBuf) as BackupData;
        await this.store.saveBackupData(updated);
        this.onBackupUpdated(updated);
      }
    } catch {
      // ignore mark-done transient error; local backup reflects status
    }

    if (hasFailures) {
      this.uploadCooldownUntil.set(item.id, Date.now() + 30000);
      return { data: updated, ok: false, error: errorSummary ?? 'Some files failed to upload' };
    }
    this.uploadCooldownUntil.delete(item.id);
    return { data: updated, ok: true };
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

    // Manual restart always bypasses the 30s cooldown
    this.uploadCooldownUntil.delete(itemId);

    this.uploading = true;
    try {
      const res = await this.uploadSingleItem(item, baseUrl);
      this.adminOnline = true;
      this.lastSyncedAt = new Date().toISOString();
      this.lastError = res.ok ? null : res.error ?? null;
      await this.emitStatus();
      return {
        data: res.data ?? (await this.store.loadBackupData()),
        ok: res.ok,
        error: res.error,
      };
    } catch (err) {
      const message = getErrorMessage(err);
      this.lastError = message;
      this.uploadCooldownUntil.set(item.id, Date.now() + 30000);
      await this.emitStatus();
      return { data: localBackup, ok: false, error: message };
    } finally {
      this.uploading = false;
      this.scheduleClearProgress(1200);
    }
  }

  async uploadPendingBackups(forceItemIds?: string[]): Promise<void> {
    if (this.config.role !== 'employee') return;
    if (this.uploading) return;
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) return;

    const forceSet = new Set(forceItemIds ?? []);
    for (const id of forceSet) {
      this.uploadCooldownUntil.delete(id);
    }

    const myDeviceId = await this.store.getDeviceId();
    const localBackup = await this.store.loadBackupData();
    const now = Date.now();
    // Only auto-upload items owned by this PC (prevents Employee B from hijacking Employee A's items!)
    const pendingItems = localBackup.items.filter(
      (item: BackupItem) =>
        (forceSet.has(item.id) || !item.backedUp) &&
        (!item.ownerDeviceId || item.ownerDeviceId === myDeviceId) &&
        existsSync(item.sourcePath) &&
        (forceSet.has(item.id) || (this.uploadCooldownUntil.get(item.id) ?? 0) <= now)
    );
    if (pendingItems.length === 0) return;

    this.uploading = true;
    try {
      for (const item of pendingItems) {
        try {
          const res = await this.uploadSingleItem(item, baseUrl);
          if (!res.ok) {
            this.lastError = res.error ?? 'Failed to upload backup';
            await this.emitStatus();
          }
        } catch (err) {
          this.lastError = getErrorMessage(err);
          this.uploadCooldownUntil.set(item.id, Date.now() + 30000);
          await this.emitStatus();
        }
      }
    } finally {
      this.uploading = false;
      this.scheduleClearProgress(1200);
    }
  }

  async retryAllPendingBackups(): Promise<{
    data: BackupData;
    startedCount: number;
    remoteQueuedCount: number;
  }> {
    this.uploadCooldownUntil.clear();
    const myDeviceId = await this.store.getDeviceId();
    const localBackup = await this.store.loadBackupData();
    const candidates = localBackup.items.filter(
      (item) =>
        !item.backedUp &&
        (!item.ownerDeviceId || item.ownerDeviceId === myDeviceId) &&
        existsSync(item.sourcePath)
    );
    if (candidates.length > 0 && !this.uploading) {
      void this.uploadPendingBackups(candidates.map((c) => c.id));
    }
    return {
      data: localBackup,
      startedCount: candidates.length,
      remoteQueuedCount: 0,
    };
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
      this.emitProgressSafe({
        itemId: item.id,
        itemName: item.name,
        mode: 'download',
        doneFiles: 0,
        totalFiles: 0,
        percent: 0,
        phase: 'scanning',
        currentFile: 'Listing files on Admin...',
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: 0,
        totalBytes: 0,
      });

      const myDeviceId = await this.store.getDeviceId();
      const listRes = await fetch(
        `${baseUrl}/api/backup/files?itemId=${encodeURIComponent(item.id)}&deviceId=${encodeURIComponent(myDeviceId)}`,
        {
          headers: { 'x-device-id': myDeviceId },
          signal: AbortSignal.timeout(60000),
        }
      );
      if (!listRes.ok) {
        const errText = await listRes.text();
        throw new Error(errText || 'Could not list backup files on Admin.');
      }
      const listJson = (await listRes.json()) as {
        files?: string[];
        entryPaths?: string[];
        fileMeta?: { entryPath: string; sizeBytes: number; mtimeMs: number }[];
        emptyDirs?: string[];
        totalBytes?: number;
      };
      const metaList = Array.isArray(listJson.fileMeta)
        ? listJson.fileMeta
        : Array.isArray(listJson.entryPaths)
        ? listJson.entryPaths.map((ep) => ({ entryPath: ep, sizeBytes: 0, mtimeMs: 0 }))
        : Array.isArray(listJson.files)
        ? listJson.files.map((rel) => ({
            entryPath: normalizePosixSubPath(rel).split('/').slice(1).join('/'),
            sizeBytes: 0,
            mtimeMs: 0,
          }))
        : [];

      const targetRoot = path.join(saveDir, item.name);
      if (item.kind === 'folder') {
        await fs.mkdir(targetRoot, { recursive: true });
        for (const d of listJson.emptyDirs ?? []) {
          const dirFull = resolveSafePath(targetRoot, d);
          if (dirFull) await fs.mkdir(dirFull, { recursive: true }).catch(() => {});
        }
      }

      if (metaList.length === 0) {
        if (item.kind === 'folder') {
          return { ok: true, savedPath: targetRoot };
        }
        throw new Error('No files found in this backup on Admin.');
      }

      const totalFiles = metaList.length;
      const totalBytes =
        typeof listJson.totalBytes === 'number'
          ? listJson.totalBytes
          : metaList.reduce((acc, m) => acc + (m.sizeBytes || 0), 0);
      let doneFiles = 0;
      let downloadedFiles = 0;
      let skippedFiles = 0;
      let bytesDone = 0;
      let lastEmitAt = 0;
      let recentFiles: BackupFileProgressItem[] = [];
      const failedFiles: BatchFailure[] = [];

      const emitProgress = (
        currentFile: string,
        currentFileBytesDone: number,
        currentFileTotalBytes: number,
        force = false
      ) => {
        const now = Date.now();
        if (!force && now - lastEmitAt < 80) return;
        lastEmitAt = now;
        const filePct =
          currentFileTotalBytes > 0
            ? Math.min(100, Math.round((currentFileBytesDone / currentFileTotalBytes) * 100))
            : 100;
        this.emitProgressSafe({
          itemId: item.id,
          itemName: item.name,
          mode: 'download',
          doneFiles,
          totalFiles,
          percent: Math.min(100, Math.round((doneFiles / totalFiles) * 100)),
          phase: 'transferring',
          currentFile,
          currentFilePercent: filePct,
          currentFileBytesDone,
          currentFileTotalBytes,
          failedFiles: failedFiles.length,
          skippedFiles,
          bytesDone,
          totalBytes,
          recentFiles,
        });
      };

      // Strictly ONE file at a time
      for (const meta of metaList) {
        await yieldEventLoop();
        const label = meta.entryPath || item.name;
        const size = meta.sizeBytes || 0;
        const outPath =
          item.kind === 'file'
            ? targetRoot
            : resolveSafePath(targetRoot, meta.entryPath);
        if (!outPath) {
          failedFiles.push({ name: label, error: 'Invalid output path' });
          recentFiles = upsertRecentFile(recentFiles, {
            name: label,
            status: 'failed',
            percent: 0,
            sizeBytes: size,
            bytesDone: 0,
            error: 'Invalid output path',
          });
          doneFiles += 1;
          bytesDone += size;
          emitProgress(label, 0, size, true);
          continue;
        }
        const urlStr = meta.entryPath
          ? `${baseUrl}/api/backup/file?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(meta.entryPath)}`
          : `${baseUrl}/api/backup/file?rel=${encodeURIComponent(item.name)}`;

        recentFiles = upsertRecentFile(recentFiles, {
          name: label,
          status: 'active',
          percent: size === 0 ? 100 : 0,
          sizeBytes: size,
          bytesDone: 0,
        });
        emitProgress(label, 0, size, true);

        try {
          const outcome = await this.streamDownloadFileToPath(
            urlStr,
            outPath,
            meta.sizeBytes || undefined,
            meta.mtimeMs || undefined,
            (received, fileTotal) => {
              const effectiveTotal = fileTotal || size;
              const pct =
                effectiveTotal > 0
                  ? Math.min(100, Math.round((received / effectiveTotal) * 100))
                  : 100;
              recentFiles = upsertRecentFile(recentFiles, {
                name: label,
                status: 'active',
                percent: pct,
                sizeBytes: effectiveTotal,
                bytesDone: received,
              });
              emitProgress(label, received, effectiveTotal, false);
            }
          );
          if (outcome === 'skipped') {
            skippedFiles += 1;
            recentFiles = upsertRecentFile(recentFiles, {
              name: label,
              status: 'skipped',
              percent: 100,
              sizeBytes: size,
              bytesDone: size,
            });
          } else {
            downloadedFiles += 1;
            recentFiles = upsertRecentFile(recentFiles, {
              name: label,
              status: 'done',
              percent: 100,
              sizeBytes: size,
              bytesDone: size,
            });
          }
        } catch (err) {
          const msg = getErrorMessage(err);
          failedFiles.push({ name: label, error: msg });
          recentFiles = upsertRecentFile(recentFiles, {
            name: label,
            status: 'failed',
            percent: 0,
            sizeBytes: size,
            bytesDone: 0,
            error: msg,
          });
        }
        doneFiles += 1;
        bytesDone += size;
        emitProgress(label, size, size, true);
      }

      const summary = formatBatchErrorSummary(
        totalFiles,
        downloadedFiles + skippedFiles,
        failedFiles
      );
      return {
        ok: failedFiles.length === 0,
        savedPath: targetRoot,
        error: summary ?? undefined,
      };
    } catch (err) {
      return {
        ok: false,
        error: getErrorMessage(err),
      };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }

  async downloadBackupZipFromAdmin(
    zipReq: BackupZipRequest,
    savePath: string,
    label: string
  ): Promise<BackupZipResult> {
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { ok: false, error: 'Admin IP is not configured.' };
    }
    const myDeviceId = await this.store.getDeviceId();
    const params = new URLSearchParams();
    params.set('mode', zipReq.mode);
    params.set('deviceId', myDeviceId);
    if (zipReq.itemId) params.set('itemId', zipReq.itemId);
    if (zipReq.subPath) params.set('subPath', zipReq.subPath);
    if (zipReq.destinationId) params.set('destinationId', zipReq.destinationId);

    const tmpPath = makeTempPartPath(savePath);
    try {
      await fs.mkdir(path.dirname(savePath), { recursive: true });
      this.emitProgressSafe({
        itemId: zipReq.itemId || '__zip__',
        itemName: `${label}.zip`,
        mode: 'download',
        doneFiles: 0,
        totalFiles: 1,
        percent: 0,
        phase: 'scanning',
        currentFile: 'Preparing ZIP on Admin...',
        currentFilePercent: 0,
        currentFileBytesDone: 0,
        currentFileTotalBytes: 0,
        bytesDone: 0,
        totalBytes: 0,
      });

      const fileCount = await new Promise<number>((resolve, reject) => {
        let settled = false;
        let receivedBytes = 0;
        let lastEmitAt = 0;
        const urlObj = new URL(`${baseUrl}/api/backup/zip?${params.toString()}`);
        let ws: ReturnType<typeof createWriteStream> | null = null;

        const done = (err?: unknown, count = 0) => {
          if (settled) return;
          settled = true;
          clearTimeout(stallTimer);
          if (err) {
            req.destroy();
            if (ws) ws.destroy();
            reject(err);
          } else {
            resolve(count);
          }
        };

        const resetStall = () => {
          clearTimeout(stallTimer);
          stallTimer = setTimeout(() => {
            done(new Error('ZIP download stalled (no data for 45s)'));
          }, 45000);
        };

        let stallTimer = setTimeout(() => {
          done(new Error('ZIP download stalled (no data for 45s)'));
        }, 45000);

        const req = http.get(
          {
            hostname: urlObj.hostname,
            port: urlObj.port || 80,
            path: `${urlObj.pathname}${urlObj.search}`,
            agent: false,
            timeout: 45000,
            headers: {
              'Connection': 'close',
              'x-device-id': myDeviceId,
            },
          },
          (res) => {
            const status = res.statusCode ?? 0;
            if (status < 200 || status >= 300) {
              res.resume();
              done(
                new Error(
                  status === 404
                    ? 'Please update & restart the Admin app to enable ZIP downloads.'
                    : `ZIP download failed (HTTP ${status})`
                )
              );
              return;
            }
            const headerCount = Number(res.headers['x-zip-file-count'] ?? 0);
            ws = createWriteStream(tmpPath);
            ws.on('error', (err) => done(err));
            ws.on('finish', () => done(undefined, Number.isFinite(headerCount) ? headerCount : 0));

            res.on('data', (chunk) => {
              resetStall();
              receivedBytes += Buffer.isBuffer(chunk) ? chunk.length : Buffer.byteLength(chunk);
              const now = Date.now();
              if (now - lastEmitAt >= 100) {
                lastEmitAt = now;
                this.emitProgressSafe({
                  itemId: zipReq.itemId || '__zip__',
                  itemName: `${label}.zip`,
                  mode: 'download',
                  doneFiles: 0,
                  totalFiles: headerCount || 1,
                  percent: 50,
                  phase: 'transferring',
                  currentFile: `Receiving ZIP (${(receivedBytes / (1024 * 1024)).toFixed(1)} MB)...`,
                  currentFilePercent: 50,
                  currentFileBytesDone: receivedBytes,
                  currentFileTotalBytes: 0,
                  bytesDone: receivedBytes,
                  totalBytes: 0,
                });
              }
            });
            res.on('error', (err) => done(err));
            res.on('aborted', () => done(new Error('ZIP download aborted by Admin')));
            res.pipe(ws);
          }
        );

        req.on('timeout', () => done(new Error('ZIP download timed out')));
        req.on('error', (err) => done(err));
      });

      await fs.mkdir(path.dirname(savePath), { recursive: true });
      await withRetry(() => fs.rename(tmpPath, savePath), 3);

      this.emitProgressSafe({
        itemId: zipReq.itemId || '__zip__',
        itemName: `${label}.zip`,
        mode: 'download',
        doneFiles: fileCount || 1,
        totalFiles: fileCount || 1,
        percent: 100,
        phase: 'finalizing',
        currentFile: 'ZIP saved',
        currentFilePercent: 100,
        bytesDone: 0,
        totalBytes: 0,
      });

      return { ok: true, savedPath: savePath, fileCount };
    } catch (err) {
      await fs.unlink(tmpPath).catch(() => {});
      return { ok: false, error: getErrorMessage(err) };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }

  async getBackupReportFilesFromAdmin(): Promise<BackupReportFilesResult> {
    const baseUrl = buildBaseUrl(this.config.adminIp, this.config.port);
    if (!baseUrl) {
      return { ok: false, error: 'Admin IP is not configured.' };
    }
    try {
      const myDeviceId = await this.store.getDeviceId();
      const res = await fetch(
        `${baseUrl}/api/backup/report-files?deviceId=${encodeURIComponent(myDeviceId)}`,
        {
          headers: { 'x-device-id': myDeviceId },
          signal: AbortSignal.timeout(60000),
        }
      );
      if (!res.ok) {
        return {
          ok: false,
          error:
            res.status === 404
              ? 'Please update & restart the Admin app to generate backup PDF reports.'
              : `Failed to load backup files from Admin (${res.status})`,
        };
      }
      const data = (await res.json()) as Partial<BackupReportFilesResult>;
      return {
        ok: true,
        files: Array.isArray(data.files) ? data.files : [],
      };
    } catch (err) {
      return {
        ok: false,
        error: getErrorMessage(err),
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
      const myDeviceId = await this.store.getDeviceId();
      const res = await fetch(
        `${baseUrl}/api/backup/browse?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(subPath)}&deviceId=${encodeURIComponent(myDeviceId)}`,
        {
          headers: { 'x-device-id': myDeviceId },
          signal: AbortSignal.timeout(10000),
        }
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
        let lastEmitAt = 0;
        this.emitProgressSafe({
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles: 0,
          totalFiles: 1,
          percent: 0,
          phase: 'transferring',
          currentFile: entryName,
          currentFilePercent: 0,
          currentFileBytesDone: 0,
          currentFileTotalBytes: 0,
          failedFiles: 0,
          skippedFiles: 0,
          bytesDone: 0,
          totalBytes: 0,
          recentFiles: [
            { name: entryName, status: 'active', percent: 0, sizeBytes: 0, bytesDone: 0 },
          ],
        });
        await this.streamDownloadFileToPath(
          `${baseUrl}/api/backup/file?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(relPath)}`,
          saveTarget,
          undefined,
          undefined,
          (received, total) => {
            const now = Date.now();
            if (now - lastEmitAt < 80 && (total === 0 || received < total)) return;
            lastEmitAt = now;
            const pct = total > 0 ? Math.min(100, Math.round((received / total) * 100)) : 0;
            this.emitProgressSafe({
              itemId: item.id,
              itemName: entryName,
              mode: 'download',
              doneFiles: 0,
              totalFiles: 1,
              percent: pct,
              phase: 'transferring',
              currentFile: entryName,
              currentFilePercent: pct,
              currentFileBytesDone: received,
              currentFileTotalBytes: total,
              failedFiles: 0,
              skippedFiles: 0,
              bytesDone: received,
              totalBytes: total,
              recentFiles: [
                {
                  name: entryName,
                  status: 'active',
                  percent: pct,
                  sizeBytes: total,
                  bytesDone: received,
                },
              ],
            });
          }
        );
        this.emitProgressSafe({
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles: 1,
          totalFiles: 1,
          percent: 100,
          phase: 'transferring',
          currentFile: entryName,
          currentFilePercent: 100,
          currentFileBytesDone: 0,
          currentFileTotalBytes: 0,
          failedFiles: 0,
          skippedFiles: 0,
          bytesDone: 0,
          totalBytes: 0,
          recentFiles: [
            { name: entryName, status: 'done', percent: 100, sizeBytes: 0, bytesDone: 0 },
          ],
        });
        return { ok: true, savedPath: saveTarget };
      }

      // Folder download (streaming, retry, bounded concurrency, fault tolerance)
      this.emitProgressSafe({
        itemId: item.id,
        itemName: entryName,
        mode: 'download',
        doneFiles: 0,
        totalFiles: 0,
        percent: 0,
        phase: 'scanning',
        currentFile: 'Listing files on Admin...',
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: 0,
        totalBytes: 0,
      });

      const myDeviceId = await this.store.getDeviceId();
      const listRes = await fetch(
        `${baseUrl}/api/backup/files?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(relPath)}&deviceId=${encodeURIComponent(myDeviceId)}`,
        {
          headers: { 'x-device-id': myDeviceId },
          signal: AbortSignal.timeout(60000),
        }
      );
      if (!listRes.ok) {
        const errText = await listRes.text();
        throw new Error(errText || 'Could not list folder files on Admin.');
      }
      const listJson = (await listRes.json()) as {
        entryPaths?: string[];
        fileMeta?: { entryPath: string; sizeBytes: number; mtimeMs: number }[];
        emptyDirs?: string[];
        totalBytes?: number;
      };
      const metaList = Array.isArray(listJson.fileMeta)
        ? listJson.fileMeta
        : Array.isArray(listJson.entryPaths)
        ? listJson.entryPaths.map((ep) => ({ entryPath: ep, sizeBytes: 0, mtimeMs: 0 }))
        : [];

      const relSegs = relPath.split('/').filter(Boolean);
      const prefixLen = Math.max(0, relSegs.length - 1);
      const outFolderRoot = path.join(saveTarget, entryName);
      await fs.mkdir(outFolderRoot, { recursive: true });
      for (const emptyRel of listJson.emptyDirs ?? []) {
        const outSegs = normalizePosixSubPath(emptyRel).split('/').slice(prefixLen);
        const dirFull = resolveSafePath(saveTarget, outSegs.join('/'));
        if (dirFull) await fs.mkdir(dirFull, { recursive: true }).catch(() => {});
      }

      if (metaList.length === 0) {
        return { ok: true, savedPath: outFolderRoot };
      }

      const totalFiles = metaList.length;
      const totalBytes =
        typeof listJson.totalBytes === 'number'
          ? listJson.totalBytes
          : metaList.reduce((acc, m) => acc + (m.sizeBytes || 0), 0);
      let doneFiles = 0;
      let downloadedFiles = 0;
      let skippedFiles = 0;
      let bytesDone = 0;
      let lastEmitAt = 0;
      let recentFiles: BackupFileProgressItem[] = [];
      const failedFiles: BatchFailure[] = [];

      const emitProgress = (
        currentFile: string,
        currentFileBytesDone: number,
        currentFileTotalBytes: number,
        force = false
      ) => {
        const now = Date.now();
        if (!force && now - lastEmitAt < 80) return;
        lastEmitAt = now;
        const filePct =
          currentFileTotalBytes > 0
            ? Math.min(100, Math.round((currentFileBytesDone / currentFileTotalBytes) * 100))
            : 100;
        this.emitProgressSafe({
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles,
          totalFiles,
          percent: Math.min(100, Math.round((doneFiles / totalFiles) * 100)),
          phase: 'transferring',
          currentFile,
          currentFilePercent: filePct,
          currentFileBytesDone,
          currentFileTotalBytes,
          failedFiles: failedFiles.length,
          skippedFiles,
          bytesDone,
          totalBytes,
          recentFiles,
        });
      };

      // Strictly ONE file at a time
      for (const meta of metaList) {
        await yieldEventLoop();
        const size = meta.sizeBytes || 0;
        const outSegs = normalizePosixSubPath(meta.entryPath).split('/').slice(prefixLen);
        const outPath = resolveSafePath(saveTarget, outSegs.join('/'));
        if (!outPath) {
          failedFiles.push({ name: meta.entryPath, error: 'Invalid output path' });
          recentFiles = upsertRecentFile(recentFiles, {
            name: meta.entryPath,
            status: 'failed',
            percent: 0,
            sizeBytes: size,
            bytesDone: 0,
            error: 'Invalid output path',
          });
          doneFiles += 1;
          bytesDone += size;
          emitProgress(meta.entryPath, 0, size, true);
          continue;
        }

        recentFiles = upsertRecentFile(recentFiles, {
          name: meta.entryPath,
          status: 'active',
          percent: size === 0 ? 100 : 0,
          sizeBytes: size,
          bytesDone: 0,
        });
        emitProgress(meta.entryPath, 0, size, true);

        try {
          const outcome = await this.streamDownloadFileToPath(
            `${baseUrl}/api/backup/file?itemId=${encodeURIComponent(item.id)}&subPath=${encodeURIComponent(meta.entryPath)}`,
            outPath,
            meta.sizeBytes || undefined,
            meta.mtimeMs || undefined,
            (received, fileTotal) => {
              const effectiveTotal = fileTotal || size;
              const pct =
                effectiveTotal > 0
                  ? Math.min(100, Math.round((received / effectiveTotal) * 100))
                  : 100;
              recentFiles = upsertRecentFile(recentFiles, {
                name: meta.entryPath,
                status: 'active',
                percent: pct,
                sizeBytes: effectiveTotal,
                bytesDone: received,
              });
              emitProgress(meta.entryPath, received, effectiveTotal, false);
            }
          );
          if (outcome === 'skipped') {
            skippedFiles += 1;
            recentFiles = upsertRecentFile(recentFiles, {
              name: meta.entryPath,
              status: 'skipped',
              percent: 100,
              sizeBytes: size,
              bytesDone: size,
            });
          } else {
            downloadedFiles += 1;
            recentFiles = upsertRecentFile(recentFiles, {
              name: meta.entryPath,
              status: 'done',
              percent: 100,
              sizeBytes: size,
              bytesDone: size,
            });
          }
        } catch (err) {
          const msg = getErrorMessage(err);
          failedFiles.push({ name: meta.entryPath, error: msg });
          recentFiles = upsertRecentFile(recentFiles, {
            name: meta.entryPath,
            status: 'failed',
            percent: 0,
            sizeBytes: size,
            bytesDone: 0,
            error: msg,
          });
        }
        doneFiles += 1;
        bytesDone += size;
        emitProgress(meta.entryPath, size, size, true);
      }

      const summary = formatBatchErrorSummary(
        totalFiles,
        downloadedFiles + skippedFiles,
        failedFiles
      );
      return {
        ok: failedFiles.length === 0,
        savedPath: outFolderRoot,
        error: summary ?? undefined,
      };
    } catch (err) {
      return {
        ok: false,
        error: getErrorMessage(err),
      };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }

  async enqueueOperation(op: SyncOperation): Promise<void> {
    if (this.config.role !== 'employee') return;
    const queue = await this.store.loadSyncQueue();
    queue.push(op);
    await this.store.saveSyncQueue(queue);
    await this.emitStatus();
    if (op.type === 'replace_backup' || op.type === 'upsert_backup_item') {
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
      const myDeviceId = await this.store.getDeviceId();
      const [bpRes, filesRes, backupRes] = await Promise.all([
        fetch(`${baseUrl}/api/bson/blueprint`, { signal: AbortSignal.timeout(5000) }),
        fetch(`${baseUrl}/api/bson/files`, { signal: AbortSignal.timeout(5000) }),
        fetch(`${baseUrl}/api/bson/backup?deviceId=${encodeURIComponent(myDeviceId)}`, {
          headers: { 'x-device-id': myDeviceId },
          signal: AbortSignal.timeout(10000),
        }),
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
        const backupData = normalizeBackupData({
          destinationPath: typeof bkpDoc.destinationPath === 'string' ? bkpDoc.destinationPath : '',
          destinations: Array.isArray(bkpDoc.destinations) ? bkpDoc.destinations : undefined,
          items: Array.isArray(bkpDoc.items) ? bkpDoc.items : [],
        });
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
      const myDeviceId = await this.store.getDeviceId();
      const queue = await this.store.loadSyncQueue();

      if (queue.length === 0) {
        const pingRes = await fetch(
          `${baseUrl}/api/ping?deviceId=${encodeURIComponent(myDeviceId)}`,
          {
            headers: { 'x-device-id': myDeviceId },
            signal: AbortSignal.timeout(8000),
          }
        );
        if (!pingRes.ok) throw new Error('Admin server unreachable');
        let retryItemIds: string[] = [];
        try {
          const pingJson = (await pingRes.json()) as { retryItemIds?: string[] };
          if (Array.isArray(pingJson.retryItemIds)) {
            retryItemIds = pingJson.retryItemIds.filter((x): x is string => typeof x === 'string');
          }
        } catch {
          // ignore malformed ping reply
        }

        // Also pull latest backup.bson when idle so Employee sees Admin's green ticks automatically
        if (!this.uploading) {
          try {
            const bkpRes = await fetch(
              `${baseUrl}/api/bson/backup?deviceId=${encodeURIComponent(myDeviceId)}`,
              {
                headers: { 'x-device-id': myDeviceId },
                signal: AbortSignal.timeout(10000),
              }
            );
            if (bkpRes.ok) {
              const bkpBuf = Buffer.from(await bkpRes.arrayBuffer());
              const bkpDoc = BSON.deserialize(bkpBuf) as Partial<BackupData>;
              const backupData = normalizeBackupData({
                destinationPath: typeof bkpDoc.destinationPath === 'string' ? bkpDoc.destinationPath : '',
                destinations: Array.isArray(bkpDoc.destinations) ? bkpDoc.destinations : undefined,
                items: Array.isArray(bkpDoc.items) ? bkpDoc.items : [],
              });
              // Re-check queue & uploading flag so we never overwrite newly added local items
              const queueNow = await this.store.loadSyncQueue();
              if (!this.uploading && queueNow.length === 0) {
                await this.store.saveBackupData(backupData);
                this.onBackupUpdated(backupData);
              }
            }
          } catch {
            // ignore backup pull failure on transient timeout
          }
        }

        this.adminOnline = true;
        this.lastError = null;
        await this.emitStatus();
        await this.uploadPendingBackups(retryItemIds.length > 0 ? retryItemIds : undefined);
        return { ok: true, syncedCount: 0 };
      }

      const sentIds = new Set(queue.map((op) => op.id));
      const body = BSON.serialize({ ops: queue });
      const res = await fetch(`${baseUrl}/api/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'x-device-id': myDeviceId,
        },
        body: new Uint8Array(body),
        signal: AbortSignal.timeout(15000),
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

      // Only remove the ops we actually sent (never wipe ops enqueued mid-flight!)
      const currentQueue = await this.store.loadSyncQueue();
      const remainingQueue = currentQueue.filter((op) => !sentIds.has(op.id));
      await this.store.saveSyncQueue(remainingQueue);

      if (decoded.data) {
        await this.store.saveBlueprint(decoded.data.locations);
        await this.store.saveFiles(decoded.data.files);
        this.onDataUpdated(decoded.data);
      }
      if (decoded.backup && remainingQueue.length === 0) {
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
