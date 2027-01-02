export type LocationType = 'room' | 'cabinet' | 'shelf' | 'drawer' | 'box' | 'desk';

export type FileStatus = 'stored' | 'checked_out' | 'archived';

export type WallSide = 'top' | 'bottom' | 'left' | 'right';

export interface RoomOpening {
  id: string;
  kind: 'door' | 'window';
  wall: WallSide;
  position: number; // 0 to 100 (% along the wall)
  width: number;
}

export interface BlueprintRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface OfficeLocation {
  id: string;
  name: string;
  type: LocationType;
  parentId: string | null;
  code: string;
  color: string;
  notes: string;
  blueprint?: BlueprintRect;
  openings?: RoomOpening[];
  createdAt: string;
  updatedAt: string;
}

export interface OfficeFile {
  id: string;
  sno?: string;
  title: string;
  fileCode: string;
  category: string;
  locationId: string | null;
  roomId?: string | null;
  roomName?: string;
  locationName?: string;
  locationPath?: string;
  positionDetail: string;
  status: FileStatus;
  checkedOutTo: string;
  checkedOutAt: string | null;
  tags: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface FileMapData {
  version: number;
  updatedAt: string;
  locations: OfficeLocation[];
  files: OfficeFile[];
}

export interface SingleBsonInfo {
  filePath: string;
  sizeBytes: number;
  exists: boolean;
  lastModified: string | null;
}

export interface StorageInfo {
  folderPath: string;
  blueprint: SingleBsonInfo;
  files: SingleBsonInfo;
}

export interface BsonTransferResult {
  canceled?: boolean;
  filePath?: string;
  target?: 'blueprint' | 'files';
  locations?: OfficeLocation[];
  files?: OfficeFile[];
}

export interface ExcelImportRow {
  sno: string;
  title: string;
  fileCode: string;
}

export interface ExcelImportResult {
  canceled?: boolean;
  filePath?: string;
  fileName?: string;
  rows?: ExcelImportRow[];
  error?: string;
}

export type SyncRole = 'standalone' | 'admin' | 'employee';

export interface SyncConfig {
  role: SyncRole;
  adminIp: string;
  port: number;
}

export interface AppSettings {
  autoStartOnBoot: boolean;
  runInBackground: boolean;
}

export interface BackupDestination {
  id: string;
  name: string;
  path: string;
  assignedTo?: string;
  assignedIp?: string;
  isDefault?: boolean;
}

export interface BackupItem {
  id: string;
  name: string;
  sourcePath: string;
  kind: 'file' | 'folder';
  destinationId?: string | null;
  ownerDeviceId?: string;
  ownerIp?: string;
  lastAttemptAt?: string | null;
  retryRequestedAt?: string | null;
  backedUp: boolean;
  lastBackedUpAt: string | null;
  backupTargetPath: string | null;
  lastError: string | null;
}

export interface BackupData {
  destinationPath: string;
  destinations?: BackupDestination[];
  items: BackupItem[];
}

export type BackupFileStepStatus = 'active' | 'done' | 'skipped' | 'failed';

export interface BackupFileProgressItem {
  name: string;
  status: BackupFileStepStatus;
  percent: number;
  sizeBytes: number;
  bytesDone: number;
  error?: string;
}

export interface BackupProgress {
  itemId: string;
  itemName: string;
  mode: 'upload' | 'download' | 'backup';
  doneFiles: number;
  totalFiles: number;
  percent: number;
  currentFile?: string;
  currentFilePercent?: number;
  currentFileBytesDone?: number;
  currentFileTotalBytes?: number;
  failedFiles?: number;
  skippedFiles?: number;
  bytesDone?: number;
  totalBytes?: number;
  phase?: 'scanning' | 'checking' | 'transferring' | 'finalizing';
  recentFiles?: BackupFileProgressItem[];
}

export interface BackupFolderEntry {
  name: string;
  relativePath: string;
  kind: 'file' | 'folder';
  sizeBytes: number;
  modifiedAt: string | null;
}

export interface BackupBrowseResult {
  ok: boolean;
  itemName?: string;
  subPath?: string;
  entries?: BackupFolderEntry[];
  source?: 'backup' | 'source';
  error?: string;
}

export interface BackupZipRequest {
  mode: 'all' | 'item' | 'entry';
  destinationId?: string | null;
  itemId?: string;
  subPath?: string;
}

export interface BackupZipResult {
  ok: boolean;
  canceled?: boolean;
  savedPath?: string;
  fileCount?: number;
  error?: string;
}

export interface BackupReportFileEntry {
  itemId: string;
  itemName: string;
  itemKind: 'file' | 'folder';
  relativePath: string;
  fileName: string;
  sizeBytes: number;
  modifiedAt: string;
  monthKey: string; // Local "YYYY-MM"
  lastBackedUpAt: string | null;
  source: 'backup' | 'source';
}

export interface BackupReportFilesResult {
  ok: boolean;
  files?: BackupReportFileEntry[];
  error?: string;
}

export type BackupPdfGroupMode = 'month' | 'updated';
export type BackupPdfPeriod = 'all' | 'today' | '7d' | '30d' | 'month';

export interface BackupPdfOptions {
  groupBy: BackupPdfGroupMode;
  period: BackupPdfPeriod;
  selectedMonth?: string; // "YYYY-MM" when period === 'month'
  itemId?: string | 'all';
  includeSummaryTable: boolean;
}

export type SyncOperation =
  | { id: string; timestamp: string; type: 'upsert_file'; file: OfficeFile }
  | { id: string; timestamp: string; type: 'delete_file'; fileId: string }
  | { id: string; timestamp: string; type: 'upsert_location'; location: OfficeLocation }
  | { id: string; timestamp: string; type: 'delete_location'; locationId: string }
  | { id: string; timestamp: string; type: 'replace_files'; files: OfficeFile[] }
  | { id: string; timestamp: string; type: 'replace_blueprint'; locations: OfficeLocation[] }
  | { id: string; timestamp: string; type: 'replace_backup'; backup: BackupData }
  | { id: string; timestamp: string; type: 'upsert_backup_item'; item: BackupItem }
  | { id: string; timestamp: string; type: 'delete_backup_item'; itemId: string };

export interface ConnectedClient {
  ip: string;
  lastSeenAt: string;
  lastAction: string;
}

export interface SyncStatus {
  role: SyncRole;
  adminIp: string;
  port: number;
  serverRunning: boolean;
  localIps: string[];
  adminOnline: boolean;
  pendingCount: number;
  lastSyncedAt: string | null;
  lastError: string | null;
  connectedClients?: ConnectedClient[];
}

export interface PdfExportOptions {
  scope: 'all' | 'room' | 'location';
  roomId?: string | null;
  locationId?: string | null;
  sortBy: 'title' | 'fileCode';
  includeUnassigned: boolean;
  includeEmpty: boolean;
  pageBreakPerRoom: boolean;
  pageBreakPerCupboard?: boolean;
  groupByLetter?: boolean;
}

export interface PdfLabelItem {
  mainText: string;
  title?: string;
  subtitle?: string;
}

export type PdfLabelPerPage = 1 | 2 | 4 | 8 | 12;

export interface PdfLabelsOptions {
  labels: PdfLabelItem[];
  perPage: PdfLabelPerPage;
  showCutLines: boolean;
  title?: string;
  suggestedFileName?: string;
}

export interface PdfExportResult {
  ok: boolean;
  canceled?: boolean;
  filePath?: string;
  fileCount?: number;
  error?: string;
}

export interface FileMapApi {
  loadData: () => Promise<FileMapData>;
  saveBlueprint: (locations: OfficeLocation[]) => Promise<StorageInfo>;
  saveFiles: (files: OfficeFile[]) => Promise<StorageInfo>;
  exportBson: (target: 'blueprint' | 'files') => Promise<BsonTransferResult>;
  importBson: (target: 'blueprint' | 'files') => Promise<BsonTransferResult>;
  importExcel: () => Promise<ExcelImportResult>;
  downloadSampleExcel: () => Promise<{ canceled?: boolean; filePath?: string }>;
  exportPdf: (options: PdfExportOptions) => Promise<PdfExportResult>;
  exportLabelsPdf: (options: PdfLabelsOptions) => Promise<PdfExportResult>;
  openPdfFile: (filePath: string) => Promise<void>;
  getStorageInfo: () => Promise<StorageInfo>;
  openDataFolder: () => Promise<void>;
  getSyncStatus: () => Promise<SyncStatus>;
  setSyncConfig: (config: SyncConfig) => Promise<SyncStatus>;
  getAppSettings: () => Promise<AppSettings>;
  setAppSettings: (settings: AppSettings) => Promise<AppSettings>;
  getDeviceId: () => Promise<string>;
  downloadFromAdmin: () => Promise<{ ok: boolean; error?: string; data?: FileMapData }>;
  syncNow: () => Promise<{ ok: boolean; syncedCount: number; error?: string; data?: FileMapData }>;
  onDataUpdated: (cb: (data: FileMapData) => void) => () => void;
  onSyncStatusChanged: (cb: (status: SyncStatus) => void) => () => void;
  loadBackupData: () => Promise<BackupData>;
  selectBackupDestination: () => Promise<BackupData>;
  addBackupDestination: (meta: {
    name: string;
    assignedTo?: string;
    assignedIp?: string;
    isDefault?: boolean;
  }) => Promise<{ data: BackupData; canceled?: boolean; added?: BackupDestination }>;
  updateBackupDestination: (dest: BackupDestination) => Promise<BackupData>;
  changeBackupDestinationPath: (destId: string) => Promise<BackupData>;
  removeBackupDestination: (destId: string) => Promise<BackupData>;
  setDefaultBackupDestination: (destId: string) => Promise<BackupData>;
  assignBackupItemDestination: (
    itemId: string,
    destinationId: string | null
  ) => Promise<BackupData>;
  addBackupFiles: (destinationId?: string | null) => Promise<BackupData>;
  addBackupFolders: (destinationId?: string | null) => Promise<BackupData>;
  removeBackupItem: (id: string) => Promise<BackupData>;
  runBackupItem: (id: string) => Promise<{ data: BackupData; ok: boolean; error?: string }>;
  runBackupAll: () => Promise<{ data: BackupData; successCount: number; failCount: number }>;
  restartBackupItem: (id: string) => Promise<{
    data: BackupData;
    ok: boolean;
    remoteQueued?: boolean;
    error?: string;
  }>;
  restartAllPendingBackups: () => Promise<{
    data: BackupData;
    startedCount: number;
    remoteQueuedCount: number;
  }>;
  downloadBackupItem: (id: string) => Promise<{ ok: boolean; canceled?: boolean; savedPath?: string; error?: string }>;
  browseBackupFolder: (id: string, subPath?: string) => Promise<BackupBrowseResult>;
  downloadBackupEntry: (
    id: string,
    relativePath: string,
    kind: 'file' | 'folder'
  ) => Promise<{ ok: boolean; canceled?: boolean; savedPath?: string; error?: string }>;
  downloadBackupZip: (req: BackupZipRequest) => Promise<BackupZipResult>;
  openBackupDestination: (destId?: string) => Promise<void>;
  getBackupReportFiles: () => Promise<BackupReportFilesResult>;
  exportBackupPdf: (options: BackupPdfOptions) => Promise<PdfExportResult>;
  onBackupUpdated: (cb: (backup: BackupData) => void) => () => void;
  onBackupProgress: (cb: (progress: BackupProgress | null) => void) => () => void;
}

declare global {
  interface Window {
    fileMapApi: FileMapApi;
  }
}
