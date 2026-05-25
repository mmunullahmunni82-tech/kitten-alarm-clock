import cron from 'node-cron'
import { BrowserWindow } from 'electron'
import type { Alarm, Reminder, RecurringRule } from './types'
import { showNotification } from './notification'

type ScheduledTask = ReturnType<typeof cron.schedule>

const alarmJobs = new Map<string, ScheduledTask>()
const reminderJobs = new Map<string, ScheduledTask>()

function ruleToCron(hour: number, minute: number, rule: RecurringRule): string {
  const time = `${minute} ${hour}`

  switch (rule.type) {
    case 'once':
      return `${minute} ${hour} * * *`
    case 'daily':
      return `${time} * * *`
    case 'weekdays':
      return `${time} * * 1-5`
    case 'weekends':
      return `${time} * * 0,6`
    case 'custom': {
      if (rule.days.length === 0) return `${time} * * *`
      const days = rule.days.join(',')
      return `${time} * * ${days}`
    }
  }
}

export function scheduleAlarm(alarm: Alarm, mainWindow: BrowserWindow | null): void {
  unscheduleAlarm(alarm.id)

  if (!alarm.enabled) return

  const expr = ruleToCron(alarm.hour, alarm.minute, alarm.recurringRule)
  const job = cron.schedule(expr, () => {
    if (mainWindow) {
      mainWindow.webContents.send('alarm:triggered', alarm)
      showNotification('⏰ 闹钟响了', alarm.label || '该起床啦！')
    }
  })

  alarmJobs.set(alarm.id, job)
}

export function unscheduleAlarm(id: string): void {
  const job = alarmJobs.get(id)
  if (job) {
    job.stop()
    alarmJobs.delete(id)
  }
}

export function scheduleReminder(reminder: Reminder, mainWindow: BrowserWindow | null): void {
  unscheduleReminder(reminder.id)

  if (!reminder.enabled) return

  const expr = ruleToCron(reminder.hour, reminder.minute, reminder.recurringRule)
  const job = cron.schedule(expr, () => {
    if (mainWindow) {
      mainWindow.webContents.send('reminder:triggered', reminder)
      showNotification('📌 提醒', reminder.message)
    }
  })

  reminderJobs.set(reminder.id, job)
}

export function unscheduleReminder(id: string): void {
  const job = reminderJobs.get(id)
  if (job) {
    job.stop()
    reminderJobs.delete(id)
  }
}

export function scheduleAll(
  alarms: Alarm[],
  reminders: Reminder[],
  mainWindow: BrowserWindow | null
): void {
  for (const alarm of alarms) scheduleAlarm(alarm, mainWindow)
  for (const reminder of reminders) scheduleReminder(reminder, mainWindow)
}

export function snoozeAlarm(
  alarm: Alarm,
  mainWindow: BrowserWindow | null
): void {
  const now = new Date()
  now.setMinutes(now.getMinutes() + alarm.snoozeDuration)

  const snoozedAlarm: Alarm = {
    ...alarm,
    hour: now.getHours(),
    minute: now.getMinutes(),
    recurringRule: { type: 'once', days: [] }
  }

  scheduleAlarm(snoozedAlarm, mainWindow)
}
