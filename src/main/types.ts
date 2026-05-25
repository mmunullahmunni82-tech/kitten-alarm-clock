export interface RecurringRule {
  type: 'once' | 'daily' | 'weekdays' | 'weekends' | 'custom'
  days: number[] // 0=Sun..6=Sat, meaningful when type='custom'
}

export interface Alarm {
  id: string
  hour: number
  minute: number
  label: string
  enabled: boolean
  ringtone: string
  snoozeDuration: number
  recurringRule: RecurringRule
  createdAt: string
}

export interface Reminder {
  id: string
  hour: number
  minute: number
  message: string
  enabled: boolean
  recurringRule: RecurringRule
  createdAt: string
}

export interface Todo {
  id: string
  title: string
  completed: boolean
  dueDate: string | null
  sortOrder: number
  createdAt: string
}

export interface Habit {
  id: string
  name: string
  emoji: string
  completedDates: string[]
  currentStreak: number
  longestStreak: number
  recurringRule: RecurringRule
  createdAt: string
}

export interface PomodoroSettings {
  workDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  longBreakInterval: number
}

export interface PomodoroState {
  phase: 'idle' | 'work' | 'short-break' | 'long-break'
  secondsLeft: number
  isRunning: boolean
  completedSessions: number
  sessionsUntilLongBreak: number
}

export interface AppSettings {
  startMinimized: boolean
  minimizeToTray: boolean
  closeToTray: boolean
  launchAtStartup: boolean
  theme: 'pastel-pink' | 'pastel-blue' | 'pastel-purple' | 'pastel-mint'
  soundEnabled: boolean
  notificationEnabled: boolean
}

export interface StoreSchema {
  alarms: Alarm[]
  reminders: Reminder[]
  todos: Todo[]
  habits: Habit[]
  pomodoroSettings: PomodoroSettings
  settings: AppSettings
}
