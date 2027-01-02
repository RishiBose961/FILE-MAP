import { app, BrowserWindow, dialog, ipcMain, Menu, nativeImage, shell, Tray } from 'electron';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as XLSX from 'xlsx';
import { BsonStore } from './bsonStore';
import type {
  AppSettings,
  BackupDestination,
  BackupItem,
  BackupPdfOptions,
  BackupProgress,
  BackupZipRequest,
  ExcelImportRow,
  OfficeFile,
  OfficeLocation,
  PdfExportOptions,
  PdfLabelsOptions,
  SyncConfig,
} from '../src/types';
import {
  getNormalizedDestinations,
  resolveBackupDestination,
} from '../src/utils/backupDestHelper';
import { buildBackupReportPlan } from '../src/utils/backupPdfHelper';
import { buildPdfDirectoryPlan } from '../src/utils/pdfTreeHelper';
import {
  generateBackupReportPdf,
  generateDirectoryPdf,
  generateLabelsPdf,
} from './pdfGenerator';
import { createBackupZipFile } from './zipBuilder';
import {
  collectBackupReportFiles,
  collectBackupZipEntries,
  copyBackupPathWithProgress,
  listBackupDirectoryEntries,
  normalizePosixSubPath,
  resolveItemBackupRootOnDisk,
  resolveSafePath,
  SyncManager,
} from './syncManager';

const __dirname = path.dirname(fileURLToPath(import.meta.url))

process.env.APP_ROOT = path.join(__dirname, '..')

export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let win: BrowserWindow | null = null
let tray: Tray | null = null
let store: BsonStore | null = null
let syncManager: SyncManager | null = null
let appSettings: AppSettings = { autoStartOnBoot: false, runInBackground: true }
let isQuitting = false
let progressClearTimer: ReturnType<typeof setTimeout> | null = null

function emitBackupProgress(progress: BackupProgress | null) {
  if (progressClearTimer) {
    clearTimeout(progressClearTimer)
    progressClearTimer = null
  }
  win?.webContents.send('filemap:backup-progress', progress)
}

function scheduleClearBackupProgress(delayMs = 1200) {
  if (progressClearTimer) {
    clearTimeout(progressClearTimer)
  }
  progressClearTimer = setTimeout(() => {
    progressClearTimer = null
    win?.webContents.send('filemap:backup-progress', null)
  }, delayMs)
}

function getStore(): BsonStore {
  if (!store) {
    store = new BsonStore(app.getPath('userData'))
  }
  return store
}

function getSyncManager(): SyncManager {
  if (!syncManager) {
    syncManager = new SyncManager(getStore(), {
      onDataUpdated: (data) => {
        win?.webContents.send('filemap:data-updated', data)
      },
      onBackupUpdated: (backup) => {
        win?.webContents.send('filemap:backup-updated', backup)
      },
      onBackupProgress: (progress) => {
        emitBackupProgress(progress)
      },
      onStatusChanged: (status) => {
        win?.webContents.send('filemap:sync-status-changed', status)
      },
    })
  }
  return syncManager
}

