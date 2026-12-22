import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  // ArrowLeftRight,
  CheckCircle2,
  Database,
  Download,
  Edit2,
  FileDown,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  FolderTree,
  HardDrive,
  HardDriveUpload,
  Hash,
  Home,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  List,
  LogOut,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Power,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type {
  AppSettings,
  BlueprintRect,
  ExcelImportRow,
  FileMapData,
  FileStatus,
  LocationType,
  OfficeFile,
  OfficeLocation,
  RoomOpening,
  StorageInfo,
  SyncConfig,
  SyncStatus,
} from './types';
import {
  buildLocationMap,
  createSampleData,
  enrichFileWithLocation,
  formatBytes,
  formatShortDate,
  generateId,
  getDescendantLocationIds,
  getLocationBreadcrumb,
  getLocationPath,
  matchesFileQuery,
} from './utils/fileMapHelpers';
import { LocationIcon } from './components/LocationIcon';
import { LocationTree } from './components/LocationTree';
import { LocationModal } from './components/LocationModal';
import { FileModal } from './components/FileModal';
import { CheckoutModal } from './components/CheckoutModal';
import { ExcelImportModal } from './components/ExcelImportModal';
import { OfficeBlueprint } from './components/OfficeBlueprint';
import { SyncModal } from './components/SyncModal';
import { BulkPlaceModal } from './components/BulkPlaceModal';
import { PdfExportModal } from './components/PdfExportModal';
import { PaginationBar } from './components/PaginationBar';
import { BackupPage } from './components/BackupPage';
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

type ActiveTab = 'home' | 'files' | 'map' | 'blueprint' | 'checked_out' | 'backup';
type ViewMode = 'table' | 'cards';

type HomeButtonId =
  | 'files'
  | 'blueprint'
  | 'map'
  | 'checked_out'
  | 'backup'
  | 'add_file'
  | 'add_place'
  | 'bulk_place'
  | 'upload_excel'
  | 'sync_setup'
  | 'bson_folder';

interface HomeButtonPref {
  id: HomeButtonId;
  visible: boolean;
}

const DEFAULT_HOME_BUTTONS: HomeButtonPref[] = [
  { id: 'files', visible: true },
  { id: 'blueprint', visible: true },
  { id: 'map', visible: true },
  { id: 'checked_out', visible: true },
  { id: 'backup', visible: true },
  { id: 'add_file', visible: true },
  { id: 'add_place', visible: true },
  { id: 'bulk_place', visible: true },
  { id: 'upload_excel', visible: true },
  { id: 'sync_setup', visible: true },
  { id: 'bson_folder', visible: true },
];

