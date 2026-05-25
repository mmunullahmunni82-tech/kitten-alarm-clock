import { create } from 'zustand'

interface Reminder {
  id: string; hour: number; minute: number; message: string
  enabled: boolean; recurringRule: any; createdAt: string
}

interface ReminderStore {
  reminders: Reminder[]
  loadReminders: () => Promise<void>
  createReminder: (data: Omit<Reminder, 'id' | 'createdAt'>) => Promise<void>
  updateReminder: (data: Reminder) => Promise<void>
  deleteReminder: (id: string) => Promise<void>
  toggleReminder: (id: string) => Promise<void>
}

export const useReminderStore = create<ReminderStore>((set, get) => ({
  reminders: [],
  loadReminders: async () => {
    const reminders = await window.api.reminders.list()
    set({ reminders })
  },
  createReminder: async (data) => {
    await window.api.reminders.create(data)
    get().loadReminders()
  },
  updateReminder: async (data) => {
    await window.api.reminders.update(data)
    get().loadReminders()
  },
  deleteReminder: async (id) => {
    await window.api.reminders.delete(id)
    get().loadReminders()
  },
  toggleReminder: async (id) => {
    await window.api.reminders.toggle(id)
    get().loadReminders()
  }
}))
