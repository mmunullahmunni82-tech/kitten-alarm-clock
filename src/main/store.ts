import Store from 'electron-store'
import type { StoreSchema, AppSettings, PomodoroSettings } from './types'

const defaults: StoreSchema = {
  alarms: [],
  reminders: [],
  todos: [],
  habits: [],
  pomodoroSettings: {
    workDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4
  },
  settings: {
    startMinimized: false,
    minimizeToTray: true,
    closeToTray: true,
    launchAtStartup: false,
    theme: 'pastel-pink',
    soundEnabled: true,
    notificationEnabled: true
  }
}

const store = new Store<StoreSchema>({ defaults })

export function getAlarms() { return store.get('alarms') }
export function setAlarms(v: StoreSchema['alarms']) { store.set('alarms', v) }

export function getReminders() { return store.get('reminders') }
export function setReminders(v: StoreSchema['reminders']) { store.set('reminders', v) }

export function getTodos() { return store.get('todos') }
export function setTodos(v: StoreSchema['todos']) { store.set('todos', v) }

export function getHabits() { return store.get('habits') }
export function setHabits(v: StoreSchema['habits']) { store.set('habits', v) }

export function getPomodoroSettings() { return store.get('pomodoroSettings') }
export function setPomodoroSettings(v: PomodoroSettings) { store.set('pomodoroSettings', v) }

export function getSettings() { return store.get('settings') }
export function setSettings(v: AppSettings) { store.set('settings', v) }

export default store
