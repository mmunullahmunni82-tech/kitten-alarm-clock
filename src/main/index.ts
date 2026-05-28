import { app, BrowserWindow, shell } from 'electron'
import { join } from 'path'
import { is } from '@electron-toolkit/utils'
import { createTray } from './tray'
import { registerHandlers, setIPCWindow } from './ipc-handlers'
import { scheduleAll } from './scheduler'
import { setPomodoroWindow } from './pomodoro-timer'
import * as store from './store'

let mainWindow: BrowserWindow | null = null

const gotTheLock = app.requestSingleInstanceLock()
if (!gotTheLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.show()
      mainWindow.focus()
    }
  })
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 960,
    height: 680,
    minWidth: 800,
    minHeight: 600,
    show: false,
    frame: false,
    titleBarStyle: 'hidden',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    const settings = store.getSettings()
    if (!settings.startMinimized) {
      mainWindow!.show()
    }
  })

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  mainWindow.on('close', (e) => {
    const settings = store.getSettings()
    if (settings.closeToTray) {
      e.preventDefault()
      mainWindow?.hide()
    }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  setIPCWindow(mainWindow)
  setPomodoroWindow(mainWindow)
}

app.whenReady().then(() => {
  registerHandlers()
  createWindow()
  createTray(mainWindow!)

  // Schedule all existing alarms and reminders
  const alarms = store.getAlarms()
  const reminders = store.getReminders()
  scheduleAll(alarms, reminders, mainWindow)
})

app.on('window-all-closed', () => {
  // Don't quit on window close — keep running in tray
})

app.on('activate', () => {
  if (mainWindow) {
    mainWindow.show()
  } else {
    createWindow()
  }
})

app.on('before-quit', () => {
  // Cleanup
})
