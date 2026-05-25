import { create } from 'zustand'

interface PomodoroState {
  phase: string; secondsLeft: number; isRunning: boolean
  completedSessions: number; sessionsUntilLongBreak: number
}

interface PomodoroSettings {
  workDuration: number; shortBreakDuration: number
  longBreakDuration: number; longBreakInterval: number
}

interface PomodoroStore {
  state: PomodoroState
  settings: PomodoroSettings
  loadSettings: () => Promise<void>
  loadState: () => Promise<void>
}

export const usePomodoroStore = create<PomodoroStore>((set) => ({
  state: { phase: 'idle', secondsLeft: 0, isRunning: false, completedSessions: 0, sessionsUntilLongBreak: 4 },
  settings: { workDuration: 25, shortBreakDuration: 5, longBreakDuration: 15, longBreakInterval: 4 },
  loadSettings: async () => {
    const settings = await window.api.pomodoro.getSettings()
    set({ settings })
  },
  loadState: async () => {
    const state = await window.api.pomodoro.getState()
    set({ state })
  }
}))
