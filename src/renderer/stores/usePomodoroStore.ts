import { create } from 'zustand'

interface CountdownState {
  secondsLeft: number
  totalSeconds: number
  isRunning: boolean
}

interface CountdownSettings {
  duration: number
}

interface PomodoroStore {
  state: CountdownState
  settings: CountdownSettings
  loadSettings: () => Promise<void>
  loadState: () => Promise<void>
}

export const usePomodoroStore = create<PomodoroStore>((set) => ({
  state: { secondsLeft: 0, totalSeconds: 0, isRunning: false },
  settings: { duration: 25 },
  loadSettings: async () => {
    const settings = await window.api.pomodoro.getSettings()
    set({ settings })
  },
  loadState: async () => {
    const state = await window.api.pomodoro.getState()
    set({ state })
  }
}))
