import { ipcMain, BrowserWindow } from 'electron'
import { randomUUID } from 'crypto'
import * as store from './store'
import type { Alarm, Reminder, Todo, Habit, CountdownSettings, AppSettings } from './types'
import {
  scheduleAlarm, unscheduleAlarm,
  scheduleReminder, unscheduleReminder,
  scheduleAll, snoozeAlarm
} from './scheduler'
import {
  startCountdown, pauseCountdown,
  stopCountdown, getCountdownState
} from './pomodoro-timer'

let mainWindow: BrowserWindow | null = null

export function setIPCWindow(win: BrowserWindow | null): void {
  mainWindow = win
}

export function registerHandlers(): void {
  // ─── Alarms ───
  ipcMain.handle('alarm:list', () => store.getAlarms())

  ipcMain.handle('alarm:create', (_e, data: Omit<Alarm, 'id'>) => {
    const alarms = store.getAlarms()
    const alarm: Alarm = { ...data, id: randomUUID(), createdAt: new Date().toISOString() }
    alarms.push(alarm)
    store.setAlarms(alarms)
    scheduleAlarm(alarm, mainWindow)
    return alarm
  })

  ipcMain.handle('alarm:update', (_e, data: Alarm) => {
    const alarms = store.getAlarms()
    const idx = alarms.findIndex(a => a.id === data.id)
    if (idx === -1) throw new Error('Alarm not found')
    alarms[idx] = data
    store.setAlarms(alarms)
    unscheduleAlarm(data.id)
    scheduleAlarm(data, mainWindow)
    return data
  })

  ipcMain.handle('alarm:delete', (_e, { id }: { id: string }) => {
    const alarms = store.getAlarms().filter(a => a.id !== id)
    store.setAlarms(alarms)
    unscheduleAlarm(id)
    return { success: true }
  })

  ipcMain.handle('alarm:toggle', (_e, { id }: { id: string }) => {
    const alarms = store.getAlarms()
    const alarm = alarms.find(a => a.id === id)
    if (!alarm) throw new Error('Alarm not found')
    alarm.enabled = !alarm.enabled
    store.setAlarms(alarms)
    if (alarm.enabled) scheduleAlarm(alarm, mainWindow)
    else unscheduleAlarm(id)
    return alarm
  })

  ipcMain.handle('alarm:snooze', (_e, { id }: { id: string }) => {
    const alarms = store.getAlarms()
    const alarm = alarms.find(a => a.id === id)
    if (!alarm) throw new Error('Alarm not found')
    snoozeAlarm(alarm, mainWindow)
  })

  ipcMain.handle('alarm:dismiss', (_e, { id }: { id: string }) => {
    unscheduleAlarm(id)
  })

  // ─── Reminders ───
  ipcMain.handle('reminder:list', () => store.getReminders())

  ipcMain.handle('reminder:create', (_e, data: Omit<Reminder, 'id'>) => {
    const reminders = store.getReminders()
    const reminder: Reminder = { ...data, id: randomUUID(), createdAt: new Date().toISOString() }
    reminders.push(reminder)
    store.setReminders(reminders)
    scheduleReminder(reminder, mainWindow)
    return reminder
  })

  ipcMain.handle('reminder:update', (_e, data: Reminder) => {
    const reminders = store.getReminders()
    const idx = reminders.findIndex(r => r.id === data.id)
    if (idx === -1) throw new Error('Reminder not found')
    reminders[idx] = data
    store.setReminders(reminders)
    unscheduleReminder(data.id)
    scheduleReminder(data, mainWindow)
    return data
  })

  ipcMain.handle('reminder:delete', (_e, { id }: { id: string }) => {
    const reminders = store.getReminders().filter(r => r.id !== id)
    store.setReminders(reminders)
    unscheduleReminder(id)
    return { success: true }
  })

  ipcMain.handle('reminder:toggle', (_e, { id }: { id: string }) => {
    const reminders = store.getReminders()
    const reminder = reminders.find(r => r.id === id)
    if (!reminder) throw new Error('Reminder not found')
    reminder.enabled = !reminder.enabled
    store.setReminders(reminders)
    if (reminder.enabled) scheduleReminder(reminder, mainWindow)
    else unscheduleReminder(id)
    return reminder
  })

  // ─── Todos ───
  ipcMain.handle('todo:list', () => store.getTodos())

  ipcMain.handle('todo:create', (_e, data: Omit<Todo, 'id' | 'createdAt'>) => {
    const todos = store.getTodos()
    const maxOrder = todos.reduce((max, t) => Math.max(max, t.sortOrder), 0)
    const todo: Todo = { ...data, id: randomUUID(), sortOrder: maxOrder + 1, createdAt: new Date().toISOString() }
    todos.push(todo)
    store.setTodos(todos)
    return todo
  })

  ipcMain.handle('todo:update', (_e, data: Todo) => {
    const todos = store.getTodos()
    const idx = todos.findIndex(t => t.id === data.id)
    if (idx === -1) throw new Error('Todo not found')
    todos[idx] = data
    store.setTodos(todos)
    return data
  })

  ipcMain.handle('todo:delete', (_e, { id }: { id: string }) => {
    const todos = store.getTodos().filter(t => t.id !== id)
    store.setTodos(todos)
    return { success: true }
  })

  ipcMain.handle('todo:toggle', (_e, { id }: { id: string }) => {
    const todos = store.getTodos()
    const todo = todos.find(t => t.id === id)
    if (!todo) throw new Error('Todo not found')
    todo.completed = !todo.completed
    store.setTodos(todos)
    return todo
  })

  ipcMain.handle('todo:reorder', (_e, { ids }: { ids: string[] }) => {
    const todos = store.getTodos()
    for (let i = 0; i < ids.length; i++) {
      const todo = todos.find(t => t.id === ids[i])
      if (todo) todo.sortOrder = i
    }
    store.setTodos(todos)
  })

  // ─── Habits ───
  ipcMain.handle('habit:list', () => store.getHabits())

  ipcMain.handle('habit:create', (_e, data: Omit<Habit, 'id' | 'currentStreak' | 'longestStreak' | 'completedDates' | 'createdAt'>) => {
    const habits = store.getHabits()
    const habit: Habit = {
      ...data,
      id: randomUUID(),
      completedDates: [],
      currentStreak: 0,
      longestStreak: 0,
      createdAt: new Date().toISOString()
    }
    habits.push(habit)
    store.setHabits(habits)
    return habit
  })

  ipcMain.handle('habit:update', (_e, data: Habit) => {
    const habits = store.getHabits()
    const idx = habits.findIndex(h => h.id === data.id)
    if (idx === -1) throw new Error('Habit not found')
    habits[idx] = data
    store.setHabits(habits)
    return data
  })

  ipcMain.handle('habit:delete', (_e, { id }: { id: string }) => {
    const habits = store.getHabits().filter(h => h.id !== id)
    store.setHabits(habits)
    return { success: true }
  })

  ipcMain.handle('habit:toggle-date', (_e, { id, date }: { id: string; date: string }) => {
    const habits = store.getHabits()
    const habit = habits.find(h => h.id === id)
    if (!habit) throw new Error('Habit not found')

    const idx = habit.completedDates.indexOf(date)
    if (idx >= 0) {
      habit.completedDates.splice(idx, 1)
    } else {
      habit.completedDates.push(date)
    }

    // Recalculate streaks
    habit.completedDates.sort()
    const today = new Date()
    let currentStreak = 0
    let maxStreak = 0
    let streak = 0
    const sortedDates = [...habit.completedDates].sort().reverse()

    // Current streak (from today backwards)
    const checkDate = new Date(today)
    for (let i = 0; i < 365; i++) {
      const ds = checkDate.toISOString().slice(0, 10)
      const dayOfWeek = checkDate.getDay()

      // Check if day is applicable based on recurring rule
      let applicable = true
      if (habit.recurringRule.type === 'weekdays') applicable = dayOfWeek >= 1 && dayOfWeek <= 5
      else if (habit.recurringRule.type === 'weekends') applicable = dayOfWeek === 0 || dayOfWeek === 6
      else if (habit.recurringRule.type === 'custom') applicable = habit.recurringRule.days.includes(dayOfWeek)

      if (applicable && habit.completedDates.includes(ds)) {
        currentStreak++
      } else if (applicable) {
        break
      }

      checkDate.setDate(checkDate.getDate() - 1)
    }

    // Longest streak
    const allDates = new Set(habit.completedDates)
    const startDate = new Date(sortedDates[sortedDates.length - 1] || today.toISOString())
    const endDate = new Date(today)
    for (const d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const ds = d.toISOString().slice(0, 10)
      const dow = d.getDay()

      let applicable = true
      if (habit.recurringRule.type === 'weekdays') applicable = dow >= 1 && dow <= 5
      else if (habit.recurringRule.type === 'weekends') applicable = dow === 0 || dow === 6
      else if (habit.recurringRule.type === 'custom') applicable = habit.recurringRule.days.includes(dow)

      if (applicable && allDates.has(ds)) {
        streak++
        maxStreak = Math.max(maxStreak, streak)
      } else if (applicable) {
        streak = 0
      }
    }
    maxStreak = Math.max(maxStreak, streak)

    habit.currentStreak = currentStreak
    habit.longestStreak = maxStreak
    store.setHabits(habits)
    return habit
  })

  // ─── Pomodoro ───
  ipcMain.handle('pomodoro:start', (_e, { duration }: { duration: number }) => {
    startCountdown(duration)
  })
  ipcMain.handle('pomodoro:pause', () => pauseCountdown())
  ipcMain.handle('pomodoro:stop', () => stopCountdown())
  ipcMain.handle('pomodoro:get-state', () => getCountdownState())
  ipcMain.handle('pomodoro:get-settings', () => store.getCountdownSettings())
  ipcMain.handle('pomodoro:update-settings', (_e, settings: CountdownSettings) => {
    store.setCountdownSettings(settings)
    return settings
  })

  // ─── Settings ───
  ipcMain.handle('settings:get', () => store.getSettings())
  ipcMain.handle('settings:update', (_e, data: Partial<AppSettings>) => {
    const current = store.getSettings()
    const updated: AppSettings = { ...current, ...data }
    store.setSettings(updated)
    return updated
  })

  // ─── Window ───
  ipcMain.handle('window:minimize-to-tray', () => {
    mainWindow?.hide()
  })
}
