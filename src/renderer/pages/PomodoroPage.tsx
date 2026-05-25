import { useEffect, useState } from 'react'
import { usePomodoroStore } from '../stores/usePomodoroStore'
import TimerCircle from '../components/pomodoro/TimerCircle'
import PomodoroControls from '../components/pomodoro/PomodoroControls'

export default function PomodoroPage() {
  const { state, settings, loadSettings, loadState } = usePomodoroStore()
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [phase, setPhase] = useState('idle')
  const [isRunning, setIsRunning] = useState(false)
  const [completedSessions, setCompletedSessions] = useState(0)

  useEffect(() => {
    loadSettings()
    loadState()

    const unsubTick = window.api.pomodoro.onTick((data) => {
      setSecondsLeft(data.secondsLeft)
      setPhase(data.phase)
      setIsRunning(data.isRunning)
      if (data.completedSessions !== undefined) setCompletedSessions(data.completedSessions)
    })

    const unsubPhase = window.api.pomodoro.onPhaseChanged((data) => {
      setPhase(data.phase)
      setSecondsLeft(data.secondsLeft)
    })

    // Get initial state
    window.api.pomodoro.getState().then(s => {
      setSecondsLeft(s.secondsLeft)
      setPhase(s.phase)
      setIsRunning(s.isRunning)
      setCompletedSessions(s.completedSessions)
    })

    return () => { unsubTick(); unsubPhase() }
  }, [])

  const getTotalSeconds = () => {
    switch (phase) {
      case 'work': return settings.workDuration * 60
      case 'short-break': return settings.shortBreakDuration * 60
      case 'long-break': return settings.longBreakDuration * 60
      default: return settings.workDuration * 60
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-kitty text-center">🍅 番茄钟</h2>

      <div className="flex justify-center">
        <TimerCircle
          secondsLeft={secondsLeft}
          totalSeconds={getTotalSeconds()}
          phase={phase}
        />
      </div>

      <PomodoroControls
        isRunning={isRunning}
        phase={phase}
        onStart={() => window.api.pomodoro.start()}
        onPause={() => window.api.pomodoro.pause()}
        onResume={() => window.api.pomodoro.resume()}
        onStop={() => window.api.pomodoro.stop()}
        onSkip={() => window.api.pomodoro.skipPhase()}
      />

      {completedSessions > 0 && (
        <p className="text-center font-kitty text-sm opacity-50">
          今日完成 {completedSessions} 个番茄 🍅
        </p>
      )}

      {/* Settings */}
      <div className="card max-w-xs mx-auto">
        <h4 className="text-sm font-kitty mb-3 opacity-60">番茄钟设置</h4>
        <div className="space-y-2">
          {[
            { label: '工作时长 (分)', key: 'workDuration', opts: [15, 20, 25, 30, 45, 50] },
            { label: '短休息 (分)', key: 'shortBreakDuration', opts: [3, 5, 10] },
            { label: '长休息 (分)', key: 'longBreakDuration', opts: [10, 15, 20, 30] },
            { label: '长休息间隔 (次)', key: 'longBreakInterval', opts: [2, 3, 4, 5] },
          ].map(({ label, key, opts }) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-xs font-kitty opacity-60">{label}</span>
              <select
                value={(settings as any)[key]}
                onChange={e => window.api.pomodoro.updateSettings({ ...settings, [key]: +e.target.value })}
                className="input-kitty text-xs w-20 text-center"
              >
                {opts.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
