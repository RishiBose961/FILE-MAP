"use strict";
const electron = require("electron");
const fileMapApi = {
  loadData: () => electron.ipcRenderer.invoke("filemap:load"),
  saveBlueprint: (locations) => electron.ipcRenderer.invoke("filemap:save-blueprint", locations),
  saveFiles: (files) => electron.ipcRenderer.invoke("filemap:save-files", files),
  exportBson: (target) => electron.ipcRenderer.invoke("filemap:export-bson", target),
  importBson: (target) => electron.ipcRenderer.invoke("filemap:import-bson", target),
  importExcel: () => electron.ipcRenderer.invoke("filemap:import-excel"),
  downloadSampleExcel: () => electron.ipcRenderer.invoke("filemap:download-sample-excel"),
  exportPdf: (options) => electron.ipcRenderer.invoke("filemap:export-pdf", options),
  exportLabelsPdf: (options) => electron.ipcRenderer.invoke("filemap:export-labels-pdf", options),
  openPdfFile: (filePath) => electron.ipcRenderer.invoke("filemap:open-pdf", filePath),
  getStorageInfo: () => electron.ipcRenderer.invoke("filemap:storage-info"),
  openDataFolder: () => electron.ipcRenderer.invoke("filemap:open-data-folder"),
  getSyncStatus: () => electron.ipcRenderer.invoke("filemap:sync-status"),
  setSyncConfig: (config) => electron.ipcRenderer.invoke("filemap:set-sync-config", config),
  getAppSettings: () => electron.ipcRenderer.invoke("filemap:get-app-settings"),
  setAppSettings: (settings) => electron.ipcRenderer.invoke("filemap:set-app-settings", settings),
  getDeviceId: () => electron.ipcRenderer.invoke("filemap:get-device-id"),
  downloadFromAdmin: () => electron.ipcRenderer.invoke("filemap:download-from-admin"),
  syncNow: () => electron.ipcRenderer.invoke("filemap:sync-now"),
  onDataUpdated: (cb) => {
    const listener = (_event, data) => cb(data);
    electron.ipcRenderer.on("filemap:data-updated", listener);
    return () => electron.ipcRenderer.off("filemap:data-updated", listener);
  },
  onSyncStatusChanged: (cb) => {
    const listener = (_event, status) => cb(status);
    electron.ipcRenderer.on("filemap:sync-status-changed", listener);
    return () => electron.ipcRenderer.off("filemap:sync-status-changed", listener);
  },
  loadBackupData: () => electron.ipcRenderer.invoke("filemap:backup-load"),
  selectBackupDestination: () => electron.ipcRenderer.invoke("filemap:backup-select-dest"),
  addBackupDestination: (meta) => electron.ipcRenderer.invoke("filemap:backup-add-dest", meta),
  updateBackupDestination: (dest) => electron.ipcRenderer.invoke("filemap:backup-update-dest", dest),
  changeBackupDestinationPath: (destId) => electron.ipcRenderer.invoke("filemap:backup-change-dest-path", destId),
  removeBackupDestination: (destId) => electron.ipcRenderer.invoke("filemap:backup-remove-dest", destId),
  setDefaultBackupDestination: (destId) => electron.ipcRenderer.invoke("filemap:backup-set-default-dest", destId),
  assignBackupItemDestination: (itemId, destinationId) => electron.ipcRenderer.invoke("filemap:backup-assign-item-dest", itemId, destinationId),
  addBackupFiles: (destinationId) => electron.ipcRenderer.invoke("filemap:backup-add-files", destinationId),
  addBackupFolders: (destinationId) => electron.ipcRenderer.invoke("filemap:backup-add-folders", destinationId),
  removeBackupItem: (id) => electron.ipcRenderer.invoke("filemap:backup-remove-item", id),
  runBackupItem: (id) => electron.ipcRenderer.invoke("filemap:backup-run-item", id),
  runBackupAll: () => electron.ipcRenderer.invoke("filemap:backup-run-all"),
  downloadBackupItem: (id) => electron.ipcRenderer.invoke("filemap:backup-download-item", id),
  browseBackupFolder: (id, subPath = "") => electron.ipcRenderer.invoke("filemap:backup-browse", id, subPath),
  downloadBackupEntry: (id, relativePath, kind) => electron.ipcRenderer.invoke("filemap:backup-download-entry", id, relativePath, kind),
  downloadBackupZip: (req) => electron.ipcRenderer.invoke("filemap:backup-download-zip", req),
  openBackupDestination: (destId) => electron.ipcRenderer.invoke("filemap:backup-open-dest", destId),
  getBackupReportFiles: () => electron.ipcRenderer.invoke("filemap:backup-report-files"),
  exportBackupPdf: (options) => electron.ipcRenderer.invoke("filemap:backup-export-pdf", options),
  onBackupUpdated: (cb) => {
    const listener = (_event, backup) => cb(backup);
    electron.ipcRenderer.on("filemap:backup-updated", listener);
    return () => electron.ipcRenderer.off("filemap:backup-updated", listener);
  },
  onBackupProgress: (cb) => {
    const listener = (_event, progress) => cb(progress);
    electron.ipcRenderer.on("filemap:backup-progress", listener);
    return () => electron.ipcRenderer.off("filemap:backup-progress", listener);
  }
};
electron.contextBridge.exposeInMainWorld("fileMapApi", fileMapApi);
electron.contextBridge.exposeInMainWorld("ipcRenderer", {
  on(...args) {
    const [channel, listener] = args;
    return electron.ipcRenderer.on(channel, (event, ...args2) => listener(event, ...args2));
  },
  off(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.off(channel, ...omit);
  },
  send(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.send(channel, ...omit);
  },
  invoke(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.invoke(channel, ...omit);
  }
});