function registerIpcHandlers() {
  ipcMain.handle('filemap:load', async () => {
    return getStore().load()
  })

  ipcMain.handle('filemap:save-blueprint', async (_event, locations: OfficeLocation[]) => {
    const info = await getStore().saveBlueprint(locations)
    await getSyncManager().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: new Date().toISOString(),
      type: 'replace_blueprint',
      locations,
    })
    return info
  })

  ipcMain.handle('filemap:save-files', async (_event, files: OfficeFile[]) => {
    const info = await getStore().saveFiles(files)
    await getSyncManager().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: new Date().toISOString(),
      type: 'replace_files',
      files,
    })
    return info
  })

  ipcMain.handle('filemap:sync-status', async () => {
    return getSyncManager().getStatus()
  })

  ipcMain.handle('filemap:set-sync-config', async (_event, config: SyncConfig) => {
    return getSyncManager().setConfig(config)
  })

  ipcMain.handle('filemap:download-from-admin', async () => {
    return getSyncManager().downloadFromAdmin()
  })

  ipcMain.handle('filemap:sync-now', async () => {
    return getSyncManager().syncNow()
  })

  ipcMain.handle('filemap:get-app-settings', async () => {
    return appSettings
  })

  ipcMain.handle('filemap:get-device-id', async () => {
    return getStore().getDeviceId()
  })

  ipcMain.handle('filemap:set-app-settings', async (_event, next: AppSettings) => {
    appSettings = {
      autoStartOnBoot: Boolean(next.autoStartOnBoot),
      runInBackground: Boolean(next.runInBackground),
    }
    await getStore().saveAppSettings(appSettings)
    applyAutoStart(appSettings.autoStartOnBoot)
    updateTrayMenu()
    return appSettings
  })

  // ---------------- File & Folder Backup Handlers ----------------
  ipcMain.handle('filemap:backup-load', async () => {
    return getStore().loadBackupData()
  })

  ipcMain.handle('filemap:backup-select-dest', async () => {
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.OpenDialogOptions = {
      title: 'Select Backup Location Folder',
      properties: ['openDirectory', 'createDirectory'],
    }
    const result = targetWin
      ? await dialog.showOpenDialog(targetWin, options)
      : await dialog.showOpenDialog(options)
    const current = await getStore().loadBackupData()
    if (result.canceled || result.filePaths.length === 0) {
      return current
    }
    const selectedPath = result.filePaths[0]
    const existingDests = getNormalizedDestinations(current)
    let nextDests: BackupDestination[]
    if (existingDests.length === 0) {
      nextDests = [
        {
          id: `dest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          name: path.basename(selectedPath) || 'Default Location',
          path: selectedPath,
          isDefault: true,
        },
      ]
    } else {
      const defIdx = existingDests.findIndex((d) => d.isDefault)
      const targetIdx = defIdx >= 0 ? defIdx : 0
      nextDests = existingDests.map((d, idx) =>
        idx === targetIdx ? { ...d, path: selectedPath } : d
      )
    }
    const next = { ...current, destinationPath: selectedPath, destinations: nextDests }
    await getStore().saveBackupData(next)
    return next
  })

  ipcMain.handle(
    'filemap:backup-add-dest',
    async (
      _event,
      meta: { name: string; assignedTo?: string; assignedIp?: string; isDefault?: boolean }
    ) => {
      const targetWin = win ?? BrowserWindow.getFocusedWindow()
      const options: Electron.OpenDialogOptions = {
        title: `Select Folder for "${meta.name?.trim() || 'New Backup Location'}"`,
        properties: ['openDirectory', 'createDirectory'],
      }
      const result = targetWin
        ? await dialog.showOpenDialog(targetWin, options)
        : await dialog.showOpenDialog(options)
      const current = await getStore().loadBackupData()
      if (result.canceled || result.filePaths.length === 0) {
        return { data: current, canceled: true }
      }
      const selectedPath = result.filePaths[0]
      const existingDests = getNormalizedDestinations(current)
      const makeDefault = existingDests.length === 0 || Boolean(meta.isDefault)
      const added: BackupDestination = {
        id: `dest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        name: meta.name?.trim() || path.basename(selectedPath) || 'Backup Location',
        path: selectedPath,
        assignedTo: meta.assignedTo?.trim() || undefined,
        assignedIp: meta.assignedIp?.trim() || undefined,
        isDefault: makeDefault,
      }
      const nextDests = makeDefault
        ? [...existingDests.map((d) => ({ ...d, isDefault: false })), added]
        : [...existingDests, added]
      const defaultPath = nextDests.find((d) => d.isDefault)?.path || selectedPath
      const next = { ...current, destinationPath: defaultPath, destinations: nextDests }
      await getStore().saveBackupData(next)
      return { data: next, added }
    }
  )

  ipcMain.handle('filemap:backup-update-dest', async (_event, updated: BackupDestination) => {
    const current = await getStore().loadBackupData()
    const existingDests = getNormalizedDestinations(current)
    const nextDests = existingDests.map((d) => {
      if (d.id === updated.id) {
        return {
          ...d,
          name: updated.name.trim() || d.name,
          assignedTo: updated.assignedTo?.trim() || undefined,
          assignedIp: updated.assignedIp?.trim() || undefined,
          isDefault: updated.isDefault ? true : d.isDefault,
        }
      }
      return updated.isDefault ? { ...d, isDefault: false } : d
    })
    const defaultPath = nextDests.find((d) => d.isDefault)?.path || ''
    const next = { ...current, destinationPath: defaultPath, destinations: nextDests }
    await getStore().saveBackupData(next)
    return next
  })

  ipcMain.handle('filemap:backup-change-dest-path', async (_event, destId: string) => {
    const current = await getStore().loadBackupData()
    const existingDests = getNormalizedDestinations(current)
    const target = existingDests.find((d) => d.id === destId)
    if (!target) return current
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.OpenDialogOptions = {
      title: `Choose New Folder for "${target.name}"`,
      properties: ['openDirectory', 'createDirectory'],
    }
    const result = targetWin
      ? await dialog.showOpenDialog(targetWin, options)
      : await dialog.showOpenDialog(options)
    if (result.canceled || result.filePaths.length === 0) {
      return current
    }
    const newPath = result.filePaths[0]
    const nextDests = existingDests.map((d) =>
      d.id === destId ? { ...d, path: newPath } : d
    )
    const defaultPath = nextDests.find((d) => d.isDefault)?.path || ''
    const next = { ...current, destinationPath: defaultPath, destinations: nextDests }
    await getStore().saveBackupData(next)
    return next
  })

  ipcMain.handle('filemap:backup-remove-dest', async (_event, destId: string) => {
    const current = await getStore().loadBackupData()
    const remaining = getNormalizedDestinations(current).filter((d) => d.id !== destId)
    const nextDests =
      remaining.length > 0 && !remaining.some((d) => d.isDefault)
        ? remaining.map((d, idx) => ({ ...d, isDefault: idx === 0 }))
        : remaining
    const defaultPath = nextDests.find((d) => d.isDefault)?.path || ''
    const items = current.items.map((item) =>
      item.destinationId === destId ? { ...item, destinationId: null } : item
    )
    const next = { ...current, destinationPath: defaultPath, destinations: nextDests, items }
    await getStore().saveBackupData(next)
    return next
  })

  ipcMain.handle('filemap:backup-set-default-dest', async (_event, destId: string) => {
    const current = await getStore().loadBackupData()
    const nextDests = getNormalizedDestinations(current).map((d) => ({
      ...d,
      isDefault: d.id === destId,
    }))
    const defaultPath = nextDests.find((d) => d.isDefault)?.path || ''
    const next = { ...current, destinationPath: defaultPath, destinations: nextDests }
    await getStore().saveBackupData(next)
    return next
  })

  ipcMain.handle(
    'filemap:backup-assign-item-dest',
    async (_event, itemId: string, destinationId: string | null) => {
      let updatedItem: BackupItem | undefined
      const next = await getStore().mutateBackupData((current) => ({
        ...current,
        items: current.items.map((item) => {
          if (item.id !== itemId) return item
          updatedItem = { ...item, destinationId: destinationId || null }
          return updatedItem
        }),
      }))
      if (updatedItem) {
        await getSyncManager().enqueueOperation({
          id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString(),
          type: 'upsert_backup_item',
          item: updatedItem,
        })
      }
      return next
    }
  )

  ipcMain.handle('filemap:backup-add-files', async (_event, destinationId?: string | null) => {
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.OpenDialogOptions = {
      title: 'Select Files to Backup',
      properties: ['openFile', 'multiSelections'],
    }
    const result = targetWin
      ? await dialog.showOpenDialog(targetWin, options)
      : await dialog.showOpenDialog(options)
    const current = await getStore().loadBackupData()
    if (result.canceled || result.filePaths.length === 0) {
      return current
    }
    const syncStatus = await getSyncManager().getStatus()
    const myDeviceId = await getStore().getDeviceId()
    const myIp = syncStatus.localIps?.[0] || undefined
    const chosenDest = resolveBackupDestination(current, { destinationId })
    const canAutoBackup = syncStatus.role !== 'employee' && Boolean(chosenDest?.path)
    const existingPaths = new Set(current.items.map((i) => i.sourcePath))
    const rawAdded: BackupItem[] = result.filePaths
      .filter((p) => !existingPaths.has(p))
      .map((p) => ({
        id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        name: path.basename(p),
        sourcePath: p,
        kind: 'file',
        destinationId: chosenDest?.id ?? null,
        ownerDeviceId: myDeviceId,
        ownerIp: myIp,
        lastAttemptAt: new Date().toISOString(),
        backedUp: false,
        lastBackedUpAt: null,
        backupTargetPath: null,
        lastError: null,
      }))
    const added: BackupItem[] = []
    if (canAutoBackup && chosenDest?.path) {
      try {
        for (const item of rawAdded) {
          added.push(await performSingleBackup(item, chosenDest.path))
        }
      } finally {
        scheduleClearBackupProgress(1200)
      }
    } else {
      added.push(...rawAdded)
    }
    const next = await getStore().mutateBackupData((latest) => {
      const latestIds = new Set(latest.items.map((i) => i.id))
      return {
        ...latest,
        items: [...latest.items, ...added.filter((a) => !latestIds.has(a.id))],
      }
    })
    if (added.length > 0) {
      await getSyncManager().refreshBackupWatchers()
      for (const item of added) {
        await getSyncManager().enqueueOperation({
          id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString(),
          type: 'upsert_backup_item',
          item,
        })
      }
    }
    return next
  })

  ipcMain.handle('filemap:backup-add-folders', async (_event, destinationId?: string | null) => {
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.OpenDialogOptions = {
      title: 'Select Folders to Backup',
      properties: ['openDirectory', 'multiSelections'],
    }
    const result = targetWin
      ? await dialog.showOpenDialog(targetWin, options)
      : await dialog.showOpenDialog(options)
    const current = await getStore().loadBackupData()
    if (result.canceled || result.filePaths.length === 0) {
      return current
    }
    const syncStatus = await getSyncManager().getStatus()
    const myDeviceId = await getStore().getDeviceId()
    const myIp = syncStatus.localIps?.[0] || undefined
    const chosenDest = resolveBackupDestination(current, { destinationId })
    const canAutoBackup = syncStatus.role !== 'employee' && Boolean(chosenDest?.path)
    const existingPaths = new Set(current.items.map((i) => i.sourcePath))
    const rawAdded: BackupItem[] = result.filePaths
      .filter((p) => !existingPaths.has(p))
      .map((p) => ({
        id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        name: path.basename(p),
        sourcePath: p,
        kind: 'folder',
        destinationId: chosenDest?.id ?? null,
        ownerDeviceId: myDeviceId,
        ownerIp: myIp,
        lastAttemptAt: new Date().toISOString(),
        backedUp: false,
        lastBackedUpAt: null,
        backupTargetPath: null,
        lastError: null,
      }))
    const added: BackupItem[] = []
    if (canAutoBackup && chosenDest?.path) {
      try {
        for (const item of rawAdded) {
          added.push(await performSingleBackup(item, chosenDest.path))
        }
      } finally {
        scheduleClearBackupProgress(1200)
      }
    } else {
      added.push(...rawAdded)
    }
    const next = await getStore().mutateBackupData((latest) => {
      const latestIds = new Set(latest.items.map((i) => i.id))
      return {
        ...latest,
        items: [...latest.items, ...added.filter((a) => !latestIds.has(a.id))],
      }
    })
    if (added.length > 0) {
      await getSyncManager().refreshBackupWatchers()
      for (const item of added) {
        await getSyncManager().enqueueOperation({
          id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString(),
          type: 'upsert_backup_item',
          item,
        })
      }
    }
    return next
  })

  ipcMain.handle('filemap:backup-remove-item', async (_event, id: string) => {
    const next = await getStore().mutateBackupData((latest) => ({
      ...latest,
      items: latest.items.filter((i) => i.id !== id),
    }))
    await getSyncManager().refreshBackupWatchers()
    await getSyncManager().enqueueOperation({
      id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      type: 'delete_backup_item',
      itemId: id,
    })
    return next
  })

  const performSingleBackup = async (item: BackupItem, destinationPath: string): Promise<BackupItem> => {
    if (!destinationPath) {
      return { ...item, backedUp: false, lastError: 'Please select a backup location first.' }
    }
    const targetPath = path.join(destinationPath, item.name)
    if (!existsSync(item.sourcePath)) {
      if (existsSync(targetPath)) {
        return {
          ...item,
          backedUp: true,
          lastBackedUpAt: item.lastBackedUpAt ?? new Date().toISOString(),
          backupTargetPath: targetPath,
          lastError: null,
        }
      }
      return {
        ...item,
        backedUp: item.backedUp,
        lastError:
          'Waiting for Employee PC to upload this file (keep Employee app open & connected).',
      }
    }
    try {
      await fs.mkdir(destinationPath, { recursive: true })
      const res = await copyBackupPathWithProgress({
        srcPath: item.sourcePath,
        destPath: targetPath,
        itemId: item.id,
        itemName: item.name,
        mode: 'backup',
        onProgress: (p) => emitBackupProgress(p),
      })
      const copiedAny = res.copiedFiles > 0 || res.skippedFiles > 0 || res.totalFiles === 0
      const nowIso = new Date().toISOString()
      return {
        ...item,
        backedUp: res.ok,
        lastAttemptAt: nowIso,
        retryRequestedAt: null,
        lastBackedUpAt: copiedAny ? nowIso : item.lastBackedUpAt,
        backupTargetPath: copiedAny ? targetPath : item.backupTargetPath,
        lastError: res.errorSummary,
      }
    } catch (err) {
      return {
        ...item,
        backedUp: false,
        lastError: err instanceof Error ? err.message : 'Backup failed',
      }
    }
  }

  ipcMain.handle('filemap:backup-run-item', async (_event, id: string) => {
    const syncStatus = await getSyncManager().getStatus()
    if (syncStatus.role === 'employee') {
      return getSyncManager().forceUploadItem(id)
    }

    const current = await getStore().loadBackupData()
    const targetItem = current.items.find((i) => i.id === id)
    let updatedItem: BackupItem | undefined
    if (targetItem) {
      try {
        const dest = resolveBackupDestination(current, { item: targetItem })
        const res = await performSingleBackup(targetItem, dest?.path || '')
        updatedItem = { ...res, destinationId: dest?.id ?? targetItem.destinationId ?? null }
      } finally {
        scheduleClearBackupProgress(1200)
      }
    }
    const next = updatedItem
      ? await getStore().mutateBackupData((latest) => ({
          ...latest,
          items: latest.items.map((item) => (item.id === id ? updatedItem! : item)),
        }))
      : current
    return {
      data: next,
      ok: Boolean(updatedItem?.backedUp),
      error: updatedItem?.lastError ?? undefined,
    }
  })

  ipcMain.handle('filemap:backup-run-all', async () => {
    const current = await getStore().loadBackupData()
    let successCount = 0
    let failCount = 0
    const updatedById = new Map<string, BackupItem>()
    try {
      for (const item of current.items) {
        const dest = resolveBackupDestination(current, { item })
        const res = await performSingleBackup(item, dest?.path || '')
        const updated = { ...res, destinationId: dest?.id ?? item.destinationId ?? null }
        if (updated.backedUp) successCount += 1
        else failCount += 1
        updatedById.set(item.id, updated)
      }
    } finally {
      scheduleClearBackupProgress(1200)
    }
    const next = await getStore().mutateBackupData((latest) => ({
      ...latest,
      items: latest.items.map((item) => updatedById.get(item.id) ?? item),
    }))
    return { data: next, successCount, failCount }
  })

  ipcMain.handle('filemap:backup-restart-item', async (_event, id: string) => {
    const syncStatus = await getSyncManager().getStatus()
    if (syncStatus.role === 'employee') {
      return getSyncManager().forceUploadItem(id)
    }

    const current = await getStore().loadBackupData()
    const targetItem = current.items.find((i) => i.id === id)
    if (!targetItem) {
      return { data: current, ok: false, error: 'Backup item not found.' }
    }

    // If source file/folder is on this PC, run local backup immediately
    if (existsSync(targetItem.sourcePath)) {
      const dest = resolveBackupDestination(current, { item: targetItem })
      let updatedItem: BackupItem
      try {
        const res = await performSingleBackup(targetItem, dest?.path || '')
        updatedItem = { ...res, destinationId: dest?.id ?? targetItem.destinationId ?? null }
      } finally {
        scheduleClearBackupProgress(1200)
      }
      const next = await getStore().mutateBackupData((latest) => ({
        ...latest,
        items: latest.items.map((item) => (item.id === id ? updatedItem : item)),
      }))
      return {
        data: next,
        ok: updatedItem.backedUp,
        error: updatedItem.lastError ?? undefined,
      }
    }

    // Otherwise it belongs to an Employee PC — signal remote restart so it resumes immediately when online
    const nowIso = new Date().toISOString()
    getSyncManager().requestRemoteRetry(targetItem)
    const next = await getStore().mutateBackupData((latest) => ({
      ...latest,
      items: latest.items.map((item) =>
        item.id === id
          ? {
              ...item,
              retryRequestedAt: nowIso,
              lastAttemptAt: nowIso,
              lastError: 'Restart requested by Admin — waiting for Employee PC to resume...',
            }
          : item
      ),
    }))
    return { data: next, ok: true, remoteQueued: true }
  })

  ipcMain.handle('filemap:backup-restart-all-pending', async () => {
    const syncStatus = await getSyncManager().getStatus()
    if (syncStatus.role === 'employee') {
      return getSyncManager().retryAllPendingBackups()
    }

    const current = await getStore().loadBackupData()
    const pendingItems = current.items.filter((i) => !i.backedUp || Boolean(i.lastError))
    let startedCount = 0
    let remoteQueuedCount = 0
    const updatedById = new Map<string, BackupItem>()
    const nowIso = new Date().toISOString()

    try {
      for (const item of pendingItems) {
        if (existsSync(item.sourcePath)) {
          const dest = resolveBackupDestination(current, { item })
          const res = await performSingleBackup(item, dest?.path || '')
          updatedById.set(item.id, {
            ...res,
            destinationId: dest?.id ?? item.destinationId ?? null,
          })
          startedCount += 1
        } else {
          getSyncManager().requestRemoteRetry(item)
          updatedById.set(item.id, {
            ...item,
            retryRequestedAt: nowIso,
            lastAttemptAt: nowIso,
            lastError: 'Restart requested by Admin — waiting for Employee PC to resume...',
          })
          remoteQueuedCount += 1
        }
      }
    } finally {
      scheduleClearBackupProgress(1200)
    }

    const next = await getStore().mutateBackupData((latest) => ({
      ...latest,
      items: latest.items.map((item) => updatedById.get(item.id) ?? item),
    }))
    return { data: next, startedCount, remoteQueuedCount }
  })

  ipcMain.handle('filemap:backup-download-item', async (_event, id: string) => {
    const current = await getStore().loadBackupData()
    const item = current.items.find((i) => i.id === id)
    if (!item) {
      return { ok: false, error: 'Backup item not found.' }
    }

    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.OpenDialogOptions = {
      title: `Save "${item.name}" To Folder`,
      properties: ['openDirectory', 'createDirectory'],
    }
    const result = targetWin
      ? await dialog.showOpenDialog(targetWin, options)
      : await dialog.showOpenDialog(options)
    if (result.canceled || result.filePaths.length === 0) {
      return { ok: false, canceled: true }
    }
    const saveDir = result.filePaths[0]
    const syncStatus = await getSyncManager().getStatus()

    if (syncStatus.role === 'employee') {
      return getSyncManager().downloadBackupItemFromAdmin(item, saveDir)
    }

    // Admin / Standalone: copy from item's resolved backup destination (or sourcePath fallback)
    const root = resolveItemBackupRootOnDisk(current, item)
    if (!root) {
      return { ok: false, error: 'Backed up file or folder not found on disk.' }
    }
    const srcPath = root.path

    try {
      const targetPath = path.join(saveDir, item.name)
      const res = await copyBackupPathWithProgress({
        srcPath,
        destPath: targetPath,
        itemId: item.id,
        itemName: item.name,
        mode: 'download',
        onProgress: (p) => emitBackupProgress(p),
      })
      return {
        ok: res.ok,
        savedPath: targetPath,
        error: res.errorSummary ?? undefined,
      }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Download failed',
      }
    } finally {
      scheduleClearBackupProgress(1200)
    }
  })

  ipcMain.handle('filemap:backup-browse', async (_event, id: string, rawSubPath = '') => {
    const current = await getStore().loadBackupData()
    const item = current.items.find((i) => i.id === id)
    if (!item) {
      return { ok: false, error: 'Backup item not found.' }
    }
    if (item.kind !== 'folder') {
      return { ok: false, error: 'Only folders can be opened.' }
    }
    const syncStatus = await getSyncManager().getStatus()
    if (syncStatus.role === 'employee') {
      return getSyncManager().browseBackupFolderFromAdmin(item, rawSubPath)
    }

    const root = resolveItemBackupRootOnDisk(current, item)
    if (!root) {
      return { ok: false, error: 'Backed up folder not found on disk.' }
    }
    try {
      const listed = await listBackupDirectoryEntries(root.path, rawSubPath)
      return {
        ok: true,
        itemName: item.name,
        subPath: listed.subPath,
        entries: listed.entries,
        source: root.source,
      }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to open folder.',
      }
    }
  })

  ipcMain.handle(
    'filemap:backup-download-entry',
    async (_event, id: string, rawRelativePath: string, kind: 'file' | 'folder') => {
      const current = await getStore().loadBackupData()
      const item = current.items.find((i) => i.id === id)
      if (!item) {
        return { ok: false, error: 'Backup item not found.' }
      }
      const relPath = normalizePosixSubPath(rawRelativePath)
      if (!relPath || relPath.split('/').some((seg) => seg === '..')) {
        return { ok: false, error: 'Invalid file or folder path.' }
      }
      const entryName = relPath.split('/').pop() ?? item.name
      const targetWin = win ?? BrowserWindow.getFocusedWindow()

      let saveTarget = ''
      if (kind === 'file') {
        const options: Electron.SaveDialogOptions = {
          title: `Save "${entryName}"`,
          defaultPath: entryName,
        }
        const result = targetWin
          ? await dialog.showSaveDialog(targetWin, options)
          : await dialog.showSaveDialog(options)
        if (result.canceled || !result.filePath) {
          return { ok: false, canceled: true }
        }
        saveTarget = result.filePath
      } else {
        const options: Electron.OpenDialogOptions = {
          title: `Save "${entryName}" To Folder`,
          properties: ['openDirectory', 'createDirectory'],
        }
        const result = targetWin
          ? await dialog.showOpenDialog(targetWin, options)
          : await dialog.showOpenDialog(options)
        if (result.canceled || result.filePaths.length === 0) {
          return { ok: false, canceled: true }
        }
        saveTarget = result.filePaths[0]
      }

      const syncStatus = await getSyncManager().getStatus()
      if (syncStatus.role === 'employee') {
        return getSyncManager().downloadBackupEntryFromAdmin(item, relPath, kind, saveTarget)
      }

      const root = resolveItemBackupRootOnDisk(current, item)
      if (!root) {
        return { ok: false, error: 'Backed up folder not found on disk.' }
      }
      const srcPath = resolveSafePath(root.path, relPath)
      if (!srcPath || !existsSync(srcPath)) {
        return { ok: false, error: 'Selected file or folder not found on disk.' }
      }

      try {
        const destPath = kind === 'file' ? saveTarget : path.join(saveTarget, entryName)
        const res = await copyBackupPathWithProgress({
          srcPath,
          destPath,
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          onProgress: (p) => emitBackupProgress(p),
        })
        return {
          ok: res.ok,
          savedPath: destPath,
          error: res.errorSummary ?? undefined,
        }
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Download failed',
        }
      } finally {
        scheduleClearBackupProgress(1200)
      }
    }
  )

  ipcMain.handle('filemap:backup-download-zip', async (_event, zipReq: BackupZipRequest) => {
    const current = await getStore().loadBackupData()
    const syncStatus = await getSyncManager().getStatus()

    // Compute smart default zip filename & label
    const dateTag = new Date().toISOString().slice(0, 10)
    const sanitizeSlug = (s: string) => s.replace(/[<>:"/\\|?*]+/g, '-').trim().slice(0, 60)

    let defaultFileName = `filemap-all-backups-${dateTag}.zip`
    let label = 'All Backups'
    if (zipReq.mode === 'entry' && zipReq.itemId && zipReq.subPath) {
      const subName = normalizePosixSubPath(zipReq.subPath).split('/').filter(Boolean).pop() || 'folder'
      defaultFileName = `${sanitizeSlug(subName) || 'folder'}.zip`
      label = subName
    } else if (zipReq.mode === 'item' && zipReq.itemId) {
      const item = current.items.find((i) => i.id === zipReq.itemId)
      if (!item) return { ok: false, error: 'Backup item not found.' }
      defaultFileName = `${sanitizeSlug(item.name) || 'backup'}.zip`
      label = item.name
    } else if (zipReq.destinationId && zipReq.destinationId !== 'all') {
      const dest = getNormalizedDestinations(current).find((d) => d.id === zipReq.destinationId)
      if (dest) {
        defaultFileName = `filemap-${sanitizeSlug(dest.name).toLowerCase()}-backups-${dateTag}.zip`
        label = `${dest.name} Backups`
      }
    }

    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const dialogOpts: Electron.SaveDialogOptions = {
      title: `Save "${label}" as ZIP`,
      defaultPath: defaultFileName,
      filters: [{ name: 'ZIP Archive', extensions: ['zip'] }],
    }
    const result = targetWin
      ? await dialog.showSaveDialog(targetWin, dialogOpts)
      : await dialog.showSaveDialog(dialogOpts)
    if (result.canceled || !result.filePath) {
      return { ok: false, canceled: true }
    }

    if (syncStatus.role === 'employee') {
      return getSyncManager().downloadBackupZipFromAdmin(zipReq, result.filePath, label)
    }

    try {
      emitBackupProgress({
        itemId: zipReq.itemId || '__zip__',
        itemName: defaultFileName,
        mode: 'download',
        doneFiles: 0,
        totalFiles: 0,
        percent: 0,
        phase: 'scanning',
        currentFile: 'Collecting files for ZIP...',
      })

      const bundle = await collectBackupZipEntries(current, zipReq)
      if (bundle.files.length === 0 && bundle.emptyDirs.length === 0) {
        return { ok: false, error: 'No backed up files found to include in ZIP.' }
      }

      const zipRes = await createBackupZipFile({
        files: bundle.files,
        emptyDirs: bundle.emptyDirs,
        outputPath: result.filePath,
        itemId: zipReq.itemId || '__zip__',
        itemName: defaultFileName,
        onProgress: (p) => emitBackupProgress(p),
      })

      return {
        ok: zipRes.ok,
        savedPath: result.filePath,
        fileCount: zipRes.fileCount,
        error: zipRes.errorSummary ?? undefined,
      }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to create ZIP file',
      }
    } finally {
      scheduleClearBackupProgress(1200)
    }
  })

  ipcMain.handle('filemap:backup-open-dest', async (_event, destId?: string) => {
    const current = await getStore().loadBackupData()
    const dest = resolveBackupDestination(current, { destinationId: destId })
    if (dest?.path) {
      await shell.openPath(dest.path)
    } else if (current.destinationPath) {
      await shell.openPath(current.destinationPath)
    }
  })

  ipcMain.handle('filemap:backup-report-files', async () => {
    const syncStatus = await getSyncManager().getStatus()
    if (syncStatus.role === 'employee') {
      return getSyncManager().getBackupReportFilesFromAdmin()
    }
    try {
      const current = await getStore().loadBackupData()
      const files = await collectBackupReportFiles(current)
      return { ok: true, files }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to scan backup files',
      }
    }
  })

  ipcMain.handle('filemap:backup-export-pdf', async (_event, options: BackupPdfOptions) => {
    try {
      const backup = await getStore().loadBackupData()
      const syncStatus = await getSyncManager().getStatus()
      let reportFiles = []
      if (syncStatus.role === 'employee') {
        const res = await getSyncManager().getBackupReportFilesFromAdmin()
        if (!res.ok) {
          return { ok: false, error: res.error ?? 'Could not load backup files from Admin' }
        }
        reportFiles = res.files ?? []
      } else {
        reportFiles = await collectBackupReportFiles(backup)
      }

      const selectedItemName =
        options.itemId && options.itemId !== 'all'
          ? backup.items.find((i) => i.id === options.itemId)?.name
          : undefined
      const plan = buildBackupReportPlan(reportFiles, options, selectedItemName)

      const targetWin = win ?? BrowserWindow.getFocusedWindow()
      const dialogOptions: Electron.SaveDialogOptions = {
        title: 'Save Backup Files Report as PDF',
        defaultPath: plan.suggestedFileName,
        filters: [{ name: 'PDF Document', extensions: ['pdf'] }],
      }
      const result = targetWin
        ? await dialog.showSaveDialog(targetWin, dialogOptions)
        : await dialog.showSaveDialog(dialogOptions)
      if (result.canceled || !result.filePath) {
        return { ok: false, canceled: true }
      }

      const { fileCount } = await generateBackupReportPdf(
        backup,
        reportFiles,
        options,
        result.filePath
      )
      return { ok: true, filePath: result.filePath, fileCount }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to generate backup PDF',
      }
    }
  })

  ipcMain.handle('filemap:storage-info', async () => {
    return getStore().getStorageInfo()
  })

  ipcMain.handle('filemap:open-data-folder', async () => {
    const filePath = getStore().getFilesPath()
    shell.showItemInFolder(filePath)
  })

  ipcMain.handle('filemap:export-bson', async (_event, target: 'blueprint' | 'files') => {
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const prefix = target === 'blueprint' ? 'blueprint' : 'files'
    const options: Electron.SaveDialogOptions = {
      title: `Export ${target === 'blueprint' ? 'Blueprint' : 'Files'} as BSON`,
      defaultPath: `${prefix}-${new Date().toISOString().slice(0, 10)}.bson`,
      filters: [{ name: 'BSON Database', extensions: ['bson'] }],
    }
    const result = targetWin
      ? await dialog.showSaveDialog(targetWin, options)
      : await dialog.showSaveDialog(options)
    if (result.canceled || !result.filePath) {
      return { canceled: true }
    }
    await getStore().exportToFile(target, result.filePath)
    return { canceled: false, target, filePath: result.filePath }
  })

  ipcMain.handle('filemap:import-bson', async (_event, target: 'blueprint' | 'files') => {
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.OpenDialogOptions = {
      title: `Import ${target === 'blueprint' ? 'Blueprint' : 'Files'} BSON`,
      properties: ['openFile'],
      filters: [{ name: 'BSON Database', extensions: ['bson'] }],
    }
    const result = targetWin
      ? await dialog.showOpenDialog(targetWin, options)
      : await dialog.showOpenDialog(options)
    if (result.canceled || result.filePaths.length === 0) {
      return { canceled: true }
    }
    const imported = await getStore().importFromFile(target, result.filePaths[0])
    return {
      canceled: false,
      target,
      filePath: result.filePaths[0],
      locations: imported.locations,
      files: imported.files,
    }
  })

  ipcMain.handle('filemap:download-sample-excel', async () => {
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.SaveDialogOptions = {
      title: 'Save Sample Excel Template',
      defaultPath: 'filemap-sample.xlsx',
      filters: [{ name: 'Excel Workbook', extensions: ['xlsx'] }],
    }
    const result = targetWin
      ? await dialog.showSaveDialog(targetWin, options)
      : await dialog.showSaveDialog(options)
    if (result.canceled || !result.filePath) {
      return { canceled: true }
    }

    const sampleRows = [
      { sno: 1, filename: 'GST Returns FY 2025-26', 'file number': 'FIN-014' },
      { sno: 2, filename: 'Vendor Invoices Q3', 'file number': 'VND-089' },
      { sno: 3, filename: 'Employee Offer Letters & NDAs', 'file number': 'HR-021' },
    ]
    const worksheet = XLSX.utils.json_to_sheet(sampleRows)
    worksheet['!cols'] = [{ wch: 8 }, { wch: 36 }, { wch: 16 }]
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Files')
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' }) as Buffer
    await fs.writeFile(result.filePath, buffer)

    return { canceled: false, filePath: result.filePath }
  })

  ipcMain.handle('filemap:export-pdf', async (_event, options: PdfExportOptions) => {
    try {
      const data = await getStore().load()
      const plan = buildPdfDirectoryPlan(data.locations, data.files, options)
      const targetWin = win ?? BrowserWindow.getFocusedWindow()
      const dialogOptions: Electron.SaveDialogOptions = {
        title: 'Save File Directory as PDF',
        defaultPath: plan.suggestedFileName,
        filters: [{ name: 'PDF Document', extensions: ['pdf'] }],
      }
      const result = targetWin
        ? await dialog.showSaveDialog(targetWin, dialogOptions)
        : await dialog.showSaveDialog(dialogOptions)
      if (result.canceled || !result.filePath) {
        return { ok: false, canceled: true }
      }
      const { fileCount } = await generateDirectoryPdf(
        data.locations,
        data.files,
        options,
        result.filePath
      )
      return { ok: true, filePath: result.filePath, fileCount }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to generate PDF',
      }
    }
  })

  ipcMain.handle('filemap:export-labels-pdf', async (_event, options: PdfLabelsOptions) => {
    try {
      if (!options.labels || options.labels.length === 0) {
        return { ok: false, error: 'Please add at least one label to print.' }
      }
      const dateTag = new Date().toISOString().slice(0, 10)
      const defaultName = options.suggestedFileName || `filemap-labels-${dateTag}.pdf`
      const targetWin = win ?? BrowserWindow.getFocusedWindow()
      const dialogOptions: Electron.SaveDialogOptions = {
        title: 'Save Cupboard / Drawer Labels as PDF',
        defaultPath: defaultName,
        filters: [{ name: 'PDF Document', extensions: ['pdf'] }],
      }
      const result = targetWin
        ? await dialog.showSaveDialog(targetWin, dialogOptions)
        : await dialog.showSaveDialog(dialogOptions)
      if (result.canceled || !result.filePath) {
        return { ok: false, canceled: true }
      }
      const { labelCount } = await generateLabelsPdf(options, result.filePath)
      return { ok: true, filePath: result.filePath, fileCount: labelCount }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to generate labels PDF',
      }
    }
  })

  ipcMain.handle('filemap:open-pdf', async (_event, filePath: string) => {
    if (filePath && existsSync(filePath)) {
      await shell.openPath(filePath)
    }
  })

  ipcMain.handle('filemap:import-excel', async () => {
    const targetWin = win ?? BrowserWindow.getFocusedWindow()
    const options: Electron.OpenDialogOptions = {
      title: 'Upload Excel / CSV File List',
      properties: ['openFile'],
      filters: [
        { name: 'Excel & CSV Files', extensions: ['xlsx', 'xls', 'csv'] },
      ],
    }
    const result = targetWin
      ? await dialog.showOpenDialog(targetWin, options)
      : await dialog.showOpenDialog(options)
    if (result.canceled || result.filePaths.length === 0) {
      return { canceled: true }
    }

    const filePath = result.filePaths[0]
    try {
      const buffer = await fs.readFile(filePath)
      const workbook = XLSX.read(buffer, { type: 'buffer' })
      const firstSheetName = workbook.SheetNames[0]
      if (!firstSheetName) {
        return { canceled: false, filePath, error: 'Excel file has no sheets.' }
      }
      const sheet = workbook.Sheets[firstSheetName]
      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
        defval: '',
      })

      const normalizeKey = (k: string) =>
        k.toLowerCase().replace(/[\s._-]+/g, '')

      const rows: ExcelImportRow[] = []

      for (const raw of rawRows) {
        const entries = Object.entries(raw)
        let sno = ''
        let title = ''
        let fileCode = ''

        for (const [k, v] of entries) {
          const nk = normalizeKey(k)
          const val = String(v ?? '').trim()
          if (!sno && ['sno', 'slno', 'srno', 'serial', 'serialno', 'serialnumber'].includes(nk)) {
            sno = val
          } else if (
            !fileCode &&
            ['filenumber', 'fileno', 'filecode', 'filenum', 'fnum', 'fno', 'docno', 'number', 'code', 'ref', 'refno'].includes(nk)
          ) {
            fileCode = val
          } else if (
            !title &&
            ['filename', 'name', 'title', 'particulars', 'subject', 'description', 'details', 'document', 'documentname', 'file'].includes(nk)
          ) {
            title = val
          }
        }

        // Positional fallback only for columns not already matched by header
        if (!title && entries.length >= 2) {
          const unusedVals = entries
            .map(([, v]) => String(v ?? '').trim())
            .filter((val) => val !== sno && val !== fileCode)
          if (!sno && !fileCode && entries.length >= 3) {
            sno = unusedVals[0] ?? ''
            title = unusedVals[1] ?? ''
            fileCode = unusedVals[2] ?? ''
          } else if (unusedVals.length > 0) {
            title = unusedVals[0]
            if (!fileCode && unusedVals.length > 1) {
              fileCode = unusedVals[1]
            }
          }
        }

        if (title || fileCode) {
          rows.push({
            sno,
            title: title || `File ${fileCode}`,
            fileCode: fileCode.toUpperCase(),
          })
        }
      }

      return {
        canceled: false,
        filePath,
        fileName: path.basename(filePath),
        rows,
      }
    } catch (err) {
      return {
        canceled: false,
        filePath,
        error: err instanceof Error ? err.message : 'Failed to read Excel file',
      }
    }
  })
}

