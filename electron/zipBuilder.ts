import { createReadStream, createWriteStream } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { Writable } from 'node:stream';
import zlib from 'node:zlib';
import type { BackupFileProgressItem, BackupProgress } from '../src/types';

// Standard IEEE 802.3 CRC-32 lookup table (works on all Node.js versions)
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i += 1) {
  let c = i;
  for (let j = 0; j < 8; j += 1) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32Update(crc: number, buf: Buffer): number {
  let c = crc ^ 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function toDosDateTime(mtimeMs: number): { dosTime: number; dosDate: number } {
  const d = new Date(Number.isFinite(mtimeMs) && mtimeMs > 0 ? mtimeMs : Date.now());
  const year = Math.min(2107, Math.max(1980, d.getFullYear()));
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hours = d.getHours();
  const minutes = d.getMinutes();
  const seconds = Math.floor(d.getSeconds() / 2);
  const dosTime = (hours << 11) | (minutes << 5) | seconds;
  const dosDate = ((year - 1980) << 9) | (month << 5) | day;
  return { dosTime, dosDate };
}

const ALREADY_COMPRESSED_EXTS = new Set([
  '.zip',
  '.rar',
  '.7z',
  '.gz',
  '.bz2',
  '.xz',
  '.tar',
  '.jpg',
  '.jpeg',
  '.png',
  '.gif',
  '.webp',
  '.mp4',
  '.mkv',
  '.avi',
  '.mov',
  '.mp3',
  '.wav',
  '.flac',
  '.aac',
  '.pdf',
  '.docx',
  '.xlsx',
  '.pptx',
  '.epub',
  '.apk',
]);

function shouldStoreRaw(entryName: string, sizeBytes: number): boolean {
  if (sizeBytes < 64) return true;
  const ext = path.extname(entryName).toLowerCase();
  return ALREADY_COMPRESSED_EXTS.has(ext);
}

function sanitizeEntryName(raw: string): string {
  return raw
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .split('/')
    .filter((s) => s && s !== '.' && s !== '..')
    .join('/');
}

interface CentralDirRecord {
  nameBuf: Buffer;
  method: number;
  dosTime: number;
  dosDate: number;
  crc32: number;
  compSize: number;
  uncompSize: number;
  offset: number;
  externalAttr: number;
}

async function writeChunk(stream: Writable, chunk: Buffer): Promise<void> {
  if (stream.destroyed) {
    throw new Error('ZIP output stream closed');
  }
  await new Promise<void>((resolve, reject) => {
    const onError = (err: Error) => {
      stream.off('drain', onDrain);
      reject(err);
    };
    const onDrain = () => {
      stream.off('error', onError);
      resolve();
    };
    stream.once('error', onError);
    const ok = stream.write(chunk);
    if (ok) {
      stream.off('error', onError);
      resolve();
    } else {
      stream.once('drain', onDrain);
    }
  });
}

export class ZipStreamWriter {
  private readonly out: Writable;
  private offset = 0;
  private readonly records: CentralDirRecord[] = [];
  private readonly usedNames = new Set<string>();

  constructor(out: Writable) {
    this.out = out;
  }

  private uniqueName(rawName: string, isDir = false): string {
    let base = sanitizeEntryName(rawName);
    if (!base) base = isDir ? 'folder' : 'file';
    const suffix = isDir ? '/' : '';
    let candidate = `${base}${suffix}`;
    if (!this.usedNames.has(candidate)) {
      this.usedNames.add(candidate);
      return candidate;
    }
    const ext = isDir ? '' : path.posix.extname(base);
    const stem = isDir ? base : base.slice(0, base.length - ext.length);
    let n = 2;
    while (this.usedNames.has(`${stem} (${n})${ext}${suffix}`)) {
      n += 1;
    }
    candidate = `${stem} (${n})${ext}${suffix}`;
    this.usedNames.add(candidate);
    return candidate;
  }

  private async emit(buf: Buffer): Promise<void> {
    await writeChunk(this.out, buf);
    this.offset += buf.length;
  }

  async addEmptyDir(rawName: string, mtimeMs = Date.now()): Promise<void> {
    const name = this.uniqueName(rawName, true);
    const nameBuf = Buffer.from(name, 'utf8');
    const { dosTime, dosDate } = toDosDateTime(mtimeMs);
    const localOffset = this.offset;

    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4); // version needed
    header.writeUInt16LE(0x0800, 6); // UTF-8
    header.writeUInt16LE(0, 8); // STORE
    header.writeUInt16LE(dosTime, 10);
    header.writeUInt16LE(dosDate, 12);
    header.writeUInt32LE(0, 14); // crc32
    header.writeUInt32LE(0, 18); // comp size
    header.writeUInt32LE(0, 22); // uncomp size
    header.writeUInt16LE(nameBuf.length, 26);
    header.writeUInt16LE(0, 28); // extra len

    await this.emit(header);
    await this.emit(nameBuf);

    this.records.push({
      nameBuf,
      method: 0,
      dosTime,
      dosDate,
      crc32: 0,
      compSize: 0,
      uncompSize: 0,
      offset: localOffset,
      externalAttr: 0x10, // DOS directory attribute
    });
  }

  async addFile(
    rawName: string,
    fullPath: string,
    mtimeMs: number,
    sizeBytes: number,
    onBytes?: (bytesRead: number) => void
  ): Promise<void> {
    const name = this.uniqueName(rawName, false);
    const nameBuf = Buffer.from(name, 'utf8');
    const { dosTime, dosDate } = toDosDateTime(mtimeMs);
    const useStore = shouldStoreRaw(name, sizeBytes);
    const method = useStore ? 0 : 8;
    const localOffset = this.offset;

    // Local file header with data descriptor (bit 3) + UTF-8 (bit 11)
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt16LE(0x0808, 6); // data descriptor + UTF-8
    header.writeUInt16LE(method, 8);
    header.writeUInt16LE(dosTime, 10);
    header.writeUInt16LE(dosDate, 12);
    header.writeUInt32LE(0, 14); // crc32 in descriptor
    header.writeUInt32LE(0, 18); // compSize in descriptor
    header.writeUInt32LE(0, 22); // uncompSize in descriptor
    header.writeUInt16LE(nameBuf.length, 26);
    header.writeUInt16LE(0, 28);

    await this.emit(header);
    await this.emit(nameBuf);

    let crc = 0;
    let uncompSize = 0;
    let compSize = 0;

    if (useStore) {
      const rs = createReadStream(fullPath, { highWaterMark: 64 * 1024 });
      for await (const rawChunk of rs) {
        const chunk = Buffer.isBuffer(rawChunk) ? rawChunk : Buffer.from(rawChunk);
        crc = crc32Update(crc, chunk);
        uncompSize += chunk.length;
        compSize += chunk.length;
        await this.emit(chunk);
        if (onBytes) onBytes(uncompSize);
      }
    } else {
      const deflater = zlib.createDeflateRaw({ level: 6 });
      const rs = createReadStream(fullPath, { highWaterMark: 64 * 1024 });
      rs.on('data', (rawChunk) => {
        const chunk = Buffer.isBuffer(rawChunk) ? rawChunk : Buffer.from(rawChunk);
        crc = crc32Update(crc, chunk);
        uncompSize += chunk.length;
        if (onBytes) onBytes(uncompSize);
      });
      rs.on('error', (err) => {
        deflater.destroy(err);
      });
      rs.pipe(deflater);

      try {
        for await (const rawOut of deflater) {
          const outBuf = Buffer.isBuffer(rawOut) ? rawOut : Buffer.from(rawOut);
          compSize += outBuf.length;
          await this.emit(outBuf);
        }
      } catch (err) {
        rs.destroy();
        deflater.destroy();
        throw err;
      }
    }

    // Data descriptor
    const dd = Buffer.alloc(16);
    dd.writeUInt32LE(0x08074b50, 0);
    dd.writeUInt32LE(crc >>> 0, 4);
    dd.writeUInt32LE(compSize >>> 0, 8);
    dd.writeUInt32LE(uncompSize >>> 0, 12);
    await this.emit(dd);

    this.records.push({
      nameBuf,
      method,
      dosTime,
      dosDate,
      crc32: crc >>> 0,
      compSize: compSize >>> 0,
      uncompSize: uncompSize >>> 0,
      offset: localOffset,
      externalAttr: 0x20, // archive bit for regular file
    });
  }

  async finalize(): Promise<void> {
    const cdStart = this.offset;
    for (const rec of this.records) {
      const cd = Buffer.alloc(46);
      cd.writeUInt32LE(0x02014b50, 0);
      cd.writeUInt16LE(20, 4); // version made by
      cd.writeUInt16LE(20, 6); // version needed
      cd.writeUInt16LE(0x0808, 8); // flags
      cd.writeUInt16LE(rec.method, 10);
      cd.writeUInt16LE(rec.dosTime, 12);
      cd.writeUInt16LE(rec.dosDate, 14);
      cd.writeUInt32LE(rec.crc32, 16);
      cd.writeUInt32LE(rec.compSize, 20);
      cd.writeUInt32LE(rec.uncompSize, 24);
      cd.writeUInt16LE(rec.nameBuf.length, 28);
      cd.writeUInt16LE(0, 30); // extra len
      cd.writeUInt16LE(0, 32); // comment len
      cd.writeUInt16LE(0, 34); // disk start
      cd.writeUInt16LE(0, 36); // internal attr
      cd.writeUInt32LE(rec.externalAttr, 38);
      cd.writeUInt32LE(rec.offset >>> 0, 42);
      await this.emit(cd);
      await this.emit(rec.nameBuf);
    }

    const cdSize = this.offset - cdStart;
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(0, 4);
    eocd.writeUInt16LE(0, 6);
    eocd.writeUInt16LE(Math.min(0xffff, this.records.length), 8);
    eocd.writeUInt16LE(Math.min(0xffff, this.records.length), 10);
    eocd.writeUInt32LE(cdSize >>> 0, 12);
    eocd.writeUInt32LE(cdStart >>> 0, 16);
    eocd.writeUInt16LE(0, 20);
    await this.emit(eocd);
  }
}

export interface ZipInputFile {
  entryName: string;
  fullPath: string;
  sizeBytes: number;
  mtimeMs: number;
}

function upsertRecentZipFile(
  recent: BackupFileProgressItem[],
  entry: BackupFileProgressItem,
  maxItems = 14
): BackupFileProgressItem[] {
  const without = recent.filter((r) => r.name !== entry.name);
  const next = [entry, ...without];
  if (next.length <= maxItems) return next;
  const active = next.filter((r) => r.status === 'active');
  const rest = next
    .filter((r) => r.status !== 'active')
    .slice(0, Math.max(0, maxItems - active.length));
  return [...active, ...rest];
}

export async function createBackupZipFile(options: {
  files: ZipInputFile[];
  emptyDirs?: string[];
  outputPath: string;
  itemId: string;
  itemName: string;
  onProgress?: (progress: BackupProgress) => void;
}): Promise<{ ok: boolean; fileCount: number; failedCount: number; errorSummary: string | null }> {
  const { files, emptyDirs = [], outputPath, itemId, itemName, onProgress } = options;
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  const tmpPath = `${outputPath}.${process.pid}.${Date.now()}.part`;
  const ws = createWriteStream(tmpPath);
  const writer = new ZipStreamWriter(ws);

  const totalFiles = files.length;
  const totalBytes = files.reduce((sum, f) => sum + f.sizeBytes, 0);
  let doneFiles = 0;
  let addedFiles = 0;
  let bytesDone = 0;
  let lastEmitAt = 0;
  let recentFiles: BackupFileProgressItem[] = [];
  const failed: { name: string; error: string }[] = [];

  const emitProgress = (
    currentFile: string,
    fileBytesDone: number,
    fileTotalBytes: number,
    force = false
  ) => {
    if (!onProgress) return;
    const now = Date.now();
    if (!force && now - lastEmitAt < 80) return;
    lastEmitAt = now;
    const filePct =
      fileTotalBytes > 0
        ? Math.min(100, Math.round((fileBytesDone / fileTotalBytes) * 100))
        : 100;
    const pct = totalFiles > 0 ? Math.min(100, Math.round((doneFiles / totalFiles) * 100)) : 100;
    onProgress({
      itemId,
      itemName,
      mode: 'download',
      doneFiles,
      totalFiles,
      percent: pct,
      phase: 'transferring',
      currentFile,
      currentFilePercent: filePct,
      currentFileBytesDone: fileBytesDone,
      currentFileTotalBytes: fileTotalBytes,
      failedFiles: failed.length,
      skippedFiles: 0,
      bytesDone,
      totalBytes,
      recentFiles,
    });
  };

  try {
    for (const dir of emptyDirs) {
      await writer.addEmptyDir(dir);
    }

    for (const file of files) {
      await new Promise<void>((resolve) => setImmediate(resolve));

      recentFiles = upsertRecentZipFile(recentFiles, {
        name: file.entryName,
        status: 'active',
        percent: file.sizeBytes === 0 ? 100 : 0,
        sizeBytes: file.sizeBytes,
        bytesDone: 0,
      });
      emitProgress(file.entryName, 0, file.sizeBytes, doneFiles === 0);

      try {
        await writer.addFile(
          file.entryName,
          file.fullPath,
          file.mtimeMs,
          file.sizeBytes,
          (readBytes) => {
            const fpct =
              file.sizeBytes > 0
                ? Math.min(100, Math.round((readBytes / file.sizeBytes) * 100))
                : 100;
            recentFiles = upsertRecentZipFile(recentFiles, {
              name: file.entryName,
              status: 'active',
              percent: fpct,
              sizeBytes: file.sizeBytes,
              bytesDone: readBytes,
            });
            emitProgress(file.entryName, readBytes, file.sizeBytes, false);
          }
        );
        addedFiles += 1;
        recentFiles = upsertRecentZipFile(recentFiles, {
          name: file.entryName,
          status: 'done',
          percent: 100,
          sizeBytes: file.sizeBytes,
          bytesDone: file.sizeBytes,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed reading file';
        failed.push({ name: file.entryName, error: msg });
        recentFiles = upsertRecentZipFile(recentFiles, {
          name: file.entryName,
          status: 'failed',
          percent: 0,
          sizeBytes: file.sizeBytes,
          bytesDone: 0,
          error: msg,
        });
      }

      doneFiles += 1;
      bytesDone += file.sizeBytes;
      emitProgress(file.entryName, file.sizeBytes, file.sizeBytes, doneFiles === totalFiles);
    }

    await writer.finalize();
    await new Promise<void>((resolve, reject) => {
      ws.once('finish', resolve);
      ws.once('error', reject);
      ws.end();
    });

    await fs.rename(tmpPath, outputPath);

    const errorSummary =
      failed.length > 0
        ? `${addedFiles}/${totalFiles} packed, ${failed.length} failed (first: ${failed[0].name} — ${failed[0].error})`
        : null;

    return {
      ok: failed.length === 0,
      fileCount: addedFiles,
      failedCount: failed.length,
      errorSummary,
    };
  } catch (err) {
    ws.destroy();
    await fs.unlink(tmpPath).catch(() => {});
    throw err;
  }
}
