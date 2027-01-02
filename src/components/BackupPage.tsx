import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  Edit2,
  FileArchive,
  FileDown,
  FileText,
  Folder,
  FolderOpen,
  HardDriveUpload,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Star,
  Trash2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type {
  BackupData,
  BackupDestination,
  BackupFolderEntry,
  BackupItem,
  BackupProgress,
  ConnectedClient,
  SyncRole,
} from '../types';
import {
  findDestinationForLocalIps,
  getNormalizedDestinations,
} from '@/utils/backupDestHelper';
import { formatBytes } from '@/utils/fileMapHelpers';
import { BackupPdfModal } from './BackupPdfModal';
import { PaginationBar } from './PaginationBar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
    destinations: [],
    items: [],
  });
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | 'all' | null>(null);
  const [progress, setProgress] = useState<BackupProgress | null>(null);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  // Multiple backup locations state
  const [myDeviceId, setMyDeviceId] = useState<string>('');
  const [localIps, setLocalIps] = useState<string[]>([]);
  const [connectedClients, setConnectedClients] = useState<ConnectedClient[]>([]);
  const [adminOnline, setAdminOnline] = useState<boolean>(true);
  const [selectedDestFilter, setSelectedDestFilter] = useState<string>('all');
  const [itemsPage, setItemsPage] = useState<number>(1);
  const [itemsPageSize, setItemsPageSize] = useState<number>(10);
  const [browsePage, setBrowsePage] = useState<number>(1);
  const [browsePageSize, setBrowsePageSize] = useState<number>(25);
  const [newItemDestId, setNewItemDestId] = useState<string>('');
  const [destModal, setDestModal] = useState<{
    open: boolean;
    editing?: BackupDestination | null;
  }>({ open: false });
  const [destName, setDestName] = useState('');
  const [destAssignedTo, setDestAssignedTo] = useState('');
  const [destAssignedIp, setDestAssignedIp] = useState('');
  const [destIsDefault, setDestIsDefault] = useState(false);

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
    window.fileMapApi
      .getSyncStatus()
      .then((s) => {
        if (!mounted) return;
        setLocalIps(s.localIps ?? []);
        setConnectedClients(s.connectedClients ?? []);
        setAdminOnline(Boolean(s.adminOnline));
      })
      .catch(() => {});
    const unsubStatus = window.fileMapApi.onSyncStatusChanged((s) => {
      if (!mounted) return;
      setLocalIps(s.localIps ?? []);
      setConnectedClients(s.connectedClients ?? []);
      setAdminOnline(Boolean(s.adminOnline));
    });
    window.fileMapApi
      .getDeviceId()
      .then((id) => {
        if (mounted) setMyDeviceId(id);
      })
      .catch(() => {});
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
      unsubStatus();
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

  const destinations = useMemo(() => getNormalizedDestinations(backup), [backup]);
  const defaultDest = useMemo(
    () => destinations.find((d) => d.isDefault) ?? destinations[0] ?? null,
    [destinations]
  );
  const ipMatchedDest = useMemo(
    () => (isEmployee ? findDestinationForLocalIps(backup, localIps) : null),
    [backup, isEmployee, localIps]
  );
  const hasAnyDestination = destinations.length > 0 || Boolean(backup.destinationPath);

  useEffect(() => {
    if (destinations.length === 0) {
      setNewItemDestId('');
      if (selectedDestFilter !== 'all') setSelectedDestFilter('all');
      return;
    }
    if (selectedDestFilter !== 'all' && !destinations.some((d) => d.id === selectedDestFilter)) {
      setSelectedDestFilter('all');
    }
    if (!newItemDestId || !destinations.some((d) => d.id === newItemDestId)) {
      setNewItemDestId(ipMatchedDest?.id ?? defaultDest?.id ?? destinations[0].id);
    }
  }, [destinations, defaultDest, ipMatchedDest, newItemDestId, selectedDestFilter]);

  const effectiveTargetDestId =
    selectedDestFilter !== 'all'
      ? selectedDestFilter
      : newItemDestId || ipMatchedDest?.id || defaultDest?.id || null;

  const openAddDestModal = () => {
    setDestName('');
    setDestAssignedTo('');
    setDestAssignedIp('');
    setDestIsDefault(destinations.length === 0);
    setDestModal({ open: true, editing: null });
  };

  const openEditDestModal = (dest: BackupDestination) => {
    setDestName(dest.name);
    setDestAssignedTo(dest.assignedTo ?? '');
    setDestAssignedIp(dest.assignedIp ?? '');
    setDestIsDefault(Boolean(dest.isDefault));
    setDestModal({ open: true, editing: dest });
  };

  const handleSaveDestModal = async () => {
    if (!destName.trim()) {
      onNotify('Please enter a name for this backup location');
      return;
    }
    if (destModal.editing) {
      const next = await window.fileMapApi.updateBackupDestination({
        ...destModal.editing,
        name: destName.trim(),
        assignedTo: destAssignedTo.trim() || undefined,
        assignedIp: destAssignedIp.trim() || undefined,
        isDefault: destIsDefault,
      });
      setBackup(next);
      setDestModal({ open: false });
      onNotify(`Updated location "${destName.trim()}"`);
      return;
    }
    const res = await window.fileMapApi.addBackupDestination({
      name: destName.trim(),
      assignedTo: destAssignedTo.trim() || undefined,
      assignedIp: destAssignedIp.trim() || undefined,
      isDefault: destIsDefault,
    });
    if (res.canceled) return;
    setBackup(res.data);
    if (res.added) {
      setNewItemDestId(res.added.id);
      onNotify(`Added backup location "${res.added.name}"`);
    }
    setDestModal({ open: false });
  };

  const handleChangeDestPath = async (dest: BackupDestination) => {
    const next = await window.fileMapApi.changeBackupDestinationPath(dest.id);
    setBackup(next);
    onNotify(`Updated folder path for "${dest.name}"`);
  };

  const handleSetDefaultDest = async (dest: BackupDestination) => {
    const next = await window.fileMapApi.setDefaultBackupDestination(dest.id);
    setBackup(next);
    onNotify(`"${dest.name}" is now the default backup location`);
  };

  const handleRemoveDest = async (dest: BackupDestination) => {
    const next = await window.fileMapApi.removeBackupDestination(dest.id);
    setBackup(next);
    onNotify(`Removed location "${dest.name}"`);
  };

  const handleAssignItemDest = async (itemId: string, destinationId: string) => {
    const next = await window.fileMapApi.assignBackupItemDestination(
      itemId,
      destinationId || null
    );
    setBackup(next);
    const chosen = destinations.find((d) => d.id === destinationId);
    onNotify(
      chosen ? `Assigned to "${chosen.name}"` : 'Reset to default backup location'
    );
  };

  const handleAddFiles = async () => {
    setBusyId('all');
    try {
      const next = await window.fileMapApi.addBackupFiles(effectiveTargetDestId);
      setBackup(next);
    } finally {
      setBusyId(null);
    }
  };

  const handleAddFolders = async () => {
    setBusyId('all');
    try {
      const next = await window.fileMapApi.addBackupFolders(effectiveTargetDestId);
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
    if (!isEmployee && !hasAnyDestination) {
      onNotify('Please add a backup location first');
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

  const handleRestartItem = async (item: BackupItem) => {
    if (!isEmployee && !hasAnyDestination) {
      onNotify('Please add a backup location first');
      return;
    }
    setBusyId(item.id);
    try {
      const res = await window.fileMapApi.restartBackupItem(item.id);
      setBackup(res.data);
      if (res.remoteQueued) {
        onNotify(`Restart signal sent for "${item.name}" — waiting for Employee PC`);
      } else if (res.ok) {
        onNotify(`Backup completed for "${item.name}"`);
      } else {
        onNotify(res.error ?? `Failed to restart "${item.name}"`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRestartAllPending = async () => {
    if (!isEmployee && !hasAnyDestination) {
      onNotify('Please add a backup location first');
      return;
    }
    setBusyId('all');
    try {
      const res = await window.fileMapApi.restartAllPendingBackups();
      setBackup(res.data);
      const parts: string[] = [];
      if (res.startedCount > 0) parts.push(`${res.startedCount} started`);
      if (res.remoteQueuedCount > 0)
        parts.push(`${res.remoteQueuedCount} restart signal(s) sent to Employee PCs`);
      onNotify(
        parts.length > 0 ? `Pending backups: ${parts.join(', ')}` : 'No pending backups to restart'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleRunAll = async () => {
    if (!hasAnyDestination) {
      onNotify('Please add a backup location first');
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

  const handleDownloadAllZip = async () => {
    setBusyId('all');
    try {
      const res = await window.fileMapApi.downloadBackupZip({
        mode: 'all',
        destinationId: selectedDestFilter !== 'all' ? selectedDestFilter : undefined,
      });
      if (res.canceled) return;
      if (res.ok) {
        onNotify(
          `Saved ZIP (${res.fileCount ?? 0} files) to ${res.savedPath}`
        );
      } else {
        onNotify(res.error ?? 'Failed to create ZIP archive');
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadItemZip = async (item: BackupItem) => {
    setBusyId(item.id);
    try {
      const res = await window.fileMapApi.downloadBackupZip({
        mode: 'item',
        itemId: item.id,
      });
      if (res.canceled) return;
      if (res.ok) {
        onNotify(
          `Saved "${item.name}.zip" (${res.fileCount ?? 0} files) to ${res.savedPath}`
        );
      } else {
        onNotify(res.error ?? `Failed to zip "${item.name}"`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadFolderZip = async (entrySubPath?: string, labelName?: string) => {
    if (!browsingItem) return;
    setDownloadingEntryPath(entrySubPath ? `zip:${entrySubPath}` : '__zip_current__');
    try {
      const res = entrySubPath
        ? await window.fileMapApi.downloadBackupZip({
            mode: 'entry',
            itemId: browsingItem.id,
            subPath: entrySubPath,
          })
        : await window.fileMapApi.downloadBackupZip({
            mode: 'item',
            itemId: browsingItem.id,
          });
      if (res.canceled) return;
      if (res.ok) {
        onNotify(
          `Saved "${labelName ?? browsingItem.name}.zip" (${res.fileCount ?? 0} files) to ${res.savedPath}`
        );
      } else {
        onNotify(res.error ?? 'Failed to create ZIP archive');
      }
    } finally {
      setDownloadingEntryPath(null);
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

  const visibleBackupItems = useMemo(() => {
    if (!isEmployee) return backup.items;
    if (!myDeviceId) return backup.items;
    return backup.items.filter((item) => {
      if (item.ownerDeviceId) return item.ownerDeviceId === myDeviceId;
      // Legacy item with no ownerDeviceId: only visible if its location is IP-assigned to this employee
      if (ipMatchedDest) {
        return (item.destinationId || defaultDest?.id || '') === ipMatchedDest.id;
      }
      return false;
    });
  }, [backup.items, isEmployee, myDeviceId, ipMatchedDest, defaultDest]);

  const filteredBackupItems = useMemo(() => {
    if (selectedDestFilter === 'all') return visibleBackupItems;
    return visibleBackupItems.filter((item) => {
      const effId = item.destinationId || defaultDest?.id || '';
      return effId === selectedDestFilter;
    });
  }, [visibleBackupItems, selectedDestFilter, defaultDest]);

  const pagedBackupItems = useMemo(() => {
    const totalPages = Math.max(1, Math.ceil(filteredBackupItems.length / itemsPageSize));
    const safePage = Math.min(Math.max(1, itemsPage), totalPages);
    const start = (safePage - 1) * itemsPageSize;
    return filteredBackupItems.slice(start, start + itemsPageSize);
  }, [filteredBackupItems, itemsPage, itemsPageSize]);

  useEffect(() => {
    setItemsPage(1);
  }, [selectedDestFilter]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredBackupItems.length / itemsPageSize));
    if (itemsPage > totalPages) setItemsPage(totalPages);
  }, [filteredBackupItems.length, itemsPage, itemsPageSize]);

  const pagedEntries = useMemo(() => {
    const totalPages = Math.max(1, Math.ceil(filteredEntries.length / browsePageSize));
    const safePage = Math.min(Math.max(1, browsePage), totalPages);
    const start = (safePage - 1) * browsePageSize;
    return filteredEntries.slice(start, start + browsePageSize);
  }, [filteredEntries, browsePage, browsePageSize]);

  useEffect(() => {
    setBrowsePage(1);
  }, [browsingItemId, subPath, browseSearch]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredEntries.length / browsePageSize));
    if (browsePage > totalPages) setBrowsePage(totalPages);
  }, [filteredEntries.length, browsePage, browsePageSize]);

  const itemCountByDest = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of visibleBackupItems) {
      const effId = item.destinationId || defaultDest?.id || '';
      if (!effId) continue;
      counts.set(effId, (counts.get(effId) ?? 0) + 1);
    }
    return counts;
  }, [visibleBackupItems, defaultDest]);

  const backedUpCount = visibleBackupItems.filter((i) => i.backedUp).length;
  const pendingCount = visibleBackupItems.length - backedUpCount;

  const pendingOrFailedItems = useMemo(
    () =>
      visibleBackupItems.filter(
        (i) => !i.backedUp || Boolean(i.lastError) || Boolean(i.retryRequestedAt)
      ),
    [visibleBackupItems]
  );

  const getItemDeviceIp = useCallback(
    (item: BackupItem): string => {
      if (item.ownerIp) return item.ownerIp;
      const dest = destinations.find((d) => d.id === item.destinationId);
      if (dest?.assignedIp) return dest.assignedIp;
      if (localIps[0] && (!item.ownerDeviceId || item.ownerDeviceId === myDeviceId)) {
        return localIps[0];
      }
      return 'Unknown IP';
    },
    [destinations, localIps, myDeviceId]
  );

  const isDeviceOnline = useCallback(
    (ip: string, item: BackupItem): boolean => {
      if (isEmployee) return adminOnline;
      if (!item.ownerDeviceId || item.ownerDeviceId === myDeviceId) return true;
      const client = connectedClients.find((c) => c.ip === ip);
      if (!client) return false;
      const ageMs = Date.now() - new Date(client.lastSeenAt).getTime();
      return ageMs < 30000;
    },
    [isEmployee, adminOnline, myDeviceId, connectedClients]
  );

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
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={busyId !== null || filteredBackupItems.length === 0}
            onClick={() => void handleDownloadAllZip()}
            title={
              selectedDestFilter !== 'all'
                ? 'Download all backups in this location as one ZIP file'
                : 'Convert & download all backups as one ZIP file'
            }
          >
            <FileArchive size={14} className="text-amber-600" />
            {selectedDestFilter !== 'all' ? 'Download Location ZIP' : 'Download All ZIP'}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={visibleBackupItems.length === 0}
            onClick={() => setPdfModalOpen(true)}
            title="Export month-wise or recently updated backup files as PDF"
          >
            <FileDown size={14} className="text-primary" />
            Export PDF
          </Button>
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
              disabled={busyId !== null || visibleBackupItems.length === 0 || !hasAnyDestination}
              onClick={handleRunAll}
            >
              <HardDriveUpload size={14} />
              {busyId === 'all' ? 'Backing Up...' : 'Backup All'}
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              disabled={busyId !== null || visibleBackupItems.length === 0}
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
              <Button
                type="button"
                size="xs"
                variant="outline"
                disabled={downloadingEntryPath !== null || busyId !== null}
                onClick={() =>
                  void handleDownloadFolderZip(
                    subPath || undefined,
                    subPathParts[subPathParts.length - 1] ?? browsingItem.name
                  )
                }
                title={subPath ? 'Download this subfolder as ZIP' : 'Download whole folder as ZIP'}
              >
                <FileArchive size={12} className="text-amber-600" />
                Download ZIP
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
                {pagedEntries.map((entry) => {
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
                          {isFolder && (
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              disabled={downloadingEntryPath !== null || busyId !== null}
                              onClick={() =>
                                void handleDownloadFolderZip(entry.relativePath, entry.name)
                              }
                              title="Download this subfolder as a ZIP file"
                            >
                              <FileArchive size={12} className="text-amber-600" />
                              ZIP
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
          {!browseLoading && !browseError && filteredEntries.length > 0 && (
            <div className="border-t border-border bg-white px-4 pb-3">
              <PaginationBar
                totalItems={filteredEntries.length}
                page={browsePage}
                pageSize={browsePageSize}
                onPageChange={setBrowsePage}
                onPageSizeChange={setBrowsePageSize}
              />
            </div>
          )}
        </Card>
      ) : (
        <>
          {/* Backup Destinations Card (Multiple Locations for Admin / Local, Selector for Employee) */}
          {isEmployee ? (
            <Card className="mb-5 border-sky-200 bg-sky-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-900">
                    <span>Employee Mode — Backup Location Managed by Admin</span>
                    {ipMatchedDest && (
                      <Badge variant="success" className="text-[10px]">
                        Assigned to your PC
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-sky-800">
                    Choose which Admin backup location to store newly added files or
                    folders in. Actual disk paths are managed safely by Admin.
                  </p>
                </div>

                {destinations.length > 0 && (
                  <div className="flex shrink-0 flex-col gap-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-900/70">
                      Save New Backups To
                    </span>
                    <select
                      value={effectiveTargetDestId ?? ''}
                      onChange={(e) => setNewItemDestId(e.target.value)}
                      className="h-9 min-w-50 rounded-lg border border-sky-300 bg-white px-2.5 text-xs font-semibold text-foreground outline-none focus:ring-2 focus:ring-sky-400/40"
                    >
                      {destinations.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                          {d.assignedTo ? ` (${d.assignedTo})` : ''}
                          {d.isDefault ? ' • Default' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            <Card className="mb-5 border-slate-300 bg-slate-50/70 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Backup Locations ({destinations.length})
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Create separate folders for each employee or department. Assign an
                    Employee IP to auto-route their backups automatically.
                  </p>
                </div>
                <Button type="button" size="sm" onClick={openAddDestModal}>
                  <Plus size={14} />
                  Add Backup Location
                </Button>
              </div>

              {destinations.length === 0 ? (
                <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50/60 px-4 py-3 text-xs font-medium text-amber-800">
                  No backup location added yet — click <strong>Add Backup Location</strong>{' '}
                  to choose a folder or drive.
                </div>
              ) : (
                <div className="space-y-2">
                  {destinations.map((dest) => {
                    const count = itemCountByDest.get(dest.id) ?? 0;
                    return (
                      <div
                        key={dest.id}
                        className={cn(
                          'flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white px-3.5 py-2.5',
                          dest.isDefault ? 'border-primary/40 ring-1 ring-primary/10' : 'border-slate-200'
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Folder size={15} className="shrink-0 text-amber-600" />
                            <span className="text-sm font-bold text-foreground">
                              {dest.name}
                            </span>
                            {dest.isDefault && (
                              <Badge variant="success" className="text-[10px]">
                                Default
                              </Badge>
                            )}
                            {dest.assignedTo && (
                              <Badge variant="secondary" className="text-[10px]">
                                {dest.assignedTo}
                              </Badge>
                            )}
                            {dest.assignedIp && (
                              <Badge variant="secondary" className="font-mono text-[10px]">
                                IP: {dest.assignedIp}
                              </Badge>
                            )}
                            <span className="text-[11px] text-muted-foreground">
                              • {count} {count === 1 ? 'item' : 'items'}
                            </span>
                          </div>
                          <div
                            className="mt-0.5 truncate text-xs text-muted-foreground"
                            title={dest.path}
                          >
                            {dest.path}
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                          <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            onClick={() => window.fileMapApi.openBackupDestination(dest.id)}
                            title="Open folder"
                          >
                            <FolderOpen size={12} />
                            Open
                          </Button>
                          <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            onClick={() => handleChangeDestPath(dest)}
                            title="Change folder path"
                          >
                            <Folder size={12} />
                            Folder
                          </Button>
                          <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            onClick={() => openEditDestModal(dest)}
                            title="Edit name or assigned employee"
                          >
                            <Edit2 size={12} />
                            Edit
                          </Button>
                          {!dest.isDefault && (
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              onClick={() => handleSetDefaultDest(dest)}
                              title="Make default backup location"
                            >
                              <Star size={12} />
                              Default
                            </Button>
                          )}
                          <Button
                            type="button"
                            size="xs"
                            variant="ghost"
                            onClick={() => handleRemoveDest(dest)}
                            title="Remove this backup location"
                            className="text-slate-400 hover:bg-red-50 hover:text-destructive"
                          >
                            <Trash2 size={12} />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          )}

          {/* Summary & Location Filter Pills */}
          {visibleBackupItems.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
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

              {destinations.length > 1 && (
                <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/80 p-1">
                  <button
                    type="button"
                    onClick={() => setSelectedDestFilter('all')}
                    className={cn(
                      'cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                      selectedDestFilter === 'all'
                        ? 'bg-card font-semibold text-foreground shadow-xs'
                        : 'text-slate-600 hover:text-foreground'
                    )}
                  >
                    All Locations ({visibleBackupItems.length})
                  </button>
                  {destinations.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDestFilter(d.id)}
                      className={cn(
                        'cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                        selectedDestFilter === d.id
                          ? 'bg-card font-semibold text-foreground shadow-xs'
                          : 'text-slate-600 hover:text-foreground'
                      )}
                    >
                      {d.name} ({itemCountByDest.get(d.id) ?? 0})
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Pending / Paused / Failed Backups Info Panel with Device IP & Restart Button */}
          {pendingOrFailedItems.length > 0 && (
            <Card className="mb-5 border-amber-300 bg-amber-50/60 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                    <AlertCircle size={17} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-900">
                      Pending / Paused Backups ({pendingOrFailedItems.length})
                    </div>
                    <p className="text-[11px] text-amber-800/90">
                      Items below are waiting, paused, or failed due to a network or file
                      issue. Check the device IP and click <strong>Restart Backup</strong>{' '}
                      to resume immediately.
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={busyId !== null || (!isEmployee && !hasAnyDestination)}
                  onClick={() => void handleRestartAllPending()}
                >
                  <RotateCcw size={13} />
                  Restart All Pending
                </Button>
              </div>

              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {pendingOrFailedItems.map((item) => {
                  const ip = getItemDeviceIp(item);
                  const online = isDeviceOnline(ip, item);
                  const dest =
                    destinations.find((d) => d.id === item.destinationId) ?? defaultDest;
                  const isBusy = busyId === item.id || busyId === 'all';
                  const hasIssue = Boolean(item.lastError);
                  return (
                    <div
                      key={`pending-${item.id}`}
                      className={cn(
                        'flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white px-3.5 py-2.5',
                        hasIssue && !item.retryRequestedAt
                          ? 'border-destructive/30'
                          : 'border-amber-200'
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.kind === 'folder' ? (
                            <Folder size={15} className="shrink-0 text-amber-600" />
                          ) : (
                            <FileText size={15} className="shrink-0 text-primary" />
                          )}
                          <span className="truncate text-sm font-bold text-foreground">
                            {item.name}
                          </span>
                          <Badge
                            variant={online ? 'success' : 'secondary'}
                            className="gap-1 font-mono text-[10px]"
                            title={
                              online
                                ? 'Device is online / connected'
                                : 'Device is offline or unreachable'
                            }
                          >
                            {online ? <Wifi size={10} /> : <WifiOff size={10} />}
                            IP: {ip}
                            {isEmployee ? (online ? ' (Admin Online)' : ' (Admin Offline)') : online ? ' • Online' : ' • Offline'}
                          </Badge>
                          {dest && (
                            <Badge variant="secondary" className="text-[10px]">
                              {dest.name}
                            </Badge>
                          )}
                        </div>
                        <div
                          className={cn(
                            'mt-1 text-xs',
                            item.retryRequestedAt
                              ? 'font-medium text-sky-700'
                              : hasIssue
                              ? 'font-medium text-destructive'
                              : 'text-muted-foreground'
                          )}
                        >
                          {item.lastError || 'Waiting for backup to start (on hold / pending).'}
                        </div>
                        {(item.lastAttemptAt || item.retryRequestedAt) && (
                          <div className="mt-0.5 text-[10.5px] text-muted-foreground">
                            Last attempt: {formatDateTime(item.lastAttemptAt ?? item.retryRequestedAt ?? null)}
                          </div>
                        )}
                      </div>

                      <Button
                        type="button"
                        size="xs"
                        variant={hasIssue && !item.retryRequestedAt ? 'default' : 'outline'}
                        disabled={isBusy || (!isEmployee && !hasAnyDestination)}
                        onClick={() => void handleRestartItem(item)}
                        title="Restart / resume this paused backup immediately"
                      >
                        <RotateCcw size={12} className={cn(isBusy && 'animate-spin')} />
                        {item.retryRequestedAt && !isEmployee
                          ? 'Re-send Restart'
                          : 'Restart Backup'}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {/* Backup Items Table */}
          {visibleBackupItems.length === 0 ? (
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
                    <TableHead>Save Location</TableHead>
                    <TableHead>Source Path</TableHead>
                    <TableHead>Status & Last Backup</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pagedBackupItems.map((item) => {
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

                        <TableCell className="whitespace-nowrap">
                          {destinations.length > 0 ? (
                            <select
                              value={item.destinationId || defaultDest?.id || ''}
                              onChange={(e) =>
                                void handleAssignItemDest(item.id, e.target.value)
                              }
                              className="h-7 max-w-41.25 rounded-md border border-input bg-card px-2 text-xs font-medium text-foreground outline-none focus:ring-2 focus:ring-ring/40"
                              title="Choose which backup location this item saves into"
                            >
                              {destinations.map((d) => (
                                <option key={d.id} value={d.id}>
                                  {d.name}
                                  {d.assignedTo ? ` (${d.assignedTo})` : ''}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </TableCell>

                        <TableCell className="max-w-xs">
                          <div
                            className="truncate text-xs text-muted-foreground"
                            title={item.sourcePath}
                          >
                            {item.sourcePath}
                          </div>
                          <div className="mt-0.5 font-mono text-[10.5px] text-slate-500">
                            IP: {getItemDeviceIp(item)}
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
                            <div className="flex max-w-57.5 flex-col gap-0.5" title={item.lastError}>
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
                              disabled={isBusy || (!hasRemoteCopy && isEmployee)}
                              onClick={() => void handleDownloadItemZip(item)}
                              title="Convert & download this backup item as a ZIP file"
                            >
                              <FileArchive size={12} className="text-amber-600" />
                              ZIP
                            </Button>
                            <Button
                              type="button"
                              size="xs"
                              variant="outline"
                              disabled={isBusy || (!isEmployee && !hasAnyDestination)}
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
          {visibleBackupItems.length > 0 && filteredBackupItems.length > 0 && (
            <PaginationBar
              totalItems={filteredBackupItems.length}
              page={itemsPage}
              pageSize={itemsPageSize}
              onPageChange={setItemsPage}
              onPageSizeChange={setItemsPageSize}
            />
          )}
        </>
      )}

      {pdfModalOpen && (
        <BackupPdfModal
          backup={{ ...backup, items: visibleBackupItems }}
          isEmployee={isEmployee}
          onNotify={onNotify}
          onClose={() => setPdfModalOpen(false)}
        />
      )}

      {destModal.open && (
        <Dialog open onOpenChange={(open) => !open && setDestModal({ open: false })}>
          <DialogContent className="max-w-md" onClose={() => setDestModal({ open: false })}>
            <DialogHeader>
              <DialogTitle>
                {destModal.editing ? 'Edit Backup Location' : 'Add Backup Location'}
              </DialogTitle>
              <DialogDescription>
                Give this backup folder a clear name and optionally assign it to an
                employee or their PC IP address so their backups auto-store here.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Location Name *
                </label>
                <Input
                  value={destName}
                  onChange={(e) => setDestName(e.target.value)}
                  placeholder="e.g. Accounts Backup, Rahul PC, HR Drive"
                  autoFocus
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Employee / Department Label (optional)
                </label>
                <Input
                  value={destAssignedTo}
                  onChange={(e) => setDestAssignedTo(e.target.value)}
                  placeholder="e.g. Rahul, Priya, Accounts Team"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">
                  Employee PC IP Address (optional — auto-routes uploads)
                </label>
                <Input
                  value={destAssignedIp}
                  onChange={(e) => setDestAssignedIp(e.target.value)}
                  placeholder="e.g. 192.168.1.25"
                  className="font-mono"
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-slate-50 px-3 py-2 text-xs">
                <span className="font-medium text-foreground">
                  Set as default backup location
                </span>
                <Switch checked={destIsDefault} onCheckedChange={setDestIsDefault} />
              </div>

              <div className="flex justify-end gap-2 border-t border-border pt-3">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setDestModal({ open: false })}
                >
                  Cancel
                </Button>
                <Button type="button" size="sm" onClick={() => void handleSaveDestModal()}>
                  <Folder size={14} />
                  {destModal.editing ? 'Save Changes' : 'Choose Folder & Save'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
