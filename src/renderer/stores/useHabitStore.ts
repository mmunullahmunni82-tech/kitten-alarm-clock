import { create } from 'zustand'

interface Habit {
  id: string; name: string; emoji: string; completedDates: string[]
  currentStreak: number; longestStreak: number; recurringRule: any; createdAt: string
}

interface HabitStore {
  habits: Habit[]
  loadHabits: () => Promise<void>
  createHabit: (data: Omit<Habit, 'id' | 'currentStreak' | 'longestStreak' | 'completedDates' | 'createdAt'>) => Promise<void>
  updateHabit: (data: Habit) => Promise<void>
  deleteHabit: (id: string) => Promise<void>
  toggleDate: (id: string, date: string) => Promise<void>
}

export const useHabitStore = create<HabitStore>((set, get) => ({
  habits: [],
  loadHabits: async () => {
    const habits = await window.api.habits.list()
    set({ habits })
  },
  createHabit: async (data) => {
    await window.api.habits.create(data)
    get().loadHabits()
  },
  updateHabit: async (data) => {
    await window.api.habits.update(data)
    get().loadHabits()
  },
  deleteHabit: async (id) => {
    await window.api.habits.delete(id)
    get().loadHabits()
  },
  toggleDate: async (id, date) => {
    await window.api.habits.toggleDate(id, date)
    get().loadHabits()
  }
}))
