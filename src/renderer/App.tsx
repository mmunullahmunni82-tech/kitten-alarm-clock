import { useEffect, useState } from 'react'
import MainLayout from './components/layout/MainLayout'
import AlarmPage from './pages/AlarmPage'
import ReminderPage from './pages/ReminderPage'
import TodoPage from './pages/TodoPage'
import PomodoroPage from './pages/PomodoroPage'
import HabitPage from './pages/HabitPage'
import SettingsPage from './pages/SettingsPage'
import AlarmRingOverlay from './components/alarms/AlarmRingOverlay'
import { useSettingsStore } from './stores/useSettingsStore'
import { useAlarmStore } from './stores/useAlarmStore'

type Page = 'alarms' | 'reminders' | 'todos' | 'pomodoro' | 'habits' | 'settings'

export default function App() {
  const [activePage, setActivePage] = useState<Page>('alarms')
  const [ringingAlarm, setRingingAlarm] = useState<any>(null)
  const { settings, loadSettings } = useSettingsStore()
  const { loadAlarms } = useAlarmStore()

  useEffect(() => {
    loadSettings()
    loadAlarms()

    const unsub = window.api.alarms.onTriggered((alarm) => {
      setRingingAlarm(alarm)
    })

    return () => unsub()
  }, [])

  useEffect(() => {
    if (settings) {
      const cls = `theme-${settings.theme || 'pastel-pink'}`
      document.documentElement.className = cls
    }
  }, [settings])

  const pages: Record<Page, JSX.Element> = {
    alarms: <AlarmPage />,
    reminders: <ReminderPage />,
    todos: <TodoPage />,
    pomodoro: <PomodoroPage />,
    habits: <HabitPage />,
    settings: <SettingsPage />
  }

  return (
    <>
      <MainLayout activePage={activePage} onNavigate={setActivePage}>
        {pages[activePage]}
      </MainLayout>
      {ringingAlarm && (
        <AlarmRingOverlay
          alarm={ringingAlarm}
          onSnooze={() => {
            window.api.alarms.snooze(ringingAlarm.id)
            setRingingAlarm(null)
          }}
          onDismiss={() => {
            window.api.alarms.dismiss(ringingAlarm.id)
            setRingingAlarm(null)
          }}
        />
      )}
    </>
  )
}