export function App() {
  const [data, setData] = useState<FileMapData>({
    version: 1,
    updatedAt: '',
    locations: [],
    files: [],
  });
  const [storageInfo, setStorageInfo] = useState<StorageInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBy, setSearchBy] = useState<'all' | 'fileCode' | 'title' | 'location' | 'person'>(() => {
    try {
      const saved = localStorage.getItem('filemap:searchBy');
      if (
        saved === 'all' ||
        saved === 'fileCode' ||
        saved === 'title' ||
        saved === 'location' ||
        saved === 'person'
      ) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'all';
  });
  const [fileNumberQuery, setFileNumberQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('filemap:searchBy', searchBy);
    } catch {
      // ignore storage errors
    }
  }, [searchBy]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [statusFilter, setStatusFilter] = useState<'all' | 'unplaced' | FileStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<{
    field: 'updatedAt' | 'sno' | 'fileCode' | 'title';
    dir: 'asc' | 'desc';
  }>({ field: 'updatedAt', dir: 'desc' });
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

  const [excelModalOpen, setExcelModalOpen] = useState(false);
  const [bulkPlaceOpen, setBulkPlaceOpen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [connectedIpsOpen, setConnectedIpsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [customizeHomeOpen, setCustomizeHomeOpen] = useState(false);
  const [homeButtons, setHomeButtons] = useState<HomeButtonPref[]>(() => {
    try {
      const saved = localStorage.getItem('filemap:homeButtons');
      if (saved) {
        const parsed = JSON.parse(saved) as HomeButtonPref[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const validIds = new Set(DEFAULT_HOME_BUTTONS.map((b) => b.id));
          const filtered = parsed.filter((b) => validIds.has(b.id));
          const seen = new Set(filtered.map((b) => b.id));
          const missing = DEFAULT_HOME_BUTTONS.filter((b) => !seen.has(b.id));
          return [...filtered, ...missing];
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_HOME_BUTTONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('filemap:homeButtons', JSON.stringify(homeButtons));
    } catch {
      // ignore storage errors
    }
  }, [homeButtons]);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    role: 'standalone',
    adminIp: '',
    port: 4747,
    serverRunning: false,
    localIps: [],
    adminOnline: false,
    pendingCount: 0,
    lastSyncedAt: null,
    lastError: null,
  });
  const [appSettings, setAppSettings] = useState<AppSettings>({
    autoStartOnBoot: false,
    runInBackground: true,
  });

  const [locationModal, setLocationModal] = useState<{
    open: boolean;
    existing?: OfficeLocation | null;
    defaultParentId?: string | null;
    defaultType?: LocationType;
  }>({ open: false });

  const [fileModal, setFileModal] = useState<{
    open: boolean;
    existing?: OfficeFile | null;
    defaultLocationId?: string | null;
  }>({ open: false });

  const [checkoutFile, setCheckoutFile] = useState<OfficeFile | null>(null);
  const [pdfModal, setPdfModal] = useState<{
    open: boolean;
    initialLocationId?: string | null;
  }>({ open: false });

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    let mounted = true;
    async function init() {
      try {
        const [loaded, info, sStatus, aSettings] = await Promise.all([
          window.fileMapApi.loadData(),
          window.fileMapApi.getStorageInfo(),
          window.fileMapApi.getSyncStatus(),
          window.fileMapApi.getAppSettings(),
        ]);
        if (!mounted) return;
        setData(loaded);
        setStorageInfo(info);
        setSyncStatus(sStatus);
        setAppSettings(aSettings);
        if (loaded.locations.length > 0) {
          setSelectedLocationId(loaded.locations[0].id);
        }
      } catch (err) {
        console.error('Failed to load BSON store:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    init();

    const unsubData = window.fileMapApi.onDataUpdated((updated) => {
      setData(updated);
      void window.fileMapApi.getStorageInfo().then(setStorageInfo);
    });
    const unsubSync = window.fileMapApi.onSyncStatusChanged((status) => {
      setSyncStatus(status);
    });

    return () => {
      mounted = false;
      unsubData();
      unsubSync();
    };
  }, []);

  const persistBlueprint = useCallback(
    async (locations: OfficeLocation[], message?: string) => {
      setData((prev) => ({ ...prev, locations }));
      try {
        const info = await window.fileMapApi.saveBlueprint(locations);
        setStorageInfo(info);
        if (message) showToast(message);
      } catch (err) {
        console.error('Failed to save blueprint.bson:', err);
        showToast('Error saving blueprint.bson');
      }
    },
    [showToast]
  );

  const persistFiles = useCallback(
    async (files: OfficeFile[], message?: string) => {
      setData((prev) => ({ ...prev, files }));
      try {
        const info = await window.fileMapApi.saveFiles(files);
        setStorageInfo(info);
        if (message) showToast(message);
      } catch (err) {
        console.error('Failed to save files.bson:', err);
        showToast('Error saving files.bson');
      }
    },
    [showToast]
  );

  const locationMap = useMemo(() => buildLocationMap(data.locations), [data.locations]);

  const categoriesInUse = useMemo(() => {
    const set = new Set(data.files.map((f) => f.category).filter(Boolean));
    return Array.from(set).sort();
  }, [data.files]);

  const stats = useMemo(() => {
    const checkedOut = data.files.filter((f) => f.status === 'checked_out').length;
    return {
      totalFiles: data.files.length,
      totalLocations: data.locations.length,
      checkedOut,
    };
  }, [data.files, data.locations]);

  const existingFileCodes = useMemo(() => {
    return new Set(
      data.files.map((f) => f.fileCode.trim().toUpperCase()).filter(Boolean)
    );
  }, [data.files]);

  const matchesSelectedField = useCallback(
    (file: OfficeFile, q: string) => {
      const trimmed = q.trim().toLowerCase();
      if (!trimmed) return true;
      if (searchBy === 'fileCode') {
        return file.fileCode.toLowerCase().includes(trimmed);
      }
      if (searchBy === 'title') {
        return file.title.toLowerCase().includes(trimmed);
      }
      if (searchBy === 'location') {
        const breadcrumb = getLocationBreadcrumb(file.locationId, locationMap).toLowerCase();
        const stored = [breadcrumb, file.locationPath ?? '', file.roomName ?? '', file.positionDetail]
          .join(' ')
          .toLowerCase();
        return stored.includes(trimmed);
      }
      if (searchBy === 'person') {
        return file.checkedOutTo.toLowerCase().includes(trimmed);
      }
      return matchesFileQuery(file, q, locationMap);
    },
    [searchBy, locationMap]
  );

  const filteredFiles = useMemo(() => {
    const numQ = fileNumberQuery.trim().toLowerCase();
    return data.files
      .filter((f) => {
        if (activeTab === 'checked_out' && f.status !== 'checked_out') return false;
        if (activeTab === 'files') {
          if (statusFilter === 'unplaced' && f.locationId !== null) return false;
          if (
            statusFilter !== 'all' &&
            statusFilter !== 'unplaced' &&
            f.status !== statusFilter
          ) {
            return false;
          }
        }
        if (categoryFilter !== 'all' && f.category !== categoryFilter) return false;
        if (numQ && !f.fileCode.toLowerCase().includes(numQ)) return false;
        return matchesSelectedField(f, searchQuery);
      })
      .sort((a, b) => {
        const dir = sortBy.dir === 'asc' ? 1 : -1;
        if (sortBy.field === 'sno') {
          const na = Number(a.sno);
          const nb = Number(b.sno);
          if (!Number.isNaN(na) && !Number.isNaN(nb)) return (na - nb) * dir;
          return (a.sno ?? '').localeCompare(b.sno ?? '') * dir;
        }
        if (sortBy.field === 'fileCode') {
          return a.fileCode.localeCompare(b.fileCode) * dir;
        }
        if (sortBy.field === 'title') {
          return a.title.localeCompare(b.title) * dir;
        }
        return a.updatedAt.localeCompare(b.updatedAt) * dir;
      });
  }, [
    data.files,
    activeTab,
    statusFilter,
    categoryFilter,
    fileNumberQuery,
    searchQuery,
    matchesSelectedField,
    sortBy,
  ]);

  const selectedLocation = selectedLocationId
    ? locationMap.get(selectedLocationId) ?? null
    : null;

  const filesInSelectedLocation = useMemo(() => {
    if (!selectedLocationId) return [];
    const numQ = fileNumberQuery.trim().toLowerCase();
    const ids = getDescendantLocationIds(selectedLocationId, data.locations);
    return data.files
      .filter((f) => f.locationId && ids.has(f.locationId))
      .filter((f) => (numQ ? f.fileCode.toLowerCase().includes(numQ) : true))
      .filter((f) => matchesFileQuery(f, searchQuery, locationMap));
  }, [selectedLocationId, data.locations, data.files, fileNumberQuery, searchQuery, locationMap]);

  // Reset to page 1 when filters/search/tab/location change
  useEffect(() => {
    setPage(1);
  }, [activeTab, searchQuery, fileNumberQuery, statusFilter, categoryFilter, selectedLocationId]);

  const paginatedFiles = useMemo(() => {
    const totalPages = Math.max(1, Math.ceil(filteredFiles.length / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    return filteredFiles.slice(start, start + pageSize);
  }, [filteredFiles, page, pageSize]);

  const paginatedLocationFiles = useMemo(() => {
    const totalPages = Math.max(1, Math.ceil(filesInSelectedLocation.length / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    return filesInSelectedLocation.slice(start, start + pageSize);
  }, [filesInSelectedLocation, page, pageSize]);

  const handleSaveLocation = async (loc: OfficeLocation) => {
    const exists = data.locations.some((l) => l.id === loc.id);
    const locations = exists
      ? data.locations.map((l) => (l.id === loc.id ? loc : l))
      : [...data.locations, loc];

    setLocationModal({ open: false });
    setSelectedLocationId(loc.id);
    await persistBlueprint(
      locations,
      exists ? 'Saved to blueprint.bson' : 'Added to blueprint.bson'
    );

    if (exists && data.files.length > 0) {
      const nextMap = buildLocationMap(locations);
      const refreshedFiles = data.files.map((f) => enrichFileWithLocation(f, nextMap));
      const anyChanged = refreshedFiles.some(
        (f, i) =>
          f.locationPath !== data.files[i].locationPath ||
          f.roomName !== data.files[i].roomName ||
          f.roomId !== data.files[i].roomId
      );
      if (anyChanged) {
        await persistFiles(refreshedFiles);
      }
    }
  };

  const handleUpdateLocationRect = useCallback(
    (id: string, rect: BlueprintRect) => {
      const locations = data.locations.map((l) =>
        l.id === id ? { ...l, blueprint: rect, updatedAt: new Date().toISOString() } : l
      );
      persistBlueprint(locations);
    },
    [data.locations, persistBlueprint]
  );

  const handleUpdateLocationOpenings = useCallback(
    (id: string, openings: RoomOpening[]) => {
      const locations = data.locations.map((l) =>
        l.id === id ? { ...l, openings, updatedAt: new Date().toISOString() } : l
      );
      persistBlueprint(locations);
    },
    [data.locations, persistBlueprint]
  );

  const handleAutoArrangeBlueprint = useCallback(
    (updates: { id: string; rect: BlueprintRect }[]) => {
      const map = new Map(updates.map((u) => [u.id, u.rect]));
      const now = new Date().toISOString();
      const locations = data.locations.map((l) =>
        map.has(l.id) ? { ...l, blueprint: map.get(l.id), updatedAt: now } : l
      );
      persistBlueprint(locations, 'Blueprint layout saved to blueprint.bson');
    },
    [data.locations, persistBlueprint]
  );

  const handleDeleteLocation = async (loc: OfficeLocation) => {
    const idsToDelete = getDescendantLocationIds(loc.id, data.locations);
    const remainingLocations = data.locations.filter((l) => !idsToDelete.has(l.id));
    const hasAffectedFiles = data.files.some(
      (f) => f.locationId && idsToDelete.has(f.locationId)
    );
    const updatedFiles = hasAffectedFiles
      ? data.files.map((f) =>
          f.locationId && idsToDelete.has(f.locationId)
            ? { ...f, locationId: loc.parentId, updatedAt: new Date().toISOString() }
            : f
        )
      : data.files;

    if (selectedLocationId && idsToDelete.has(selectedLocationId)) {
      setSelectedLocationId(remainingLocations[0]?.id ?? null);
    }

    await persistBlueprint(remainingLocations, `Removed "${loc.name}"`);
    if (hasAffectedFiles) {
      await persistFiles(updatedFiles);
    }
  };

  const handleSaveFile = (file: OfficeFile) => {
    const enriched = enrichFileWithLocation(file, locationMap);
    const exists = data.files.some((f) => f.id === enriched.id);
    const files = exists
      ? data.files.map((f) => (f.id === enriched.id ? enriched : f))
      : [enriched, ...data.files];

    setFileModal({ open: false });
    persistFiles(files, exists ? 'Saved to files.bson' : 'Added to files.bson');
  };

  const handleDeleteFile = (file: OfficeFile) => {
    const files = data.files.filter((f) => f.id !== file.id);
    persistFiles(files, `Deleted "${file.title}" from files.bson`);
  };

  const handleCheckoutConfirm = (personName: string) => {
    if (!checkoutFile) return;
    const now = new Date().toISOString();
    const files = data.files.map((f) =>
      f.id === checkoutFile.id
        ? {
            ...f,
            status: 'checked_out' as const,
            checkedOutTo: personName,
            checkedOutAt: now,
            updatedAt: now,
          }
        : f
    );
    setCheckoutFile(null);
    persistFiles(files, `Marked as taken by ${personName}`);
  };

  const handleReturnFile = (file: OfficeFile) => {
    const now = new Date().toISOString();
    const files = data.files.map((f) =>
      f.id === file.id
        ? {
            ...f,
            status: 'stored' as const,
            checkedOutTo: '',
            checkedOutAt: null,
            updatedAt: now,
          }
        : f
    );
    persistFiles(files, `"${file.title}" is back in its place`);
  };

  const handleExportBson = async (target: 'blueprint' | 'files') => {
    const res = await window.fileMapApi.exportBson(target);
    if (!res.canceled && res.filePath) {
      showToast(`Exported ${target}.bson to ${res.filePath}`);
    }
  };

  const handleImportBson = async (target: 'blueprint' | 'files') => {
    const res = await window.fileMapApi.importBson(target);
    if (res.canceled) return;
    if (target === 'blueprint' && res.locations) {
      setData((prev) => ({ ...prev, locations: res.locations! }));
      setSelectedLocationId(res.locations[0]?.id ?? null);
      showToast('Imported blueprint.bson');
    } else if (target === 'files' && res.files) {
      setData((prev) => ({ ...prev, files: res.files! }));
      showToast('Imported files.bson');
    }
    const info = await window.fileMapApi.getStorageInfo();
    setStorageInfo(info);
  };

  const handleLoadSample = async () => {
    const sample = createSampleData();
    setSelectedLocationId(sample.locations[0]?.id ?? null);
    await persistBlueprint(sample.locations);
    await persistFiles(sample.files, 'Loaded sample into blueprint.bson & files.bson');
  };

  const handleSaveSyncConfig = async (config: SyncConfig) => {
    const nextStatus = await window.fileMapApi.setSyncConfig(config);
    setSyncStatus(nextStatus);
    showToast(
      config.role === 'admin'
        ? `Admin Server running on port ${config.port}`
        : config.role === 'employee'
        ? `Employee mode set (${config.adminIp})`
        : 'Switched to Local Only mode'
    );
  };

  const handleDownloadFromAdmin = async () => {
    const res = await window.fileMapApi.downloadFromAdmin();
    if (res.ok && res.data) {
      setData(res.data);
      const info = await window.fileMapApi.getStorageInfo();
      setStorageInfo(info);
      showToast('Downloaded blueprint.bson & files.bson from Admin');
    } else {
      showToast(res.error ?? 'Could not reach Admin');
    }
  };

  const handleSyncNow = async () => {
    const res = await window.fileMapApi.syncNow();
    if (res.ok) {
      if (res.data) setData(res.data);
      showToast(
        res.syncedCount > 0
          ? `Synced ${res.syncedCount} offline changes to Admin`
          : 'Synced with Admin'
      );
    } else {
      showToast(res.error ?? 'Admin is offline — changes queued');
    }
  };

  const handleToggleAutoStart = async () => {
    const next: AppSettings = {
      ...appSettings,
      autoStartOnBoot: !appSettings.autoStartOnBoot,
    };
    const saved = await window.fileMapApi.setAppSettings(next);
    setAppSettings(saved);
    showToast(
      saved.autoStartOnBoot
        ? 'Background start on system boot: ON'
        : 'Background start on system boot: OFF'
    );
  };

  const handleToggleBackground = async () => {
    const next: AppSettings = {
      ...appSettings,
      runInBackground: !appSettings.runInBackground,
    };
    const saved = await window.fileMapApi.setAppSettings(next);
    setAppSettings(saved);
    showToast(
      saved.runInBackground
        ? 'Minimize to tray on close: ON'
        : 'Minimize to tray on close: OFF'
    );
  };

  const handleBulkPlaceConfirm = ({
    matchedFileIds,
    locationId,
    positionDetail,
  }: {
    matchedFileIds: Set<string>;
    locationId: string | null;
    positionDetail: string;
  }) => {
    const now = new Date().toISOString();
    const updatedFiles = data.files.map((f) => {
      if (!matchedFileIds.has(f.id)) return f;
      return enrichFileWithLocation(
        {
          ...f,
          locationId,
          positionDetail: positionDetail || f.positionDetail,
          updatedAt: now,
        },
        locationMap
      );
    });
    setBulkPlaceOpen(false);
    persistFiles(
      updatedFiles,
      `Updated "Stored On" for ${matchedFileIds.size} files`
    );
  };

  // const handleSwapAllFileNamesAndNumbers = () => {
  //   if (data.files.length === 0) return;
  //   const now = new Date().toISOString();
  //   const swapped = data.files.map((f) => ({
  //     ...f,
  //     title: f.fileCode || f.title,
  //     fileCode: f.title.toUpperCase(),
  //     updatedAt: now,
  //   }));
  //   persistFiles(swapped, 'Swapped File Name & File Number in files.bson');
  // };

  const handleUploadExcel = () => {
    setExcelModalOpen(true);
  };

  const handleConfirmExcelImport = ({
    rows,
    locationId,
    category,
    skipDuplicates,
  }: {
    rows: ExcelImportRow[];
    locationId: string | null;
    category: string;
    skipDuplicates: boolean;
  }) => {
    const now = new Date().toISOString();
    const filteredRows = skipDuplicates
      ? rows.filter(
          (r) => !r.fileCode || !existingFileCodes.has(r.fileCode.toUpperCase())
        )
      : rows;

    const newFiles: OfficeFile[] = filteredRows.map((row) =>
      enrichFileWithLocation(
        {
          id: generateId('file'),
          sno: row.sno || undefined,
          title: row.title,
          fileCode: row.fileCode,
          category,
          locationId,
          positionDetail: '',
          status: 'stored',
          checkedOutTo: '',
          checkedOutAt: null,
          tags: [],
          notes: '',
          createdAt: now,
          updatedAt: now,
        },
        locationMap
      )
    );

    setExcelModalOpen(false);
    persistFiles(
      [...newFiles, ...data.files],
      `Imported ${newFiles.length} files from Excel into files.bson`
    );
  };

  const renderStoredOnPath = (file: OfficeFile) => {
    const pathChain = getLocationPath(file.locationId, locationMap);
    if (pathChain.length === 0) {
      if (file.locationPath) {
        return (
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center whitespace-nowrap rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-foreground">
              {file.locationPath}
            </span>
            {file.positionDetail && (
              <span className="text-[11.5px] text-slate-600">
                Spot: {file.positionDetail}
              </span>
            )}
          </div>
        );
      }
      return (
        <span className="whitespace-nowrap text-xs text-muted-foreground">
          Not placed yet
        </span>
      );
    }

    return (
      <div className="flex flex-col gap-1">
        <div className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-foreground">
          {pathChain.map((loc, idx) => (
            <span key={loc.id} className="inline-flex shrink-0 items-center gap-1">
              {idx > 0 && <span className="text-slate-400">›</span>}
              <button
                type="button"
                onClick={() => {
                  setSelectedLocationId(loc.id);
                  setActiveTab('map');
                }}
                className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 transition-colors hover:border-primary/40 hover:bg-slate-100 hover:text-primary cursor-pointer"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: loc.color }}
                />
                {loc.name}
                {loc.code && loc.code !== loc.name ? ` (${loc.code})` : ''}
              </button>
            </span>
          ))}
        </div>
        {file.positionDetail && (
          <span className="text-[11.5px] text-slate-600">
            Spot: {file.positionDetail}
          </span>
        )}
      </div>
    );
  };

  const toggleSort = (field: 'sno' | 'fileCode' | 'title') => {
    setSortBy((prev) =>
      prev.field === field
        ? { field, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { field, dir: 'asc' }
    );
  };

  const renderFileTable = (list: OfficeFile[]) => (
    <Card className="overflow-hidden border-slate-300">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <button
                type="button"
                onClick={() => toggleSort('sno')}
                className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
              >
                S.No {sortBy.field === 'sno' ? (sortBy.dir === 'asc' ? '↑' : '↓') : ''}
              </button>
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => toggleSort('fileCode')}
                className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
              >
                File Number{' '}
                {sortBy.field === 'fileCode' ? (sortBy.dir === 'asc' ? '↑' : '↓') : ''}
              </button>
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => toggleSort('title')}
                className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
              >
                File Name {sortBy.field === 'title' ? (sortBy.dir === 'asc' ? '↑' : '↓') : ''}
              </button>
            </TableHead>
            <TableHead>Stored On</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {list.map((file, idx) => {
            const isCheckedOut = file.status === 'checked_out';
            const isArchived = file.status === 'archived';

            return (
              <TableRow key={file.id} className={cn(isCheckedOut && 'bg-amber-50/40')}>
                <TableCell className="whitespace-nowrap text-xs font-medium text-muted-foreground">
                  {file.sno || idx + 1}
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  {file.fileCode ? (
                    <span className="inline-block rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold tracking-wide text-primary">
                      {file.fileCode}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">—</span>
                  )}
                </TableCell>

                <TableCell>
                  <div className="font-semibold text-foreground">{file.title}</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                    <span>{file.category}</span>
                    {file.notes && <span>• {file.notes}</span>}
                    {file.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSearchQuery(tag)}
                        className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-slate-600 hover:bg-slate-200 cursor-pointer"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  {renderStoredOnPath(file)}
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  <Badge
                    variant={
                      isCheckedOut ? 'warning' : isArchived ? 'muted' : 'success'
                    }
                  >
                    {isCheckedOut
                      ? `With ${file.checkedOutTo || 'Someone'}`
                      : isArchived
                      ? 'Archived'
                      : 'In Place'}
                  </Badge>
                </TableCell>

                <TableCell className="text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    {isCheckedOut ? (
                      <Button
                        type="button"
                        size="xs"
                        variant="outline"
                        onClick={() => handleReturnFile(file)}
                        className="border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      >
                        <RotateCcw size={12} />
                        Put Back
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        size="xs"
                        variant="outline"
                        onClick={() => setCheckoutFile(file)}
                      >
                        <LogOut size={12} />
                        Take Out
                      </Button>
                    )}
                    <Button
                      type="button"
                      size="xs"
                      variant="outline"
                      onClick={() => setFileModal({ open: true, existing: file })}
                    >
                      <Edit2 size={12} />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      size="xs"
                      variant="ghost"
                      onClick={() => handleDeleteFile(file)}
                      title="Delete file"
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
  );

  const renderFileCard = (file: OfficeFile) => {
    const isCheckedOut = file.status === 'checked_out';
    const isArchived = file.status === 'archived';

    return (
      <Card
        key={file.id}
        className={cn(
          'flex flex-col gap-3 p-4 transition-shadow hover:shadow-md',
          isCheckedOut && 'border-l-4 border-l-amber-500'
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex items-center gap-1.5">
              {file.sno && (
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                  #{file.sno}
                </span>
              )}
              {file.fileCode && (
                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-bold tracking-wide text-primary">
                  {file.fileCode}
                </span>
              )}
            </div>
            <h3 className="text-[15px] font-semibold leading-snug text-foreground wrap-break-word">
              {file.title}
            </h3>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <Badge variant="secondary">{file.category}</Badge>
            <Badge
              variant={
                isCheckedOut ? 'warning' : isArchived ? 'muted' : 'success'
              }
            >
              {isCheckedOut
                ? `With ${file.checkedOutTo || 'Someone'}`
                : isArchived
                ? 'Archived'
                : 'In Place'}
            </Badge>
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-lg border border-border bg-slate-50 px-3 py-2.5">
          <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
              Stored On
            </span>
            {renderStoredOnPath(file)}
          </div>
        </div>

        {(file.notes || file.tags.length > 0) && (
          <div className="flex flex-col gap-1.5">
            {file.notes && <p className="text-xs text-muted-foreground">{file.notes}</p>}
            {file.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {file.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-slate-600 transition-colors hover:bg-slate-200 hover:text-foreground cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
          <span className="text-[11px] text-slate-400">
            {isCheckedOut && file.checkedOutAt
              ? `Taken ${formatShortDate(file.checkedOutAt)}`
              : `Saved ${formatShortDate(file.updatedAt)}`}
          </span>

          <div className="flex items-center gap-1.5">
            {isCheckedOut ? (
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => handleReturnFile(file)}
                className="border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              >
                <RotateCcw size={13} />
                Put Back
              </Button>
            ) : (
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => setCheckoutFile(file)}
              >
                <LogOut size={13} />
                Take Out
              </Button>
            )}
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => setFileModal({ open: true, existing: file })}
            >
              <Edit2 size={13} />
              Edit
            </Button>
            <Button
              type="button"
              size="xs"
              variant="ghost"
              onClick={() => handleDeleteFile(file)}
              title="Delete file"
              className="text-slate-400 hover:bg-red-50 hover:text-destructive"
            >
              <Trash2 size={13} />
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  const hasHomeQuery = Boolean(fileNumberQuery.trim() || searchQuery.trim());

  const homeQuickResults = useMemo(() => {
    if (!hasHomeQuery) return [];
    const numQ = fileNumberQuery.trim().toLowerCase();
    return data.files
      .filter((f) => (numQ ? f.fileCode.toLowerCase().includes(numQ) : true))
      .filter((f) => matchesSelectedField(f, searchQuery))
      .slice(0, 6);
  }, [hasHomeQuery, data.files, fileNumberQuery, searchQuery, matchesSelectedField]);

  if (loading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
        <Database size={28} />
        <p className="text-sm font-medium">Loading BSON FileMap database...</p>
      </div>
    );
  }

  const homeButtonConfig: Record<
    HomeButtonId,
    {
      label: string;
      subtitle: string;
      icon: React.ReactNode;
      iconBg: string;
      onClick: () => void;
    }
  > = {
    files: {
      label: 'All Files',
      subtitle: `${stats.totalFiles} files`,
      icon: <FileText size={19} />,
      iconBg: 'bg-primary/10 text-primary',
      onClick: () => setActiveTab('files'),
    },
    blueprint: {
      label: 'Blueprint',
      subtitle: 'Floor plan',
      icon: <LayoutTemplate size={19} />,
      iconBg: 'bg-sky-100 text-sky-700',
      onClick: () => setActiveTab('blueprint'),
    },
    map: {
      label: 'Office Places',
      subtitle: `${stats.totalLocations} places`,
      icon: <FolderTree size={19} />,
      iconBg: 'bg-violet-100 text-violet-700',
      onClick: () => setActiveTab('map'),
    },
    checked_out: {
      label: 'Taken Out',
      subtitle: `${stats.checkedOut} out`,
      icon: <UserCheck size={19} />,
      iconBg: 'bg-amber-100 text-amber-700',
      onClick: () => setActiveTab('checked_out'),
    },
    backup: {
      label: 'Backup',
      subtitle: 'Files & folders',
      icon: <HardDriveUpload size={19} />,
      iconBg: 'bg-teal-100 text-teal-700',
      onClick: () => setActiveTab('backup'),
    },
    add_file: {
      label: 'Add File',
      subtitle: 'New record',
      icon: <Plus size={19} />,
      iconBg: 'bg-emerald-100 text-emerald-700',
      onClick: () => setFileModal({ open: true, defaultLocationId: null }),
    },
    add_place: {
      label: 'Add Place',
      subtitle: 'Room / Rack',
      icon: <MapPin size={19} />,
      iconBg: 'bg-indigo-100 text-indigo-700',
      onClick: () => setLocationModal({ open: true }),
    },
    bulk_place: {
      label: 'Bulk Place',
      subtitle: 'By File Nos',
      icon: <Layers size={19} />,
      iconBg: 'bg-purple-100 text-purple-700',
      onClick: () => setBulkPlaceOpen(true),
    },
    upload_excel: {
      label: 'Upload Excel',
      subtitle: 'CSV / XLSX',
      icon: <FileSpreadsheet size={19} />,
      iconBg: 'bg-green-100 text-green-700',
      onClick: handleUploadExcel,
    },
    sync_setup: {
      label: 'Sync Setup',
      subtitle: 'Admin / Emp',
      icon: <Wifi size={19} />,
      iconBg: 'bg-slate-200 text-slate-700',
      onClick: () => setSyncModalOpen(true),
    },
    bson_folder: {
      label: 'BSON Folder',
      subtitle: 'Backup data',
      icon: <FolderOpen size={19} />,
      iconBg: 'bg-orange-100 text-orange-700',
      onClick: () => window.fileMapApi.openDataFolder(),
    },
  };

  const toggleHomeButton = (id: HomeButtonId) => {
    setHomeButtons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, visible: !b.visible } : b))
    );
  };

  const moveHomeButton = (index: number, direction: -1 | 1) => {
    setHomeButtons((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* Collapsible Sidebar: icon-only rail when closed, full sidebar when clicked open */}
      <aside
        className={cn(
          'flex shrink-0 flex-col border-r border-border bg-card py-4 transition-all duration-200',
          sidebarOpen ? 'w-64 gap-4 px-3.5' : 'w-16 items-center gap-3 px-2'
        )}
      >
        <div
          className={cn(
            'flex items-center',
            sidebarOpen ? 'w-full justify-between px-1' : 'flex-col gap-2'
          )}
        >
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className={cn(
              'flex items-center gap-3 rounded-lg py-1 text-left transition-colors hover:bg-secondary cursor-pointer',
              sidebarOpen ? 'px-1.5' : 'justify-center p-1'
            )}
            title="FileMap Home"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <MapPin size={19} />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="text-base font-bold leading-tight tracking-tight">FileMap</h1>
                <span className="text-[11.5px] text-muted-foreground">
                  Office File Locator
                </span>
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-slate-50 text-slate-600 transition-colors hover:bg-secondary hover:text-foreground cursor-pointer"
          >
            {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
          </button>
        </div>

        <nav className={cn('flex flex-col gap-1', sidebarOpen ? 'w-full' : 'w-full items-center')}>
          {(
            [
              { id: 'home', label: 'Home', icon: <Home size={17} /> },
              {
                id: 'files',
                label: 'Find Files',
                icon: <FileText size={17} />,
                badge: stats.totalFiles,
              },
              {
                id: 'map',
                label: 'Office Places',
                icon: <FolderTree size={17} />,
                badge: stats.totalLocations,
              },
              {
                id: 'blueprint',
                label: 'Office Blueprint',
                icon: <LayoutTemplate size={17} />,
              },
              {
                id: 'checked_out',
                label: 'Taken Out',
                icon: <UserCheck size={17} />,
                badge: stats.checkedOut > 0 ? stats.checkedOut : undefined,
                badgeWarn: true,
              },
              {
                id: 'backup',
                label: 'Backup',
                icon: <HardDriveUpload size={17} />,
              },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              title={item.label}
              className={cn(
                'flex items-center rounded-lg text-sm font-medium transition-colors cursor-pointer',
                sidebarOpen ? 'w-full gap-2.5 px-3 py-2' : 'h-10 w-10 justify-center',
                activeTab === item.id
                  ? 'bg-accent font-semibold text-accent-foreground'
                  : 'text-slate-600 hover:bg-secondary hover:text-foreground'
              )}
            >
              {item.icon}
              {sidebarOpen && <span>{item.label}</span>}
              {sidebarOpen && 'badge' in item && item.badge !== undefined && (
                <span
                  className={cn(
                    'ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold',
                    'badgeWarn' in item && item.badgeWarn
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-secondary text-slate-600'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}

          <div className={cn('my-2 border-t border-border', sidebarOpen ? 'w-full' : 'w-8')} />

          {/* Quick Action Buttons in Sidebar */}
          <button
            type="button"
            onClick={() => setFileModal({ open: true, defaultLocationId: null })}
            title="Add File"
            className={cn(
              'flex items-center rounded-lg text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50 cursor-pointer',
              sidebarOpen ? 'w-full gap-2.5 px-3 py-2' : 'h-10 w-10 justify-center'
            )}
          >
            <Plus size={17} />
            {sidebarOpen && <span>Add File</span>}
          </button>

          <button
            type="button"
            onClick={() => setLocationModal({ open: true })}
            title="Add Place"
            className={cn(
              'flex items-center rounded-lg text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-50 cursor-pointer',
              sidebarOpen ? 'w-full gap-2.5 px-3 py-2' : 'h-10 w-10 justify-center'
            )}
          >
            <MapPin size={17} />
            {sidebarOpen && <span>Add Place</span>}
          </button>

          <button
            type="button"
            onClick={() => setBulkPlaceOpen(true)}
            title="Bulk Place"
            className={cn(
              'flex items-center rounded-lg text-sm font-medium text-purple-700 transition-colors hover:bg-purple-50 cursor-pointer',
              sidebarOpen ? 'w-full gap-2.5 px-3 py-2' : 'h-10 w-10 justify-center'
            )}
          >
            <Layers size={17} />
            {sidebarOpen && <span>Bulk Place</span>}
          </button>

          <button
            type="button"
            onClick={() => setPdfModal({ open: true, initialLocationId: null })}
            title="Export PDF Directory"
            className={cn(
              'flex items-center rounded-lg text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50 cursor-pointer',
              sidebarOpen ? 'w-full gap-2.5 px-3 py-2' : 'h-10 w-10 justify-center'
            )}
          >
            <FileDown size={17} />
            {sidebarOpen && <span>Export PDF</span>}
          </button>

          <button
            type="button"
            onClick={handleUploadExcel}
            title="Upload Excel"
            className={cn(
              'flex items-center rounded-lg text-sm font-medium text-green-700 transition-colors hover:bg-green-50 cursor-pointer',
              sidebarOpen ? 'w-full gap-2.5 px-3 py-2' : 'h-10 w-10 justify-center'
            )}
          >
            <FileSpreadsheet size={17} />
            {sidebarOpen && <span>Upload Excel</span>}
          </button>
        </nav>

        {!sidebarOpen ? (
          <div className="mt-auto flex flex-col items-center gap-2">
            {syncStatus.role === 'admin' && (
              <button
                type="button"
                onClick={() => setConnectedIpsOpen(true)}
                title={`Connected IPs (${syncStatus.connectedClients?.length ?? 0})`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
              >
                <Users size={17} />
              </button>
            )}
            <button
              type="button"
              onClick={() => setSyncModalOpen(true)}
              title="Sync Setup (Admin / Employee)"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-slate-50 text-slate-700 hover:bg-secondary cursor-pointer"
            >
              {syncStatus.role === 'admin' ? (
                <Server size={17} className="text-emerald-600" />
              ) : syncStatus.role === 'employee' && !syncStatus.adminOnline ? (
                <WifiOff size={17} className="text-amber-600" />
              ) : (
                <Wifi size={17} className="text-primary" />
              )}
            </button>
            <button
              type="button"
              onClick={() => window.fileMapApi.openDataFolder()}
              title="Open BSON Folder"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-slate-50 text-slate-600 hover:bg-secondary cursor-pointer"
            >
              <FolderOpen size={17} />
            </button>
          </div>
        ) : (
          <div className="mt-auto flex w-full flex-col gap-2 overflow-y-auto">
            {categoriesInUse.length > 0 && activeTab === 'files' && (
              <div className="border-t border-slate-100 pt-2">
                <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Categories
                </div>
                <div className="flex max-h-28 flex-col gap-0.5 overflow-y-auto">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('all')}
                    className={cn(
                      'rounded-md px-2.5 py-1 text-left text-xs transition-colors cursor-pointer',
                      categoryFilter === 'all'
                        ? 'bg-secondary font-semibold text-foreground'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-foreground'
                    )}
                  >
                    All Categories
                  </button>
                  {categoriesInUse.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={cn(
                        'rounded-md px-2.5 py-1 text-left text-xs transition-colors cursor-pointer',
                        categoryFilter === cat
                          ? 'bg-secondary font-semibold text-foreground'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-foreground'
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Admin / Employee Sync Card */}
            <div className="rounded-xl border border-border bg-slate-50 p-3">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  {syncStatus.role === 'admin' ? (
                    <Server size={14} className="text-emerald-600" />
                  ) : syncStatus.role === 'employee' && !syncStatus.adminOnline ? (
                    <WifiOff size={14} className="text-amber-600" />
                  ) : (
                    <Wifi size={14} className="text-primary" />
                  )}
                  {syncStatus.role === 'admin'
                    ? 'Admin Server'
                    : syncStatus.role === 'employee'
                    ? 'Employee Sync'
                    : 'Local Mode'}
                </span>
                <button
                  type="button"
                  onClick={() => setSyncModalOpen(true)}
                  className="rounded px-1.5 py-0.5 text-[11px] font-medium text-primary hover:bg-primary/10 cursor-pointer"
                >
                  Setup
                </button>
              </div>

              {syncStatus.role === 'admin' && (
                <div className="mt-1.5 flex flex-col gap-1.5">
                  <p className="truncate text-[11px] text-emerald-700">
                    IP: {syncStatus.localIps[0] ?? 'localhost'}:{syncStatus.port}
                  </p>
                  <button
                    type="button"
                    onClick={() => setConnectedIpsOpen(true)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    <Users size={12} />
                    Connected IPs ({syncStatus.connectedClients?.length ?? 0})
                  </button>
                </div>
              )}

              {syncStatus.role === 'employee' && (
                <div className="mt-1.5 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span
                      className={
                        syncStatus.adminOnline ? 'text-emerald-700' : 'text-amber-700'
                      }
                    >
                      {syncStatus.adminOnline ? 'Admin Online' : 'Admin Offline'}
                    </span>
                    {syncStatus.pendingCount > 0 && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                        {syncStatus.pendingCount} queued
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={handleDownloadFromAdmin}
                      className="inline-flex items-center justify-center gap-1 rounded border border-border bg-card px-1.5 py-1 text-[10.5px] font-medium hover:bg-secondary cursor-pointer"
                    >
                      <Download size={11} />
                      Pull BSON
                    </button>
                    <button
                      type="button"
                      onClick={handleSyncNow}
                      className="inline-flex items-center justify-center gap-1 rounded border border-border bg-card px-1.5 py-1 text-[10.5px] font-medium hover:bg-secondary cursor-pointer"
                    >
                      <RefreshCw size={11} />
                      Sync
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Background & Auto-Start Switches */}
            <div className="flex flex-col gap-2 rounded-xl border border-border bg-slate-50 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-700">
                  <Power
                    size={13}
                    className={
                      appSettings.autoStartOnBoot ? 'text-primary' : 'text-slate-400'
                    }
                  />
                  Start on Boot
                </span>
                <Switch
                  checked={appSettings.autoStartOnBoot}
                  onCheckedChange={handleToggleAutoStart}
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-muted-foreground">
                  Keep in Tray on Close
                </span>
                <Switch
                  checked={appSettings.runInBackground}
                  onCheckedChange={handleToggleBackground}
                  activeClassName="bg-emerald-600"
                />
              </div>
            </div>

            {/* Separate BSON Storage Card */}
            <div className="flex flex-col gap-2 rounded-xl border border-border bg-slate-50 p-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <HardDrive size={14} className="text-primary" />
                  BSON Files
                </span>
                <button
                  type="button"
                  onClick={() => window.fileMapApi.openDataFolder()}
                  title={storageInfo?.folderPath ?? 'Open BSON folder'}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-primary hover:bg-primary/10 cursor-pointer"
                >
                  <FolderOpen size={12} />
                  Folder
                </button>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-card px-2 py-1.5 text-[11px]">
                <div className="min-w-0">
                  <div className="font-semibold text-foreground">blueprint.bson</div>
                  <div className="text-[10px] text-muted-foreground">
                    {storageInfo ? formatBytes(storageInfo.blueprint.sizeBytes) : '—'}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => handleImportBson('blueprint')}
                    title="Import blueprint.bson"
                    className="rounded border border-border px-1.5 py-0.5 text-[10.5px] hover:bg-secondary cursor-pointer"
                  >
                    <Upload size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportBson('blueprint')}
                    title="Export blueprint.bson"
                    className="rounded border border-border px-1.5 py-0.5 text-[10.5px] hover:bg-secondary cursor-pointer"
                  >
                    <Download size={11} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-card px-2 py-1.5 text-[11px]">
                <div className="min-w-0">
                  <div className="font-semibold text-foreground">files.bson</div>
                  <div className="text-[10px] text-muted-foreground">
                    {storageInfo ? formatBytes(storageInfo.files.sizeBytes) : '—'}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => handleImportBson('files')}
                    title="Import files.bson"
                    className="rounded border border-border px-1.5 py-0.5 text-[10.5px] hover:bg-secondary cursor-pointer"
                  >
                    <Upload size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportBson('files')}
                    title="Export files.bson"
                    className="rounded border border-border px-1.5 py-0.5 text-[10.5px] hover:bg-secondary cursor-pointer"
                  >
                    <Download size={11} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </aside>

      {activeTab === 'home' ? (
        <div className="flex h-full min-w-0 flex-1 flex-col bg-linear-to-b from-white via-slate-50/60 to-slate-100/70">
          {/* Top-right subtle status bar */}
          <header className="flex items-center justify-end gap-2 px-6 py-4">
            {syncStatus.role === 'admin' && (
              <button
                type="button"
                onClick={() => setConnectedIpsOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs transition-colors hover:bg-emerald-100 cursor-pointer"
              >
                <Users size={13} />
                Connected IPs ({syncStatus.connectedClients?.length ?? 0})
              </button>
            )}
            <button
              type="button"
              onClick={() => setSyncModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-secondary cursor-pointer"
            >
              {syncStatus.role === 'admin' ? (
                <Server size={13} className="text-emerald-600" />
              ) : syncStatus.role === 'employee' && !syncStatus.adminOnline ? (
                <WifiOff size={13} className="text-amber-600" />
              ) : (
                <Wifi size={13} className="text-primary" />
              )}
              {syncStatus.role === 'admin'
                ? `Admin: ${syncStatus.localIps[0] ?? 'localhost'}:${syncStatus.port}`
                : syncStatus.role === 'employee'
                ? syncStatus.adminOnline
                  ? 'Admin Online'
                  : `Offline (${syncStatus.pendingCount} queued)`
                : 'Local Mode'}
            </button>
          </header>

          {/* Centered Google-style search hero (clean, no buttons below) */}
          <main className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 pb-20">
            <div className="flex w-full max-w-3xl flex-col items-center">
              {/* Logo & Title */}
              <div className="mb-8 flex flex-col items-center gap-2.5 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
                  <MapPin size={32} />
                </div>
                <h1 className="text-5xl font-extrabold tracking-tight text-foreground">
                  File<span className="text-primary">Map</span>
                </h1>
                <p className="text-base text-muted-foreground">
                  Search any physical file in your office by File Number or Name
                </p>
              </div>

              {/* Google-style Pill Search Bar (Large) */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setActiveTab('files');
                }}
                className="relative w-full"
              >
                <div className="flex w-full items-center overflow-hidden rounded-full border-2 border-slate-300 bg-card shadow-md transition-all focus-within:border-primary focus-within:shadow-lg">
                  <select
                    value={searchBy}
                    onChange={(e) =>
                      setSearchBy(
                        e.target.value as 'all' | 'fileCode' | 'title' | 'location' | 'person'
                      )
                    }
                    aria-label="Search by field"
                    className="h-16 shrink-0 cursor-pointer bg-slate-50 pl-5 pr-3 text-sm font-semibold text-foreground focus:outline-none"
                  >
                    <option value="all">All</option>
                    <option value="fileCode">File No.</option>
                    <option value="title">File Name</option>
                    <option value="location">Stored On</option>
                    <option value="person">Taken Out By</option>
                  </select>
                  <div className="h-8 w-px bg-slate-300" />
                  <div className="relative flex flex-1 items-center">
                    <Search
                      size={19}
                      className="pointer-events-none absolute left-4 text-muted-foreground"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        searchBy === 'fileCode'
                          ? 'Enter File Number (e.g., FIN-014)...'
                          : searchBy === 'title'
                          ? 'Enter File Name (e.g., GST Returns)...'
                          : searchBy === 'location'
                          ? 'Enter Room, Cupboard, or Shelf (e.g., RM-101)...'
                          : searchBy === 'person'
                          ? 'Enter person name (e.g., Priya)...'
                          : 'Search file number, name, stored on, or #tag...'
                      }
                      autoFocus
                      className="h-16 w-full bg-transparent pl-12 pr-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                  </div>
                  {hasHomeQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setFileNumberQuery('');
                        setSearchQuery('');
                      }}
                      className="mr-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <Button
                    type="submit"
                    className="mr-2.5 h-11 rounded-full px-7 text-base font-semibold"
                  >
                    Search
                  </Button>
                </div>

                {/* Live Quick Results under Search Bar */}
                {hasHomeQuery && (
                  <Card className="mt-2.5 overflow-hidden border-slate-300 shadow-lg">
                    {homeQuickResults.length === 0 ? (
                      <div className="px-4 py-5 text-center text-sm text-muted-foreground">
                        No matching files found.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-200">
                        {homeQuickResults.map((file) => (
                          <button
                            key={file.id}
                            type="button"
                            onClick={() => setFileModal({ open: true, existing: file })}
                            className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-slate-50 cursor-pointer"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              {file.fileCode && (
                                <span className="shrink-0 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                                  {file.fileCode}
                                </span>
                              )}
                              <span className="truncate text-sm font-semibold text-foreground">
                                {file.title}
                              </span>
                            </div>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {getLocationBreadcrumb(file.locationId, locationMap)}
                            </span>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setActiveTab('files')}
                          className="w-full bg-slate-50 px-4 py-2 text-center text-xs font-semibold text-primary hover:bg-slate-100 cursor-pointer"
                        >
                          View all results in table →
                        </button>
                      </div>
                    )}
                  </Card>
                )}
              </form>
            </div>
          </main>
        </div>
      ) : (
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-6 py-3.5">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            {/* Separate File Number Search */}
            <div className="relative flex w-52 items-center">
              <Hash
                size={15}
                className="pointer-events-none absolute left-3 text-primary"
              />
              <Input
                value={fileNumberQuery}
                onChange={(e) => setFileNumberQuery(e.target.value)}
                placeholder="File Number (FIN-014)"
                className="bg-slate-50 pl-8 pr-12 focus-visible:bg-card"
              />
              {fileNumberQuery && (
                <button
                  type="button"
                  onClick={() => setFileNumberQuery('')}
                  className="absolute right-2 rounded bg-slate-200 px-1.5 py-0.5 text-[10.5px] font-medium text-slate-600 hover:bg-slate-300 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* General Search (File Name, Stored On, Person, Tag) */}
            <div className="relative flex min-w-60 max-w-md flex-1 items-center">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 text-muted-foreground"
              />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search file name, stored on, person, or #tag..."
                className="bg-slate-50 pl-9 pr-14 focus-visible:bg-card"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 rounded bg-slate-200 px-1.5 py-0.5 text-[10.5px] font-medium text-slate-600 hover:bg-slate-300 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {data.files.length > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setBulkPlaceOpen(true)}
                title="Update Stored On for multiple file numbers at once"
              >
                <Layers size={15} className="text-primary" />
                Bulk Place
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={handleUploadExcel}
            >
              <FileSpreadsheet size={15} className="text-emerald-600" />
              Upload Excel
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocationModal({ open: true })}
            >
              <Plus size={15} />
              Add Place
            </Button>
            <Button
              type="button"
              onClick={() =>
                setFileModal({
                  open: true,
                  defaultLocationId: activeTab === 'map' ? selectedLocationId : null,
                })
              }
            >
              <Plus size={15} />
              Add File
            </Button>
          </div>
        </header>

        {activeTab === 'backup' ? (
          <BackupPage role={syncStatus.role} onNotify={showToast} />
        ) : activeTab === 'blueprint' ? (
          <OfficeBlueprint
            locations={data.locations}
            files={data.files}
            selectedLocationId={selectedLocationId}
            searchQuery={searchQuery}
            onSelectLocation={setSelectedLocationId}
            onUpdateLocationRect={handleUpdateLocationRect}
            onUpdateLocationOpenings={handleUpdateLocationOpenings}
            onAutoArrange={handleAutoArrangeBlueprint}
            onAddPlace={(type, parentId) =>
              setLocationModal({
                open: true,
                defaultType: type,
                defaultParentId: parentId ?? null,
              })
            }
            onEditLocation={(loc) => setLocationModal({ open: true, existing: loc })}
            onAddFileHere={(locId) =>
              setFileModal({ open: true, defaultLocationId: locId })
            }
            onEditFile={(file) => setFileModal({ open: true, existing: file })}
          />
        ) : activeTab !== 'map' ? (
          <section className="flex-1 overflow-y-auto p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight">
                  {activeTab === 'checked_out'
                    ? 'Files Currently Taken Out'
                    : 'All Office Files'}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {filteredFiles.length}{' '}
                  {filteredFiles.length === 1 ? 'file' : 'files'} shown
                  {fileNumberQuery ? ` with number "${fileNumberQuery}"` : ''}
                  {searchQuery ? ` matching "${searchQuery}"` : ''}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                {/* {data.files.length > 0 && (
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={handleSwapAllFileNamesAndNumbers}
                    title="Swap File Name and File Number for all files"
                  >
                    <ArrowLeftRight size={13} />
                    Swap Name ↔ Number
                  </Button>
                )} */}
                {activeTab === 'files' && (
                  <div className="inline-flex gap-1 rounded-lg bg-slate-200/80 p-1">
                    {(
                      [
                        ['all', 'All'],
                        ['unplaced', 'Not Placed'],
                        ['stored', 'In Place'],
                        ['checked_out', 'Taken Out'],
                        ['archived', 'Archived'],
                      ] as const
                    ).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setStatusFilter(val)}
                        className={cn(
                          'rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                          statusFilter === val
                            ? 'bg-card font-semibold text-foreground shadow-xs'
                            : 'text-slate-600 hover:text-foreground'
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'files' && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setPdfModal({ open: true, initialLocationId: null })}
                    title="Export room & cupboard file directory as PDF"
                  >
                    <FileDown size={14} className="text-primary" />
                    Export PDF
                  </Button>
                )}

                <div className="inline-flex gap-1 rounded-lg bg-slate-200/80 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    title="Table view"
                    className={cn(
                      'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                      viewMode === 'table'
                        ? 'bg-card font-semibold text-foreground shadow-xs'
                        : 'text-slate-600 hover:text-foreground'
                    )}
                  >
                    <List size={14} />
                    Table
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    title="Card view"
                    className={cn(
                      'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer',
                      viewMode === 'cards'
                        ? 'bg-card font-semibold text-foreground shadow-xs'
                        : 'text-slate-600 hover:text-foreground'
                    )}
                  >
                    <LayoutGrid size={14} />
                    Cards
                  </button>
                </div>
              </div>
            </div>

            {data.files.length === 0 && data.locations.length === 0 ? (
              <Card className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-4 border-dashed p-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Find Any Office File in Seconds</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Track <strong>File Name</strong>, <strong>File Number</strong>, and{' '}
                    <strong>Stored On</strong> in a local <code>.bson</code> file.
                  </p>
                </div>

                <div className="grid w-full grid-cols-3 gap-2.5 text-left">
                  <div className="rounded-lg border border-border bg-slate-50 p-3">
                    <div className="text-xs font-bold text-primary">1. Add Places</div>
                    <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                      Rooms, cabinets, shelves, or boxes.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-slate-50 p-3">
                    <div className="text-xs font-bold text-primary">2. Add Files</div>
                    <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                      Save File Name, File Number & Stored On.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-slate-50 p-3">
                    <div className="text-xs font-bold text-primary">3. Search</div>
                    <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                      Instantly see where any file is stored.
                    </p>
                  </div>
                </div>

                <div className="mt-1 flex flex-wrap justify-center gap-2.5">
                  <Button onClick={handleUploadExcel}>
                    <FileSpreadsheet size={15} />
                    Upload Excel
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setLocationModal({ open: true })}
                  >
                    <Plus size={15} />
                    Add First Place
                  </Button>
                  <Button variant="outline" onClick={handleLoadSample}>
                    <Sparkles size={15} />
                    Load Sample Office
                  </Button>
                </div>
              </Card>
            ) : filteredFiles.length === 0 ? (
              <Card className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 border-dashed p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No files match your search or filter.
                </p>
                {(searchQuery || fileNumberQuery) && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setFileNumberQuery('');
                      setStatusFilter('all');
                      setCategoryFilter('all');
                    }}
                  >
                    Reset Filters
                  </Button>
                )}
              </Card>
            ) : (
              <>
                {viewMode === 'table' ? (
                  renderFileTable(paginatedFiles)
                ) : (
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-3.5">
                    {paginatedFiles.map(renderFileCard)}
                  </div>
                )}
                <PaginationBar
                  totalItems={filteredFiles.length}
                  page={page}
                  pageSize={pageSize}
                  onPageChange={setPage}
                  onPageSizeChange={setPageSize}
                />
              </>
            )}
          </section>
        ) : (
          <section className="grid min-h-0 flex-1 grid-cols-[310px_1fr] overflow-hidden">
            <div className="flex flex-col overflow-y-auto border-r border-border bg-card">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
                <h3 className="text-sm font-bold">Office Map</h3>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => setLocationModal({ open: true })}
                >
                  <Plus size={13} />
                  New Room / Place
                </Button>
              </div>
              <LocationTree
                locations={data.locations}
                files={data.files}
                selectedLocationId={selectedLocationId}
                onSelectLocation={setSelectedLocationId}
                onAddChildLocation={(parentId) =>
                  setLocationModal({ open: true, defaultParentId: parentId })
                }
                onEditLocation={(loc) => setLocationModal({ open: true, existing: loc })}
              />
            </div>

            <div className="flex flex-col gap-5 overflow-y-auto p-6">
              {selectedLocation ? (
                <>
                  <Card className="flex flex-wrap items-start justify-between gap-4 p-5">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${selectedLocation.color}18` }}
                      >
                        <LocationIcon
                          type={selectedLocation.type}
                          size={22}
                          color={selectedLocation.color}
                        />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">
                          {getLocationBreadcrumb(selectedLocation.id, locationMap)}
                        </div>
                        <h2 className="text-xl font-bold">{selectedLocation.name}</h2>
                        {selectedLocation.notes && (
                          <p className="mt-1 text-xs text-slate-600">
                            {selectedLocation.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setPdfModal({
                            open: true,
                            initialLocationId: selectedLocation.id,
                          })
                        }
                        title={`Download PDF for ${selectedLocation.name}`}
                      >
                        <FileDown size={14} className="text-primary" />
                        PDF
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setLocationModal({
                            open: true,
                            defaultParentId: selectedLocation.id,
                          })
                        }
                      >
                        <Plus size={14} />
                        Add Inside
                      </Button>
                      <Button
                        size="sm"
                        onClick={() =>
                          setFileModal({
                            open: true,
                            defaultLocationId: selectedLocation.id,
                          })
                        }
                      >
                        <Plus size={14} />
                        Add File Here
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() =>
                          setLocationModal({ open: true, existing: selectedLocation })
                        }
                        title="Edit place"
                      >
                        <Edit2 size={14} />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDeleteLocation(selectedLocation)}
                        title="Delete place"
                        className="text-slate-400 hover:bg-red-50 hover:text-destructive"
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </Card>

                  <div>
                    <h4 className="mb-3 text-sm font-semibold text-slate-700">
                      Files stored on {selectedLocation.name} ({filesInSelectedLocation.length})
                    </h4>
                    {filesInSelectedLocation.length === 0 ? (
                      <Card className="flex flex-col items-center gap-3 border-dashed p-8 text-center">
                        <p className="text-sm text-muted-foreground">
                          No files stored here yet.
                        </p>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setFileModal({
                              open: true,
                              defaultLocationId: selectedLocation.id,
                            })
                          }
                        >
                          <Plus size={14} />
                          Add File Here
                        </Button>
                      </Card>
                    ) : (
                      <>
                        {renderFileTable(paginatedLocationFiles)}
                        <PaginationBar
                          totalItems={filesInSelectedLocation.length}
                          page={page}
                          pageSize={pageSize}
                          onPageChange={setPage}
                          onPageSizeChange={setPageSize}
                        />
                      </>
                    )}
                  </div>
                </>
              ) : (
                <Card className="mx-auto mt-8 flex max-w-md flex-col items-center gap-3 border-dashed p-8 text-center">
                  <h3 className="text-base font-bold">Select or Add an Office Place</h3>
                  <p className="text-xs text-muted-foreground">
                    Organize your office into Rooms, Cabinets, Shelves, Drawers, and Boxes.
                  </p>
                  <Button onClick={() => setLocationModal({ open: true })}>
                    <Plus size={15} />
                    Add First Place
                  </Button>
                </Card>
              )}
            </div>
          </section>
        )}
      </main>
      )}

      {locationModal.open && (
        <LocationModal
          existing={locationModal.existing}
          defaultParentId={locationModal.defaultParentId}
          defaultType={locationModal.defaultType}
          locations={data.locations}
          onSave={handleSaveLocation}
          onClose={() => setLocationModal({ open: false })}
        />
      )}

      {fileModal.open && (
        <FileModal
          existing={fileModal.existing}
          defaultLocationId={fileModal.defaultLocationId}
          locations={data.locations}
          onSave={handleSaveFile}
          onClose={() => setFileModal({ open: false })}
        />
      )}

      {checkoutFile && (
        <CheckoutModal
          file={checkoutFile}
          onConfirm={handleCheckoutConfirm}
          onClose={() => setCheckoutFile(null)}
        />
      )}

      {excelModalOpen && (
        <ExcelImportModal
          locations={data.locations}
          existingFileCodes={existingFileCodes}
          onConfirm={handleConfirmExcelImport}
          onNotify={showToast}
          onClose={() => setExcelModalOpen(false)}
        />
      )}

      {bulkPlaceOpen && (
        <BulkPlaceModal
          files={data.files}
          locations={data.locations}
          onConfirm={handleBulkPlaceConfirm}
          onClose={() => setBulkPlaceOpen(false)}
        />
      )}

      {pdfModal.open && (
        <PdfExportModal
          locations={data.locations}
          files={data.files}
          initialLocationId={pdfModal.initialLocationId}
          onNotify={showToast}
          onClose={() => setPdfModal({ open: false })}
        />
      )}

      {syncModalOpen && (
        <SyncModal
          status={syncStatus}
          onSaveConfig={handleSaveSyncConfig}
          onDownloadFromAdmin={handleDownloadFromAdmin}
          onSyncNow={handleSyncNow}
          onClose={() => setSyncModalOpen(false)}
        />
      )}

      {connectedIpsOpen && (
        <Dialog open onOpenChange={(open) => !open && setConnectedIpsOpen(false)}>
          <DialogContent className="max-w-md" onClose={() => setConnectedIpsOpen(false)}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Users size={18} className="text-emerald-600" />
                Connected Employee IPs ({syncStatus.connectedClients?.length ?? 0})
              </DialogTitle>
              <DialogDescription>
                All employee devices that have connected to this Admin server.
              </DialogDescription>
            </DialogHeader>

            {(syncStatus.connectedClients ?? []).length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                No employee PCs connected yet. Share your IP:{' '}
                <strong className="text-foreground">
                  {syncStatus.localIps[0] ?? 'localhost'}:{syncStatus.port}
                </strong>
              </div>
            ) : (
              <div className="flex max-h-72 flex-col gap-2 overflow-y-auto">
                {(syncStatus.connectedClients ?? []).map((client) => (
                  <div
                    key={client.ip}
                    className="flex items-center justify-between rounded-xl border border-border bg-slate-50 px-3 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-bold text-foreground">{client.ip}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {client.lastAction}
                      </div>
                    </div>
                    <Badge variant="success">
                      {new Date(client.lastSeenAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Badge>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 flex justify-end">
              <Button size="sm" onClick={() => setConnectedIpsOpen(false)}>
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {customizeHomeOpen && (
        <Dialog open onOpenChange={(open) => !open && setCustomizeHomeOpen(false)}>
          <DialogContent className="max-w-md" onClose={() => setCustomizeHomeOpen(false)}>
            <DialogHeader>
              <DialogTitle>Customize Home Buttons</DialogTitle>
              <DialogDescription>
                Show, hide, or reorder the shortcut buttons shown below search. Saved
                automatically on this PC.
              </DialogDescription>
            </DialogHeader>

            <div className="flex max-h-80 flex-col gap-1.5 overflow-y-auto pr-1">
              {homeButtons.map((b, idx) => {
                const cfg = homeButtonConfig[b.id];
                return (
                  <div
                    key={b.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border bg-slate-50 px-3 py-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={cn(
                          'flex h-7 w-7 items-center justify-center rounded-lg',
                          cfg.iconBg
                        )}
                      >
                        {cfg.icon}
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {cfg.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        disabled={idx === 0}
                        onClick={() => moveHomeButton(idx, -1)}
                        className="h-7 w-7"
                        title="Move up"
                      >
                        <ArrowUp size={13} />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        disabled={idx === homeButtons.length - 1}
                        onClick={() => moveHomeButton(idx, 1)}
                        className="h-7 w-7"
                        title="Move down"
                      >
                        <ArrowDown size={13} />
                      </Button>
                      <Switch
                        checked={b.visible}
                        onCheckedChange={() => toggleHomeButton(b.id)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setHomeButtons(DEFAULT_HOME_BUTTONS)}
              >
                Reset Default
              </Button>
              <Button type="button" size="sm" onClick={() => setCustomizeHomeOpen(false)}>
                Done
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {toast && (
        <div className="fixed bottom-5 right-6 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          <CheckCircle2 size={15} className="text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
