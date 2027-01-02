import { ipcRenderer, contextBridge } from 'electron'
import type {
  AppSettings,
  BackupData,
  BackupDestination,
  BackupPdfOptions,
  BackupProgress,
  BackupZipRequest,
  FileMapApi,
  FileMapData,
  OfficeFile,
  OfficeLocation,
  PdfExportOptions,
  PdfLabelsOptions,
  SyncConfig,
  SyncStatus,
} from '../src/types'

const fileMapApi: FileMapApi = {
  loadData: () => ipcRenderer.invoke('filemap:load'),
  saveBlueprint: (locations: OfficeLocation[]) =>
    ipcRenderer.invoke('filemap:save-blueprint', locations),
  saveFiles: (files: OfficeFile[]) => ipcRenderer.invoke('filemap:save-files', files),
  exportBson: (target: 'blueprint' | 'files') =>
    ipcRenderer.invoke('filemap:export-bson', target),
  importBson: (target: 'blueprint' | 'files') =>
    ipcRenderer.invoke('filemap:import-bson', target),
  importExcel: () => ipcRenderer.invoke('filemap:import-excel'),
  downloadSampleExcel: () => ipcRenderer.invoke('filemap:download-sample-excel'),
  exportPdf: (options: PdfExportOptions) =>
    ipcRenderer.invoke('filemap:export-pdf', options),
  exportLabelsPdf: (options: PdfLabelsOptions) =>
    ipcRenderer.invoke('filemap:export-labels-pdf', options),
  openPdfFile: (filePath: string) => ipcRenderer.invoke('filemap:open-pdf', filePath),
  getStorageInfo: () => ipcRenderer.invoke('filemap:storage-info'),
  openDataFolder: () => ipcRenderer.invoke('filemap:open-data-folder'),
  getSyncStatus: () => ipcRenderer.invoke('filemap:sync-status'),
  setSyncConfig: (config: SyncConfig) =>
    ipcRenderer.invoke('filemap:set-sync-config', config),
  getAppSettings: () => ipcRenderer.invoke('filemap:get-app-settings'),
  setAppSettings: (settings: AppSettings) =>
    ipcRenderer.invoke('filemap:set-app-settings', settings),
  getDeviceId: () => ipcRenderer.invoke('filemap:get-device-id'),
  downloadFromAdmin: () => ipcRenderer.invoke('filemap:download-from-admin'),
  syncNow: () => ipcRenderer.invoke('filemap:sync-now'),
  onDataUpdated: (cb: (data: FileMapData) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, data: FileMapData) => cb(data)
    ipcRenderer.on('filemap:data-updated', listener)
    return () => ipcRenderer.off('filemap:data-updated', listener)
  },
  onSyncStatusChanged: (cb: (status: SyncStatus) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, status: SyncStatus) =>
      cb(status)
    ipcRenderer.on('filemap:sync-status-changed', listener)
    return () => ipcRenderer.off('filemap:sync-status-changed', listener)
  },
  loadBackupData: () => ipcRenderer.invoke('filemap:backup-load'),
  selectBackupDestination: () => ipcRenderer.invoke('filemap:backup-select-dest'),
  addBackupDestination: (meta: {
    name: string
    assignedTo?: string
    assignedIp?: string
    isDefault?: boolean
  }) => ipcRenderer.invoke('filemap:backup-add-dest', meta),
  updateBackupDestination: (dest: BackupDestination) =>
    ipcRenderer.invoke('filemap:backup-update-dest', dest),
  changeBackupDestinationPath: (destId: string) =>
    ipcRenderer.invoke('filemap:backup-change-dest-path', destId),
  removeBackupDestination: (destId: string) =>
    ipcRenderer.invoke('filemap:backup-remove-dest', destId),
  setDefaultBackupDestination: (destId: string) =>
    ipcRenderer.invoke('filemap:backup-set-default-dest', destId),
  assignBackupItemDestination: (itemId: string, destinationId: string | null) =>
    ipcRenderer.invoke('filemap:backup-assign-item-dest', itemId, destinationId),
  addBackupFiles: (destinationId?: string | null) =>
    ipcRenderer.invoke('filemap:backup-add-files', destinationId),
  addBackupFolders: (destinationId?: string | null) =>
    ipcRenderer.invoke('filemap:backup-add-folders', destinationId),
  removeBackupItem: (id: string) => ipcRenderer.invoke('filemap:backup-remove-item', id),
  runBackupItem: (id: string) => ipcRenderer.invoke('filemap:backup-run-item', id),
  runBackupAll: () => ipcRenderer.invoke('filemap:backup-run-all'),
  restartBackupItem: (id: string) => ipcRenderer.invoke('filemap:backup-restart-item', id),
  restartAllPendingBackups: () =>
    ipcRenderer.invoke('filemap:backup-restart-all-pending'),
  downloadBackupItem: (id: string) =>
    ipcRenderer.invoke('filemap:backup-download-item', id),
  browseBackupFolder: (id: string, subPath = '') =>
    ipcRenderer.invoke('filemap:backup-browse', id, subPath),
  downloadBackupEntry: (id: string, relativePath: string, kind: 'file' | 'folder') =>
    ipcRenderer.invoke('filemap:backup-download-entry', id, relativePath, kind),
  downloadBackupZip: (req: BackupZipRequest) =>
    ipcRenderer.invoke('filemap:backup-download-zip', req),
  openBackupDestination: (destId?: string) =>
    ipcRenderer.invoke('filemap:backup-open-dest', destId),
  getBackupReportFiles: () => ipcRenderer.invoke('filemap:backup-report-files'),
  exportBackupPdf: (options: BackupPdfOptions) =>
    ipcRenderer.invoke('filemap:backup-export-pdf', options),
  onBackupUpdated: (cb: (backup: BackupData) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, backup: BackupData) =>
      cb(backup)
    ipcRenderer.on('filemap:backup-updated', listener)
    return () => ipcRenderer.off('filemap:backup-updated', listener)
  },
  onBackupProgress: (cb: (progress: BackupProgress | null) => void) => {
    const listener = (
      _event: Electron.IpcRendererEvent,
      progress: BackupProgress | null
    ) => cb(progress)
    ipcRenderer.on('filemap:backup-progress', listener)
    return () => ipcRenderer.off('filemap:backup-progress', listener)
  },
}

contextBridge.exposeInMainWorld('fileMapApi', fileMapApi)

contextBridge.exposeInMainWorld('ipcRenderer', {
  on(...args: Parameters<typeof ipcRenderer.on>) {
    const [channel, listener] = args
    return ipcRenderer.on(channel, (event, ...args) => listener(event, ...args))
  },
  off(...args: Parameters<typeof ipcRenderer.off>) {
    const [channel, ...omit] = args
    return ipcRenderer.off(channel, ...omit)
  },
  send(...args: Parameters<typeof ipcRenderer.send>) {
    const [channel, ...omit] = args
    return ipcRenderer.send(channel, ...omit)
  },
  invoke(...args: Parameters<typeof ipcRenderer.invoke>) {
    const [channel, ...omit] = args
    return ipcRenderer.invoke(channel, ...omit)
  },
})