function applyAutoStart(enabled: boolean) {
  try {
    app.setLoginItemSettings({
      openAtLogin: enabled,
      path: process.execPath,
      args: enabled ? ['--hidden'] : [],
    })
  } catch (err) {
    console.error('Failed to update login item settings:', err)
  }
}

function createTrayIcon() {
  const size = 16
  const buf = Buffer.alloc(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4
      const isBorder = x === 0 || y === 0 || x === size - 1 || y === size - 1
      const isCenter = x >= 5 && x <= 10 && y >= 5 && y <= 10
      if (isBorder) {
        // Dark indigo border (#3730a3)
        buf[idx] = 55
        buf[idx + 1] = 48
        buf[idx + 2] = 163
        buf[idx + 3] = 255
      } else if (isCenter) {
        // Crisp white inner square
        buf[idx] = 255
        buf[idx + 1] = 255
        buf[idx + 2] = 255
        buf[idx + 3] = 255
      } else {
        // Indigo fill (#4f46e5)
        buf[idx] = 79
        buf[idx + 1] = 70
        buf[idx + 2] = 229
        buf[idx + 3] = 255
      }
    }
  }
  return nativeImage.createFromBitmap(buf, { width: size, height: size })
}

function updateTrayMenu() {
  if (!tray) return
  const showApp = () => {
    if (!win) {
      createWindow(false)
    } else {
      if (!win.isMaximized()) {
        win.maximize()
      }
      win.show()
      win.focus()
    }
  }

  const contextMenu = Menu.buildFromTemplate([
    { label: 'Open FileMap', click: showApp },
    {
      label: 'Start on System Boot',
      type: 'checkbox',
      checked: appSettings.autoStartOnBoot,
      click: async (menuItem) => {
        appSettings = { ...appSettings, autoStartOnBoot: menuItem.checked }
        await getStore().saveAppSettings(appSettings)
        applyAutoStart(appSettings.autoStartOnBoot)
        win?.webContents.send('filemap:app-settings-changed', appSettings)
      },
    },
    { type: 'separator' },
    {
      label: 'Quit FileMap',
      click: () => {
        isQuitting = true
        void syncManager?.dispose()
        app.quit()
      },
    },
  ])
  tray.setContextMenu(contextMenu)
}

