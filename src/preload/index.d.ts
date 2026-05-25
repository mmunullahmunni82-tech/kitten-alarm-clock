export interface ElectronAPI {
  alarms: {
    list: () => Promise<any[]>
    create: (data: any) => Promise<any>
    update: (data: any) => Promise<any>
    delete: (id: string) => Promise<void>
    toggle: (id: string) => Promise<any>
    snooze: (id: string) => Promise<void>
    dismiss: (id: string) => Promise<void>
    onTriggered: (cb: (alarm: any) => void) => () => void
  }
  reminders: {
    list: () => Promise<any[]>
    create: (data: any) => Promise<any>
    update: (data: any) => Promise<any>
    delete: (id: string) => Promise<void>
    toggle: (id: string) => Promise<any>
    onTriggered: (cb: (reminder: any) => void) => () => void
  }
  todos: {
    list: () => Promise<any[]>
    create: (data: any) => Promise<any>
    update: (data: any) => Promise<any>
    delete: (id: string) => Promise<void>
    toggle: (id: string) => Promise<any>
    reorder: (ids: string[]) => Promise<void>
  }
  habits: {
    list: () => Promise<any[]>
    create: (data: any) => Promise<any>
    update: (data: any) => Promise<any>
    delete: (id: string) => Promise<void>
    toggleDate: (id: string, date: string) => Promise<any>
  }
  pomodoro: {
    start: () => Promise<void>
    pause: () => Promise<void>
    resume: () => Promise<void>
    stop: () => Promise<void>
    skipPhase: () => Promise<void>
    getState: () => Promise<any>
    getSettings: () => Promise<any>
    updateSettings: (s: any) => Promise<any>
    onTick: (cb: (data: any) => void) => () => void
    onPhaseChanged: (cb: (data: any) => void) => () => void
  }
  settings: {
    get: () => Promise<any>
    update: (data: any) => Promise<any>
  }
  window: {
    minimizeToTray: () => Promise<void>
  }
}

declare global {
  interface Window {
    api: ElectronAPI
  }
}
