import { create } from 'zustand'

interface AppSettings {
  startMinimized: boolean; minimizeToTray: boolean; closeToTray: boolean
  launchAtStartup: boolean
  theme: 'pastel-pink' | 'pastel-blue' | 'pastel-purple' | 'pastel-mint'
  soundEnabled: boolean; notificationEnabled: boolean
}

interface SettingsStore {
  settings: AppSettings | null
  loadSettings: () => Promise<void>
  updateSettings: (data: Partial<AppSettings>) => Promise<void>
}

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  settings: null,
  loadSettings: async () => {
    const s = await window.api.settings.get()
    set({ settings: s })
  },
  updateSettings: async (data) => {
    const updated = await window.api.settings.update(data)
    set({ settings: updated })
  }
}))