function createTray() {
  if (tray) return
  const icon = createTrayIcon()
  tray = new Tray(icon)
  tray.setToolTip('FileMap — Office File Locator')

  const showApp = () => {
    if (!win) {
      createWindow(false)
    } else {
      if (!win.isMaximized()) {
        win.maximize()
      }
      win.show()
      win.focus()
    }
  }

  updateTrayMenu()
  tray.on('click', showApp)
  tray.on('double-click', showApp)
}

function createWindow(startHidden = false) {
  win = new BrowserWindow({
    title: 'FileMap — Office File Locator',
    width: 1240,
    height: 800,
    minWidth: 940,
    minHeight: 620,
    frame: true,
    fullscreen: false,
    show: false,
    backgroundColor: '#f8fafc',
    icon: path.join(process.env.VITE_PUBLIC, 'logomain.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
    },
  })

  win.setMenuBarVisibility(false)

  win.once('ready-to-show', () => {
    if (!startHidden) {
      win?.maximize()
      win?.show()
    }
  })

  win.on('close', (e) => {
    if (!isQuitting && appSettings.runInBackground) {
      e.preventDefault()
      win?.hide()
    }
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
}

app.on('before-quit', () => {
  isQuitting = true
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin' && !appSettings.runInBackground) {
    void syncManager?.dispose()
    app.quit()
    win = null
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow(false)
  } else {
    win?.show()
  }
})

const gotTheLock = app.requestSingleInstanceLock()

if (!gotTheLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (!win) {
      createWindow(false)
      return
    }
    if (win.isMinimized()) {
      win.restore()
    }
    if (!win.isMaximized()) {
      win.maximize()
    }
    win.show()
    win.focus()
  })

  app.whenReady().then(async () => {
    registerIpcHandlers()
    appSettings = await getStore().loadAppSettings()
    applyAutoStart(appSettings.autoStartOnBoot)
    await getSyncManager().init()
    createTray()
    const startHidden = process.argv.includes('--hidden') && appSettings.runInBackground
    createWindow(startHidden)
  })
}
