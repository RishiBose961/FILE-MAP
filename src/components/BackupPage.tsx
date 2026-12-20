import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Folder,
  FolderOpen,
  HardDriveUpload,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { BackupData, BackupProgress, SyncRole } from '../types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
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

export function BackupPage({ role, onNotify }: BackupPageProps) {
  const isEmployee = role === 'employee';
  const [backup, setBackup] = useState<BackupData>({
    destinationPath: '',
    items: [],
  });
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | 'all' | null>(null);
  const [progress, setProgress] = useState<BackupProgress | null>(null);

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

  const handleSelectDest = async () => {
    const next = await window.fileMapApi.selectBackupDestination();
    setBackup(next);
    if (next.destinationPath) {
      onNotify(`Backup location set to ${next.destinationPath}`);
    }
  };

  const handleAddFiles = async () => {
    const next = await window.fileMapApi.addBackupFiles();
    setBackup(next);
  };

  const handleAddFolders = async () => {
    const next = await window.fileMapApi.addBackupFolders();
    setBackup(next);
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
            Choose a backup folder, add any files or folders from this PC, and back them
            up in one click. Saved in <code>backup.bson</code>.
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
              <div className="mt-1 truncate text-sm font-semibold text-foreground" title={backup.destinationPath}>
                {backup.destinationPath}
              </div>
            ) : (
              <div className="mt-1 text-sm font-medium text-amber-700">
                No backup location selected yet — click &ldquo;Select Location&rdquo; to choose a folder or drive.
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

      {/* Live Upload / Download / Backup Progress Bar */}
      {progress && (
        <Card className="mb-4 border-primary/40 bg-accent/40 p-4">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold">
            <span className="text-foreground">
              {progress.mode === 'upload'
                ? 'Uploading to Admin:'
                : progress.mode === 'download'
                ? 'Downloading:'
                : 'Backing up:'}{' '}
              <span className="text-primary">{progress.itemName}</span>
            </span>
            <span className="text-muted-foreground">
              {progress.doneFiles} / {progress.totalFiles} files ({progress.percent}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-primary transition-all duration-200"
              style={{ width: `${Math.min(100, Math.max(0, progress.percent))}%` }}
            />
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
                return (
                  <TableRow
                    key={item.id}
                    className={cn(item.backedUp && 'bg-emerald-50/25')}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2.5">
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
                        <span className="font-semibold text-foreground">{item.name}</span>
                      </div>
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
                        <span
                          className="inline-flex items-center gap-1 text-xs font-medium text-destructive"
                          title={item.lastError}
                        >
                          <AlertCircle size={13} />
                          Failed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock size={13} />
                          Not backed up yet
                        </span>
                      )}
                    </TableCell>

                    <TableCell className="text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          type="button"
                          size="xs"
                          variant="outline"
                          disabled={isBusy || (!item.backedUp && isEmployee)}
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
    </section>
  );
}
