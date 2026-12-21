import { app, BrowserWindow, dialog, ipcMain, Menu, nativeImage, shell, Tray } from 'electron';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as XLSX from 'xlsx';
import { BsonStore } from './bsonStore';
import {
  listBackupDirectoryEntries,
  normalizePosixSubPath,
  resolveSafePath,
  SyncManager,
} from './syncManager';
import type {
  AppSettings,
  BackupItem,
  ExcelImportRow,
  OfficeFile,
  OfficeLocation,
  SyncConfig,
} from '../src/types';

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
        win?.webContents.send('filemap:backup-progress', progress)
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
    const next = { ...current, destinationPath: result.filePaths[0] }
    await getStore().saveBackupData(next)
    await getSyncManager().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: new Date().toISOString(),
      type: 'replace_backup',
      backup: next,
    })
    return next
  })

  ipcMain.handle('filemap:backup-add-files', async () => {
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
    const canAutoBackup = syncStatus.role !== 'employee' && Boolean(current.destinationPath)
    const existingPaths = new Set(current.items.map((i) => i.sourcePath))
    const rawAdded: BackupItem[] = result.filePaths
      .filter((p) => !existingPaths.has(p))
      .map((p) => ({
        id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        name: path.basename(p),
        sourcePath: p,
        kind: 'file',
        backedUp: false,
        lastBackedUpAt: null,
        backupTargetPath: null,
        lastError: null,
      }))
    const added = canAutoBackup
      ? await Promise.all(rawAdded.map((item) => performSingleBackup(item, current.destinationPath)))
      : rawAdded
    const next = { ...current, items: [...current.items, ...added] }
    await getStore().saveBackupData(next)
    if (added.length > 0) {
      await getSyncManager().refreshBackupWatchers()
      await getSyncManager().enqueueOperation({
        id: `op_${Date.now().toString(36)}`,
        timestamp: new Date().toISOString(),
        type: 'replace_backup',
        backup: next,
      })
    }
    return next
  })

  ipcMain.handle('filemap:backup-add-folders', async () => {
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
    const canAutoBackup = syncStatus.role !== 'employee' && Boolean(current.destinationPath)
    const existingPaths = new Set(current.items.map((i) => i.sourcePath))
    const rawAdded: BackupItem[] = result.filePaths
      .filter((p) => !existingPaths.has(p))
      .map((p) => ({
        id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        name: path.basename(p),
        sourcePath: p,
        kind: 'folder',
        backedUp: false,
        lastBackedUpAt: null,
        backupTargetPath: null,
        lastError: null,
      }))
    const added = canAutoBackup
      ? await Promise.all(rawAdded.map((item) => performSingleBackup(item, current.destinationPath)))
      : rawAdded
    const next = { ...current, items: [...current.items, ...added] }
    await getStore().saveBackupData(next)
    if (added.length > 0) {
      await getSyncManager().refreshBackupWatchers()
      await getSyncManager().enqueueOperation({
        id: `op_${Date.now().toString(36)}`,
        timestamp: new Date().toISOString(),
        type: 'replace_backup',
        backup: next,
      })
    }
    return next
  })

  ipcMain.handle('filemap:backup-remove-item', async (_event, id: string) => {
    const current = await getStore().loadBackupData()
    const next = {
      ...current,
      items: current.items.filter((i) => i.id !== id),
    }
    await getStore().saveBackupData(next)
    await getSyncManager().refreshBackupWatchers()
    await getSyncManager().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: new Date().toISOString(),
      type: 'replace_backup',
      backup: next,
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
      await fs.cp(item.sourcePath, targetPath, { recursive: true, force: true })
      return {
        ...item,
        backedUp: true,
        lastBackedUpAt: new Date().toISOString(),
        backupTargetPath: targetPath,
        lastError: null,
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
    let updatedItem: BackupItem | undefined
    const items = await Promise.all(
      current.items.map(async (item) => {
        if (item.id !== id) return item
        updatedItem = await performSingleBackup(item, current.destinationPath)
        return updatedItem
      })
    )
    const next = { ...current, items }
    await getStore().saveBackupData(next)
    await getSyncManager().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: new Date().toISOString(),
      type: 'replace_backup',
      backup: next,
    })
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
    const items: BackupItem[] = []
    for (const item of current.items) {
      const updated = await performSingleBackup(item, current.destinationPath)
      if (updated.backedUp) successCount += 1
      else failCount += 1
      items.push(updated)
    }
    const next = { ...current, items }
    await getStore().saveBackupData(next)
    await getSyncManager().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: new Date().toISOString(),
      type: 'replace_backup',
      backup: next,
    })
    return { data: next, successCount, failCount }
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

    // Admin / Standalone: copy from backup destination (or sourcePath fallback)
    const srcPath =
      item.backupTargetPath && existsSync(item.backupTargetPath)
        ? item.backupTargetPath
        : current.destinationPath &&
          existsSync(path.join(current.destinationPath, item.name))
        ? path.join(current.destinationPath, item.name)
        : item.sourcePath

    if (!existsSync(srcPath)) {
      return { ok: false, error: 'Backed up file or folder not found on disk.' }
    }

    try {
      win?.webContents.send('filemap:backup-progress', {
        itemId: item.id,
        itemName: item.name,
        mode: 'download',
        doneFiles: 0,
        totalFiles: 1,
        percent: 25,
      })
      const targetPath = path.join(saveDir, item.name)
      await fs.cp(srcPath, targetPath, { recursive: true, force: true })
      win?.webContents.send('filemap:backup-progress', {
        itemId: item.id,
        itemName: item.name,
        mode: 'download',
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
      })
      return { ok: true, savedPath: targetPath }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Download failed',
      }
    } finally {
      setTimeout(() => {
        win?.webContents.send('filemap:backup-progress', null)
      }, 400)
    }
  })

  const resolveBackupItemRoot = (
    item: BackupItem,
    destinationPath: string
  ): { path: string; source: 'backup' | 'source' } | null => {
    if (item.backupTargetPath && existsSync(item.backupTargetPath)) {
      return { path: item.backupTargetPath, source: 'backup' }
    }
    if (destinationPath) {
      const candidate = path.join(destinationPath, item.name)
      if (existsSync(candidate)) {
        return { path: candidate, source: 'backup' }
      }
    }
    if (existsSync(item.sourcePath)) {
      return { path: item.sourcePath, source: 'source' }
    }
    return null
  }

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

    const root = resolveBackupItemRoot(item, current.destinationPath)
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

      const root = resolveBackupItemRoot(item, current.destinationPath)
      if (!root) {
        return { ok: false, error: 'Backed up folder not found on disk.' }
      }
      const srcPath = resolveSafePath(root.path, relPath)
      if (!srcPath || !existsSync(srcPath)) {
        return { ok: false, error: 'Selected file or folder not found on disk.' }
      }

      try {
        win?.webContents.send('filemap:backup-progress', {
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles: 0,
          totalFiles: 1,
          percent: 25,
        })
        let savedPath = saveTarget
        if (kind === 'file') {
          await fs.mkdir(path.dirname(saveTarget), { recursive: true })
          await fs.copyFile(srcPath, saveTarget)
        } else {
          savedPath = path.join(saveTarget, entryName)
          await fs.cp(srcPath, savedPath, { recursive: true, force: true })
        }
        win?.webContents.send('filemap:backup-progress', {
          itemId: item.id,
          itemName: entryName,
          mode: 'download',
          doneFiles: 1,
          totalFiles: 1,
          percent: 100,
        })
        return { ok: true, savedPath }
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Download failed',
        }
      } finally {
        setTimeout(() => {
          win?.webContents.send('filemap:backup-progress', null)
        }, 400)
      }
    }
  )

  ipcMain.handle('filemap:backup-open-dest', async () => {
    const current = await getStore().loadBackupData()
    if (current.destinationPath) {
      await shell.openPath(current.destinationPath)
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

app.whenReady().then(async () => {
  registerIpcHandlers()
  appSettings = await getStore().loadAppSettings()
  applyAutoStart(appSettings.autoStartOnBoot)
  await getSyncManager().init()
  createTray()
  const startHidden = process.argv.includes('--hidden') && appSettings.runInBackground
  createWindow(startHidden)
})
