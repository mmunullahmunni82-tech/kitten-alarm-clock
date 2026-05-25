import { create } from 'zustand'

interface Alarm {
  id: string; hour: number; minute: number; label: string; enabled: boolean
  ringtone: string; snoozeDuration: number; recurringRule: any; createdAt: string
}

interface AlarmStore {
  alarms: Alarm[]
  loadAlarms: () => Promise<void>
  createAlarm: (data: Omit<Alarm, 'id' | 'createdAt'>) => Promise<void>
  updateAlarm: (data: Alarm) => Promise<void>
  deleteAlarm: (id: string) => Promise<void>
  toggleAlarm: (id: string) => Promise<void>
}

export const useAlarmStore = create<AlarmStore>((set, get) => ({
  alarms: [],
  loadAlarms: async () => {
    const alarms = await window.api.alarms.list()
    set({ alarms })
  },
  createAlarm: async (data) => {
    await window.api.alarms.create(data)
    get().loadAlarms()
  },
  updateAlarm: async (data) => {
    await window.api.alarms.update(data)
    get().loadAlarms()
  },
  deleteAlarm: async (id) => {
    await window.api.alarms.delete(id)
    get().loadAlarms()
  },
  toggleAlarm: async (id) => {
    await window.api.alarms.toggle(id)
    get().loadAlarms()
  }
}))
