import { contextBridge, ipcRenderer } from 'electron'

const api = {
  alarms: {
    list: () => ipcRenderer.invoke('alarm:list'),
    create: (data: any) => ipcRenderer.invoke('alarm:create', data),
    update: (data: any) => ipcRenderer.invoke('alarm:update', data),
    delete: (id: string) => ipcRenderer.invoke('alarm:delete', { id }),
    toggle: (id: string) => ipcRenderer.invoke('alarm:toggle', { id }),
    snooze: (id: string) => ipcRenderer.invoke('alarm:snooze', { id }),
    dismiss: (id: string) => ipcRenderer.invoke('alarm:dismiss', { id }),
    onTriggered: (cb: (alarm: any) => void) => {
      const handler = (_e: any, alarm: any) => cb(alarm)
      ipcRenderer.on('alarm:triggered', handler)
      return () => ipcRenderer.removeListener('alarm:triggered', handler)
    }
  },
  reminders: {
    list: () => ipcRenderer.invoke('reminder:list'),
    create: (data: any) => ipcRenderer.invoke('reminder:create', data),
    update: (data: any) => ipcRenderer.invoke('reminder:update', data),
    delete: (id: string) => ipcRenderer.invoke('reminder:delete', { id }),
    toggle: (id: string) => ipcRenderer.invoke('reminder:toggle', { id }),
    onTriggered: (cb: (reminder: any) => void) => {
      const handler = (_e: any, reminder: any) => cb(reminder)
      ipcRenderer.on('reminder:triggered', handler)
      return () => ipcRenderer.removeListener('reminder:triggered', handler)
    }
  },
  todos: {
    list: () => ipcRenderer.invoke('todo:list'),
    create: (data: any) => ipcRenderer.invoke('todo:create', data),
    update: (data: any) => ipcRenderer.invoke('todo:update', data),
    delete: (id: string) => ipcRenderer.invoke('todo:delete', { id }),
    toggle: (id: string) => ipcRenderer.invoke('todo:toggle', { id }),
    reorder: (ids: string[]) => ipcRenderer.invoke('todo:reorder', { ids })
  },
  habits: {
    list: () => ipcRenderer.invoke('habit:list'),
    create: (data: any) => ipcRenderer.invoke('habit:create', data),
    update: (data: any) => ipcRenderer.invoke('habit:update', data),
    delete: (id: string) => ipcRenderer.invoke('habit:delete', { id }),
    toggleDate: (id: string, date: string) => ipcRenderer.invoke('habit:toggle-date', { id, date })
  },
  pomodoro: {
    start: () => ipcRenderer.invoke('pomodoro:start'),
    pause: () => ipcRenderer.invoke('pomodoro:pause'),
    resume: () => ipcRenderer.invoke('pomodoro:resume'),
    stop: () => ipcRenderer.invoke('pomodoro:stop'),
    skipPhase: () => ipcRenderer.invoke('pomodoro:skip-phase'),
    getState: () => ipcRenderer.invoke('pomodoro:get-state'),
    getSettings: () => ipcRenderer.invoke('pomodoro:get-settings'),
    updateSettings: (s: any) => ipcRenderer.invoke('pomodoro:update-settings', s),
    onTick: (cb: (data: any) => void) => {
      const handler = (_e: any, data: any) => cb(data)
      ipcRenderer.on('pomodoro:tick', handler)
      return () => ipcRenderer.removeListener('pomodoro:tick', handler)
    },
    onPhaseChanged: (cb: (data: any) => void) => {
      const handler = (_e: any, data: any) => cb(data)
      ipcRenderer.on('pomodoro:phase-changed', handler)
      return () => ipcRenderer.removeListener('pomodoro:phase-changed', handler)
    }
  },
  settings: {
    get: () => ipcRenderer.invoke('settings:get'),
    update: (data: any) => ipcRenderer.invoke('settings:update', data)
  },
  window: {
    minimizeToTray: () => ipcRenderer.invoke('window:minimize-to-tray')
  }
}

contextBridge.exposeInMainWorld('api', api)

export type ElectronAPI = typeof api
