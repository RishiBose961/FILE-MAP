import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Folder,
  FolderOpen,
  HardDriveUpload,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import type {
  BackupData,
  BackupFolderEntry,
  BackupItem,
  BackupProgress,
  SyncRole,
} from '../types';
import { formatBytes } from '@/utils/fileMapHelpers';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface BackupPageProps {
  role: SyncRole;
  onNotify: (msg: string) => void;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function CircleProgress({
  percent,
  size = 44,
  strokeWidth = 4,
  tone = 'primary',
  indeterminate = false,
  showLabel = true,
  children,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
  tone?: 'primary' | 'success' | 'warning' | 'danger' | 'muted';
  indeterminate?: boolean;
  showLabel?: boolean;
  children?: React.ReactNode;
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(percent)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = indeterminate
    ? circumference * 0.72
    : circumference - (clamped / 100) * circumference;

  const strokeClass =
    tone === 'success'
      ? 'stroke-emerald-600'
      : tone === 'warning'
      ? 'stroke-amber-500'
      : tone === 'danger'
      ? 'stroke-destructive'
      : tone === 'muted'
      ? 'stroke-slate-400'
      : 'stroke-primary';

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={cn('-rotate-90', indeterminate && 'animate-spin')}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-slate-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className={cn('transition-[stroke-dashoffset] duration-150 ease-out', strokeClass)}
        />
      </svg>
      <span
        className={cn(
          'pointer-events-none absolute inset-0 flex items-center justify-center font-bold leading-none text-foreground',
          size >= 52 ? 'text-[11px]' : size >= 34 ? 'text-[9px]' : 'text-[8px]'
        )}
      >
        {children ?? (showLabel && !indeterminate ? `${clamped}%` : null)}
      </span>
    </div>
  );
}

export function BackupPage({ role, onNotify }: BackupPageProps) {
  const isEmployee = role === 'employee';
  const [backup, setBackup] = useState<BackupData>({
    destinationPath: '',
    items: [],
  });
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | 'all' | null>(null);
  const [progress, setProgress] = useState<BackupProgress | null>(null);

  // Folder browser state
  const [browsingItemId, setBrowsingItemId] = useState<string | null>(null);
  const [subPath, setSubPath] = useState('');
  const [entries, setEntries] = useState<BackupFolderEntry[]>([]);
  const [browseSource, setBrowseSource] = useState<'backup' | 'source' | null>(null);
  const [browseLoading, setBrowseLoading] = useState(false);
  const [browseError, setBrowseError] = useState<string | null>(null);
  const [browseSearch, setBrowseSearch] = useState('');
  const [downloadingEntryPath, setDownloadingEntryPath] = useState<string | null>(null);
  const browseReqRef = useRef(0);

  useEffect(() => {
    let mounted = true;
    window.fileMapApi
      .loadBackupData()
      .then((res) => {
        if (mounted) setBackup(res);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    const unsub = window.fileMapApi.onBackupUpdated((updated) => {
      if (mounted) setBackup(updated);
    });
    const unsubProgress = window.fileMapApi.onBackupProgress((p) => {
      if (mounted) setProgress(p);
    });
    return () => {
      mounted = false;
      unsub();
      unsubProgress();
    };
  }, []);

  const browsingItem: BackupItem | null = useMemo(() => {
    if (!browsingItemId) return null;
    return backup.items.find((i) => i.id === browsingItemId && i.kind === 'folder') ?? null;
  }, [backup.items, browsingItemId]);

  useEffect(() => {
    if (browsingItemId && !browsingItem) {
      setBrowsingItemId(null);
      setSubPath('');
      setEntries([]);
      setBrowseError(null);
      setBrowseSearch('');
    }
  }, [browsingItemId, browsingItem]);

  const loadFolderContents = useCallback(async (itemId: string, targetSubPath: string) => {
    const reqId = ++browseReqRef.current;
    setBrowseLoading(true);
    setBrowseError(null);
    try {
      const res = await window.fileMapApi.browseBackupFolder(itemId, targetSubPath);
      if (browseReqRef.current !== reqId) return;
      if (res.ok) {
        setSubPath(res.subPath ?? targetSubPath);
        setEntries(res.entries ?? []);
        setBrowseSource(res.source ?? null);
      } else {
        setEntries([]);
        setBrowseError(res.error ?? 'Could not open folder.');
      }
    } catch (err) {
      if (browseReqRef.current !== reqId) return;
      setEntries([]);
      setBrowseError(err instanceof Error ? err.message : 'Could not open folder.');
    } finally {
      if (browseReqRef.current === reqId) {
        setBrowseLoading(false);
      }
    }
  }, []);

  const handleOpenFolder = useCallback(
    (item: BackupItem, targetSubPath = '') => {
      if (item.kind !== 'folder') return;
      const hasRemoteCopy = item.backedUp || Boolean(item.backupTargetPath) || Boolean(item.lastBackedUpAt);
      if (isEmployee && !hasRemoteCopy) {
        onNotify('This folder has not finished uploading to Admin yet');
        return;
      }
      setBrowsingItemId(item.id);
      setBrowseSearch('');
      setSubPath(targetSubPath);
      void loadFolderContents(item.id, targetSubPath);
    },
    [isEmployee, loadFolderContents, onNotify]
  );

  const handleCloseBrowser = () => {
    browseReqRef.current += 1;
    setBrowsingItemId(null);
    setSubPath('');
    setEntries([]);
    setBrowseSource(null);
    setBrowseError(null);
    setBrowseSearch('');
  };

  const handleGoUp = () => {
    if (!browsingItem) return;
    if (!subPath) {
      handleCloseBrowser();
      return;
    }
    const parts = subPath.split('/').filter(Boolean);
    parts.pop();
    setBrowseSearch('');
    void loadFolderContents(browsingItem.id, parts.join('/'));
  };

  const handleNavigateBreadcrumb = (index: number) => {
    if (!browsingItem) return;
    const parts = subPath.split('/').filter(Boolean);
    const nextSubPath = index < 0 ? '' : parts.slice(0, index + 1).join('/');
    setBrowseSearch('');
    void loadFolderContents(browsingItem.id, nextSubPath);
  };

  const handleDownloadEntry = async (entry: BackupFolderEntry) => {
    if (!browsingItem) return;
    setDownloadingEntryPath(entry.relativePath);
    try {
      const res = await window.fileMapApi.downloadBackupEntry(
        browsingItem.id,
        entry.relativePath,
        entry.kind
      );
      if (res.canceled) return;
      if (res.ok) {
        onNotify(`Downloaded "${entry.name}" to ${res.savedPath}`);
      } else {
        onNotify(res.error ?? `Failed to download "${entry.name}"`);
      }
    } finally {
      setDownloadingEntryPath(null);
    }
  };

  const handleDownloadCurrentFolder = async () => {
    if (!browsingItem) return;
    if (!subPath) {
      await handleDownloadItem(browsingItem.id, browsingItem.name);
      return;
    }
    const currentName = subPath.split('/').filter(Boolean).pop() ?? browsingItem.name;
    setDownloadingEntryPath('__current__');
    try {
      const res = await window.fileMapApi.downloadBackupEntry(
        browsingItem.id,
        subPath,
        'folder'
      );
      if (res.canceled) return;
      if (res.ok) {
        onNotify(`Downloaded "${currentName}" to ${res.savedPath}`);
      } else {
        onNotify(res.error ?? `Failed to download "${currentName}"`);
      }
    } finally {
      setDownloadingEntryPath(null);
    }
  };

  const handleSelectDest = async () => {
    const next = await window.fileMapApi.selectBackupDestination();
    setBackup(next);
    if (next.destinationPath) {
      onNotify(`Backup location set to ${next.destinationPath}`);
    }
  };

  const handleAddFiles = async () => {
    setBusyId('all');
    try {
      const next = await window.fileMapApi.addBackupFiles();
      setBackup(next);
    } finally {
      setBusyId(null);
    }
  };

  const handleAddFolders = async () => {
    setBusyId('all');
    try {
      const next = await window.fileMapApi.addBackupFolders();
      setBackup(next);
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (id: string) => {
    const next = await window.fileMapApi.removeBackupItem(id);
    setBackup(next);
    onNotify('Removed from backup list');
  };

  const handleRunItem = async (id: string, name: string) => {
    if (!isEmployee && !backup.destinationPath) {
      onNotify('Please select a backup location first');
      return;
    }
    setBusyId(id);
    try {
      const res = await window.fileMapApi.runBackupItem(id);
      setBackup(res.data);
      if (res.ok) {
        onNotify(isEmployee ? `Synced "${name}" to Admin` : `Backed up "${name}"`);
      } else {
        onNotify(res.error ?? `Failed to sync "${name}"`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRunAll = async () => {
    if (!backup.destinationPath) {
      onNotify('Please select a backup location first');
      return;
    }
    if (backup.items.length === 0) return;
    setBusyId('all');
    try {
      const res = await window.fileMapApi.runBackupAll();
      setBackup(res.data);
      if (res.failCount === 0) {
        onNotify(`Backed up all ${res.successCount} items`);
      } else {
        onNotify(`Backed up ${res.successCount}, failed ${res.failCount}`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadItem = async (id: string, name: string) => {
    setBusyId(id);
    try {
      const res = await window.fileMapApi.downloadBackupItem(id);
      if (res.canceled) return;
      if (res.ok) {
        onNotify(`Downloaded "${name}" to ${res.savedPath}`);
      } else {
        onNotify(res.error ?? `Failed to download "${name}"`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const subPathParts = useMemo(
    () => subPath.split('/').filter(Boolean),
    [subPath]
  );

  const filteredEntries = useMemo(() => {
    const q = browseSearch.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((e) => e.name.toLowerCase().includes(q));
  }, [entries, browseSearch]);

  const entryStats = useMemo(() => {
    let folders = 0;
    let files = 0;
    let totalBytes = 0;
    for (const e of entries) {
      if (e.kind === 'folder') folders += 1;
      else {
        files += 1;
        totalBytes += e.sizeBytes;
      }
    }
    return { folders, files, totalBytes };
  }, [entries]);

  const backedUpCount = backup.items.filter((i) => i.backedUp).length;
  const pendingCount = backup.items.length - backedUpCount;

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-10 text-sm text-muted-foreground">
        Loading backup list...
      </div>
    );
  }

  return (
    <section className="flex-1 overflow-y-auto p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">File & Folder Backup</h2>
          <p className="text-xs text-muted-foreground">
            Choose a backup folder, add any files or folders from this PC, and open any
            backed-up folder to download specific files. Saved in <code>backup.bson</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={handleAddFiles}>
            <Plus size={14} />
            Add Files
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={handleAddFolders}>
            <Plus size={14} />
            Add Folders
          </Button>
          {!isEmployee ? (
            <Button
              type="button"
              size="sm"
              disabled={busyId !== null || backup.items.length === 0 || !backup.destinationPath}
              onClick={handleRunAll}
            >
              <HardDriveUpload size={14} />
              {busyId === 'all' ? 'Backing Up...' : 'Backup All'}
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              disabled={busyId !== null || backup.items.length === 0}
              onClick={async () => {
                setBusyId('all');
                try {
                  const res = await window.fileMapApi.syncNow();
                  onNotify(
                    res.ok ? 'Synced & uploaded pending backups to Admin' : res.error ?? 'Admin is offline'
                  );
                } finally {
                  setBusyId(null);
                }
              }}
            >
              <HardDriveUpload size={14} />
              {busyId === 'all' ? 'Uploading...' : 'Upload to Admin'}
            </Button>
          )}
        </div>
      </div>

      {/* Live Sequential Upload / Download / Backup Progress with Per-File Circles */}
      {progress && (
        <Card className="sticky top-0 z-20 mb-4 border-primary/40 bg-white/95 p-4 shadow-md backdrop-blur-xs">
          <div className="flex flex-wrap items-center gap-4">
            {/* Overall Folder Circular Progress */}
            <CircleProgress
              percent={progress.percent}
              size={58}
              strokeWidth={5}
              indeterminate={progress.phase === 'scanning' || progress.phase === 'checking'}
              tone={
                (progress.failedFiles ?? 0) > 0
                  ? 'warning'
                  : progress.phase === 'finalizing' || progress.percent >= 100
                  ? 'success'
                  : 'primary'
              }
            />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-foreground">
                  <span className="shrink-0">
                    {progress.phase === 'scanning'
                      ? 'Scanning Folder:'
                      : progress.phase === 'checking'
                      ? 'Checking Existing Files:'
                      : progress.phase === 'finalizing'
                      ? 'Finishing:'
                      : progress.mode === 'upload'
                      ? 'Uploading (1 file at a time):'
                      : progress.mode === 'download'
                      ? 'Downloading (1 file at a time):'
                      : 'Backing up (1 file at a time):'}
                  </span>
                  <span className="truncate text-primary">{progress.itemName}</span>
                </div>

                <span className="shrink-0 text-xs font-semibold text-muted-foreground">
                  {progress.phase === 'scanning'
                    ? progress.totalFiles > 0
                      ? `${progress.totalFiles.toLocaleString()} files found...`
                      : 'Preparing...'
                    : `${progress.doneFiles.toLocaleString()} / ${progress.totalFiles.toLocaleString()} files`}
                </span>
              </div>

              {/* Active File Row with its Own Live Progress Circle */}
              <div className="mt-2 flex items-center gap-2.5 rounded-lg border border-border bg-slate-50/90 px-3 py-1.5">
                <CircleProgress
                  percent={
                    progress.phase === 'scanning' || progress.phase === 'checking'
                      ? 0
                      : progress.currentFilePercent ?? progress.percent
                  }
                  size={30}
                  strokeWidth={3}
                  indeterminate={progress.phase === 'scanning' || progress.phase === 'checking'}
                  tone={progress.phase === 'finalizing' ? 'success' : 'primary'}
                />
                <div className="min-w-0 flex-1">
                  <div
                    className="truncate text-xs font-medium text-foreground"
                    title={progress.currentFile ?? ''}
                  >
                    {progress.currentFile || 'Preparing...'}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                    {(progress.currentFileTotalBytes ?? 0) > 0 && (
                      <span>
                        {formatBytes(progress.currentFileBytesDone ?? 0)} /{' '}
                        {formatBytes(progress.currentFileTotalBytes ?? 0)}
                      </span>
                    )}
                    {(progress.totalBytes ?? 0) > 0 && (
                      <span>
                        Total: {formatBytes(progress.bytesDone ?? 0)} /{' '}
                        {formatBytes(progress.totalBytes ?? 0)}
                      </span>
                    )}
                    {(progress.skippedFiles ?? 0) > 0 && (
                      <span className="text-slate-600">
                        {progress.skippedFiles?.toLocaleString()} unchanged
                      </span>
                    )}
                    {(progress.failedFiles ?? 0) > 0 && (
                      <span className="font-semibold text-destructive">
                        {progress.failedFiles?.toLocaleString()} failed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Individual File Progress Circles (capped recent list so UI never freezes) */}
          {progress.recentFiles && progress.recentFiles.length > 0 && (
            <div className="mt-3 border-t border-border pt-2.5">
              <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Each File Progress (recent {progress.recentFiles.length})
              </div>
              <div className="grid max-h-48 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                {progress.recentFiles.map((file) => {
                  const isActive = file.status === 'active';
                  const isDone = file.status === 'done';
                  const isSkipped = file.status === 'skipped';
                  const isFailed = file.status === 'failed';
                  return (
                    <div
                      key={file.name}
                      className={cn(
                        'flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs',
                        isActive
                          ? 'border-primary/40 bg-primary/5'
                          : isFailed
                          ? 'border-destructive/30 bg-red-50/60'
                          : isDone
                          ? 'border-emerald-200/70 bg-emerald-50/35'
                          : 'border-slate-200 bg-slate-50/70'
                      )}
                      title={file.error ? `${file.name} — ${file.error}` : file.name}
                    >
                      <CircleProgress
                        percent={file.percent}
                        size={28}
                        strokeWidth={3}
                        tone={
                          isFailed
                            ? 'danger'
                            : isDone
                            ? 'success'
                            : isSkipped
                            ? 'muted'
                            : 'primary'
                        }
                        showLabel={isActive}
                      >
                        {isDone ? (
                          <CheckCircle2 size={14} className="text-emerald-600" />
                        ) : isSkipped ? (
                          <CheckCircle2 size={14} className="text-slate-400" />
                        ) : isFailed ? (
                          <AlertCircle size={14} className="text-destructive" />
                        ) : undefined}
                      </CircleProgress>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium text-foreground">
                          {file.name.split('/').pop() ?? file.name}
                        </div>
                        <div className="truncate text-[10px] text-muted-foreground">
                          {isFailed
                            ? file.error || 'Failed'
                            : isSkipped
                            ? 'Already backed up'
                            : isDone
                            ? `Done • ${formatBytes(file.sizeBytes)}`
                            : file.sizeBytes > 0
                            ? `${formatBytes(file.bytesDone)} / ${formatBytes(file.sizeBytes)}`
                            : 'Sending...'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </Card>
      )}

      {/* Inside Folder Browser View */}
      {browsingItem ? (
        <Card className="overflow-hidden border-slate-300">
          {/* Browser Header & Breadcrumbs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-slate-50/80 px-4 py-3">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={handleGoUp}
                title={subPath ? 'Go up one folder' : 'Back to backup list'}
              >
                <ArrowLeft size={13} />
                Back
              </Button>

              <nav
                aria-label="Folder breadcrumb"
                className="flex min-w-0 flex-wrap items-center gap-1 text-xs"
              >
                <button
                  type="button"
                  onClick={handleCloseBrowser}
                  className="cursor-pointer rounded px-1.5 py-0.5 font-medium text-muted-foreground transition-colors hover:bg-slate-200/70 hover:text-foreground"
                >
                  Backups
                </button>
                <ChevronRight size={13} className="shrink-0 text-slate-400" />
                <button
                  type="button"
                  onClick={() => handleNavigateBreadcrumb(-1)}
                  className={cn(
                    'cursor-pointer truncate rounded px-1.5 py-0.5 transition-colors hover:bg-slate-200/70',
                    subPathParts.length === 0
                      ? 'font-bold text-foreground'
                      : 'font-medium text-muted-foreground hover:text-foreground'
                  )}
                >
                  {browsingItem.name}
                </button>
                {subPathParts.map((part, idx) => {
                  const isLast = idx === subPathParts.length - 1;
                  return (
                    <span key={`${part}-${idx}`} className="inline-flex min-w-0 items-center gap-1">
                      <ChevronRight size={13} className="shrink-0 text-slate-400" />
                      <button
                        type="button"
                        onClick={() => handleNavigateBreadcrumb(idx)}
                        className={cn(
                          'cursor-pointer truncate rounded px-1.5 py-0.5 transition-colors hover:bg-slate-200/70',
                          isLast
                            ? 'font-bold text-foreground'
                            : 'font-medium text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {part}
                      </button>
                    </span>
                  );
                })}
              </nav>

              {isEmployee ? (
                <Badge variant="secondary" className="ml-1 text-[10px]">
                  From Admin
                </Badge>
              ) : browseSource === 'backup' ? (
                <Badge variant="success" className="ml-1 text-[10px]">
                  Backup Copy
                </Badge>
              ) : browseSource === 'source' ? (
                <Badge variant="warning" className="ml-1 text-[10px]">
                  Source Folder
                </Badge>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="xs"
                variant="outline"
                disabled={browseLoading}
                onClick={() => void loadFolderContents(browsingItem.id, subPath)}
                title="Refresh folder contents"
              >
                <RefreshCw size={12} className={cn(browseLoading && 'animate-spin')} />
                Refresh
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                disabled={downloadingEntryPath !== null || busyId !== null}
                onClick={handleDownloadCurrentFolder}
                title={subPath ? 'Download this subfolder' : 'Download the whole folder'}
              >
                <Download size={12} />
                Download Folder
              </Button>
            </div>
          </div>

          {/* Filter & Stats Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-white px-4 py-2.5">
            <div className="relative w-full max-w-xs">
              <Search
                size={14}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                value={browseSearch}
                onChange={(e) => setBrowseSearch(e.target.value)}
                placeholder="Filter files and folders..."
                className="h-8 pl-8 text-xs"
              />
            </div>

            <div className="text-xs text-muted-foreground">
              {entryStats.folders} {entryStats.folders === 1 ? 'folder' : 'folders'},{' '}
              {entryStats.files} {entryStats.files === 1 ? 'file' : 'files'}
              {entryStats.totalBytes > 0 ? ` • ${formatBytes(entryStats.totalBytes)}` : ''}
            </div>
          </div>

          {/* Folder Contents */}
          {browseLoading ? (
            <div className="flex items-center justify-center gap-2 p-10 text-sm text-muted-foreground">
              <RefreshCw size={15} className="animate-spin" />
              Loading folder contents...
            </div>
          ) : browseError ? (
            <div className="flex flex-col items-center gap-2 p-10 text-center">
              <AlertCircle size={22} className="text-destructive" />
              <div className="text-sm font-semibold text-foreground">
                Unable to open folder
              </div>
              <p className="max-w-md text-xs text-muted-foreground">{browseError}</p>
              <div className="mt-2 flex items-center gap-2">
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  onClick={() => void loadFolderContents(browsingItem.id, subPath)}
                >
                  <RefreshCw size={12} />
                  Retry
                </Button>
                <Button type="button" size="xs" variant="ghost" onClick={handleGoUp}>
                  Go Back
                </Button>
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex flex-col items-center gap-2 p-10 text-center text-muted-foreground">
              <FolderOpen size={24} className="text-slate-300" />
              <div className="text-sm font-medium text-foreground">This folder is empty</div>
              <p className="text-xs">No files or subfolders were found inside.</p>
            </div>
          ) : filteredEntries.length === 0 ? (
            <div className="flex flex-col items-center gap-2 p-10 text-center text-muted-foreground">
              <Search size={20} className="text-slate-300" />
              <div className="text-sm font-medium text-foreground">No matching items</div>
              <p className="text-xs">
                Nothing matched &ldquo;{browseSearch}&rdquo; in this folder.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Modified</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => {
                  const isFolder = entry.kind === 'folder';
                  const isDownloading = downloadingEntryPath === entry.relativePath;
                  return (
                    <TableRow key={entry.relativePath}>
                      <TableCell>
                        {isFolder ? (
                          <button
                            type="button"
                            onClick={() => {
                              setBrowseSearch('');
                              void loadFolderContents(browsingItem.id, entry.relativePath);
                            }}
                            className="group flex cursor-pointer items-center gap-2.5 text-left"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50">
                              <Folder size={17} className="text-amber-600" />
                            </div>
                            <span className="font-semibold text-foreground group-hover:text-primary group-hover:underline">
                              {entry.name}
                            </span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                              <FileText size={17} className="text-primary" />
                            </div>
                            <span className="font-medium text-foreground">{entry.name}</span>
                          </div>
                        )}
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        <Badge variant="secondary" className="capitalize">
                          {entry.kind}
                        </Badge>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {isFolder ? '—' : formatBytes(entry.sizeBytes)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDateTime(entry.modifiedAt)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {isFolder && (
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              onClick={() => {
                                setBrowseSearch('');
                                void loadFolderContents(browsingItem.id, entry.relativePath);
                              }}
                              title="Open subfolder"
                            >
                              <FolderOpen size={12} />
                              Open
                            </Button>
                          )}
                          <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            disabled={downloadingEntryPath !== null || busyId !== null}
                            onClick={() => void handleDownloadEntry(entry)}
                            title={
                              isFolder
                                ? 'Download this subfolder'
                                : 'Download this specific file'
                            }
                          >
                            <Download size={12} />
                            {isDownloading ? 'Saving...' : 'Download'}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </Card>
      ) : (
        <>
          {/* Backup Destination Card (Admin / Local only) */}
          {isEmployee ? (
            <Card className="mb-5 border-sky-200 bg-sky-50/70 p-4">
              <div className="text-xs font-bold text-sky-900">
                Employee Mode — Backup Location Managed by Admin
              </div>
              <p className="mt-1 text-xs text-sky-800">
                You don&apos;t need to set a backup path here. Just add your files or folders
                and they will sync to the Admin PC automatically when online. Only Admin
                chooses the backup folder and runs the backup.
              </p>
            </Card>
          ) : (
            <Card className="mb-5 flex flex-wrap items-center justify-between gap-4 border-slate-300 bg-slate-50/70 p-4">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Backup Location
                </div>
                {backup.destinationPath ? (
                  <div
                    className="mt-1 truncate text-sm font-semibold text-foreground"
                    title={backup.destinationPath}
                  >
                    {backup.destinationPath}
                  </div>
                ) : (
                  <div className="mt-1 text-sm font-medium text-amber-700">
                    No backup location selected yet — click &ldquo;Select Location&rdquo; to
                    choose a folder or drive.
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {backup.destinationPath && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => window.fileMapApi.openBackupDestination()}
                  >
                    <FolderOpen size={14} />
                    Open Folder
                  </Button>
                )}
                <Button type="button" size="sm" variant="outline" onClick={handleSelectDest}>
                  <Folder size={14} />
                  {backup.destinationPath ? 'Change Location' : 'Select Location'}
                </Button>
              </div>
            </Card>
          )}

          {/* Summary Pills */}
          {backup.items.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge variant="success" className="gap-1.5 px-3 py-1">
                <CheckCircle2 size={13} />
                {backedUpCount} Backed Up
              </Badge>
              {pendingCount > 0 && (
                <Badge variant="warning" className="gap-1.5 px-3 py-1">
                  <Clock size={13} />
                  {pendingCount} Pending
                </Badge>
              )}
            </div>
          )}

          {/* Backup Items Table */}
          {backup.items.length === 0 ? (
            <Card className="mx-auto mt-6 flex max-w-lg flex-col items-center gap-3 border-dashed border-slate-300 p-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <HardDriveUpload size={24} />
              </div>
              <h3 className="text-base font-bold">No Files or Folders Added Yet</h3>
              <p className="text-xs text-muted-foreground">
                Click <strong>Add Files</strong> or <strong>Add Folders</strong> to select what
                you want to back up. Backed-up items will show a green tick icon.
              </p>
              <div className="mt-1 flex gap-2">
                <Button size="sm" variant="outline" onClick={handleAddFiles}>
                  <Plus size={14} />
                  Add Files
                </Button>
                <Button size="sm" onClick={handleAddFolders}>
                  <Plus size={14} />
                  Add Folders
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="overflow-hidden border-slate-300">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File / Folder</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Source Path</TableHead>
                    <TableHead>Status & Last Backup</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {backup.items.map((item) => {
                    const isFolder = item.kind === 'folder';
                    const isBusy = busyId === item.id || busyId === 'all';
                    const isActiveProgress = progress?.itemId === item.id;
                    const hasRemoteCopy =
                      item.backedUp || Boolean(item.backupTargetPath) || Boolean(item.lastBackedUpAt);
                    const canBrowse = isFolder && (!isEmployee || hasRemoteCopy);
                    return (
                      <TableRow
                        key={item.id}
                        className={cn(
                          item.backedUp && 'bg-emerald-50/25',
                          isActiveProgress && 'bg-primary/5'
                        )}
                      >
                        <TableCell>
                          {canBrowse ? (
                            <button
                              type="button"
                              onClick={() => handleOpenFolder(item)}
                              title="Open folder to browse and download specific files"
                              className="group flex cursor-pointer items-center gap-2.5 text-left"
                            >
                              {isActiveProgress && progress ? (
                                <CircleProgress
                                  percent={progress.percent}
                                  size={32}
                                  strokeWidth={3}
                                  indeterminate={
                                    progress.phase === 'scanning' ||
                                    progress.phase === 'checking'
                                  }
                                  tone={(progress.failedFiles ?? 0) > 0 ? 'warning' : 'primary'}
                                />
                              ) : (
                                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50">
                                  <Folder size={17} className="text-amber-600" />
                                  {item.backedUp && (
                                    <span
                                      title="Backed up"
                                      className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-xs"
                                    >
                                      <CheckCircle2 size={13} className="text-emerald-600" />
                                    </span>
                                  )}
                                </div>
                              )}
                              <span className="font-semibold text-foreground group-hover:text-primary group-hover:underline">
                                {item.name}
                              </span>
                            </button>
                          ) : (
                            <div className="flex items-center gap-2.5">
                              {isActiveProgress && progress ? (
                                <CircleProgress
                                  percent={progress.percent}
                                  size={32}
                                  strokeWidth={3}
                                  indeterminate={
                                    progress.phase === 'scanning' ||
                                    progress.phase === 'checking'
                                  }
                                  tone={(progress.failedFiles ?? 0) > 0 ? 'warning' : 'primary'}
                                />
                              ) : (
                                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                  {isFolder ? (
                                    <Folder size={17} className="text-amber-600" />
                                  ) : (
                                    <FileText size={17} className="text-primary" />
                                  )}
                                  {item.backedUp && (
                                    <span
                                      title="Backed up"
                                      className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-xs"
                                    >
                                      <CheckCircle2 size={13} className="text-emerald-600" />
                                    </span>
                                  )}
                                </div>
                              )}
                              <span className="font-semibold text-foreground">{item.name}</span>
                            </div>
                          )}
                        </TableCell>

                        <TableCell className="whitespace-nowrap">
                          <Badge variant="secondary" className="capitalize">
                            {item.kind}
                          </Badge>
                        </TableCell>

                        <TableCell className="max-w-xs">
                          <div
                            className="truncate text-xs text-muted-foreground"
                            title={item.sourcePath}
                          >
                            {item.sourcePath}
                          </div>
                        </TableCell>

                        <TableCell className="whitespace-nowrap">
                          {item.backedUp ? (
                            <div className="flex flex-col gap-0.5">
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                                <CheckCircle2 size={13} />
                                Backed Up
                              </span>
                              <span className="text-[11px] text-muted-foreground">
                                {formatDateTime(item.lastBackedUpAt)}
                              </span>
                            </div>
                          ) : item.lastError ? (
                            <div className="flex max-w-[230px] flex-col gap-0.5" title={item.lastError}>
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive">
                                <AlertCircle size={13} />
                                Failed
                              </span>
                              <span className="truncate text-[11px] text-muted-foreground">
                                {item.lastError}
                              </span>
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock size={13} />
                              Not backed up yet
                            </span>
                          )}
                        </TableCell>

                        <TableCell className="whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {isFolder && (
                              <Button
                                type="button"
                                size="xs"
                                variant="outline"
                                disabled={!canBrowse}
                                onClick={() => handleOpenFolder(item)}
                                title="Open folder to download specific files"
                              >
                                <FolderOpen size={12} />
                                Open
                              </Button>
                            )}
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              disabled={isBusy || (!hasRemoteCopy && isEmployee)}
                              onClick={() => handleDownloadItem(item.id, item.name)}
                              title="Download this backup file or folder"
                            >
                              <Download size={12} />
                              Download
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              disabled={isBusy || (!isEmployee && !backup.destinationPath)}
                              onClick={() => handleRunItem(item.id, item.name)}
                              title={isEmployee ? 'Sync changes to Admin now' : 'Backup this item'}
                            >
                              <RefreshCw size={12} className={cn(isBusy && 'animate-spin')} />
                              {isEmployee
                                ? 'Sync'
                                : item.backedUp
                                ? 'Re-backup'
                                : 'Backup'}
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              variant="ghost"
                              onClick={() => handleRemove(item.id)}
                              title="Remove from list"
                              className="text-slate-400 hover:bg-red-50 hover:text-destructive"
                            >
                              <Trash2 size={12} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Card>
          )}
        </>
      )}
    </section>
  );
}
