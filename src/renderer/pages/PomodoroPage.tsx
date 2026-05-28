import { useEffect, useState } from 'react'
import { usePomodoroStore } from '../stores/usePomodoroStore'
import TimerCircle from '../components/pomodoro/TimerCircle'
import PomodoroControls from '../components/pomodoro/PomodoroControls'

const presets = [5, 10, 15, 20, 25, 30, 45, 60]

export default function PomodoroPage() {
  const { state, settings, loadSettings, loadState } = usePomodoroStore()
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [totalSeconds, setTotalSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [duration, setDuration] = useState(25)
  const [showPresets, setShowPresets] = useState(false)

  useEffect(() => {
    loadSettings()
    loadState()

    const unsubTick = window.api.pomodoro.onTick((data) => {
      setSecondsLeft(data.secondsLeft)
      setTotalSeconds(data.totalSeconds)
      setIsRunning(data.isRunning)
    })

    const unsubCompleted = window.api.pomodoro.onCompleted(() => {
      setIsRunning(false)
    })

    window.api.pomodoro.getState().then(s => {
      setSecondsLeft(s.secondsLeft)
      setTotalSeconds(s.totalSeconds)
      setIsRunning(s.isRunning)
    })

    return () => { unsubTick(); unsubCompleted() }
  }, [])

  useEffect(() => {
    if (settings.duration) {
      setDuration(settings.duration)
    }
  }, [settings])

  const handleDurationChange = (value: number) => {
    const clamped = Math.max(1, Math.min(120, value))
    setDuration(clamped)
    setTotalSeconds(clamped * 60)
    setSecondsLeft(0)
    window.api.pomodoro.updateSettings({ duration: clamped })
  }

  const handleStart = () => {
    window.api.pomodoro.start(duration)
  }

  const handlePause = () => {
    window.api.pomodoro.pause()
  }

  const handleStop = () => {
    window.api.pomodoro.stop()
  }

  useEffect(() => {
    if (!isRunning && secondsLeft === 0 && totalSeconds === 0) {
      setTotalSeconds(duration * 60)
    }
  }, [isRunning, secondsLeft, totalSeconds, duration])

  const displayTotal = totalSeconds > 0 ? totalSeconds : duration * 60

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-kitty text-center">⏱️ 倒计时</h2>

      {/* Time input — only when idle */}
      {!isRunning && secondsLeft === 0 && (
        <div className="flex flex-col items-center gap-4">
          <span className="text-sm font-kitty opacity-50">设置倒计时间</span>
          <div className="relative flex items-start gap-4">
            {/* Number input */}
            <div className="flex flex-col items-center gap-1">
              <input
                type="number"
                min={1}
                max={120}
                value={duration}
                onChange={e => handleDurationChange(Number(e.target.value) || 1)}
                className="input-kitty text-center w-20 text-3xl font-kitty"
              />
            </div>

            {/* Toggle presets button */}
            <button
              onClick={() => setShowPresets(!showPresets)}
              className="w-8 h-full min-h-[48px] rounded-xl flex items-center justify-center text-xs
                         bg-white/50 hover:bg-white transition-all cursor-pointer"
              title={showPresets ? '收起预设' : '展开预设'}
            >
              {showPresets ? '◀' : '▶'}
            </button>

            {/* Preset buttons — vertical list */}
            {showPresets && (
              <div className="absolute top-0 left-full ml-2 flex flex-col gap-1.5 card p-2 z-10">
                {presets.map(n => (
                  <button
                    key={n}
                    onClick={() => handleDurationChange(n)}
                    className="px-3 py-1 rounded-xl text-sm font-kitty transition-all cursor-pointer
                               hover:scale-105 active:scale-95"
                    style={{
                      background: duration === n ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
                      color: duration === n ? 'white' : 'var(--kitty-charcoal)',
                    }}
                  >
                    {n} min
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Timer circle */}
      <div className="flex justify-center">
        <TimerCircle
          secondsLeft={secondsLeft > 0 || isRunning ? secondsLeft : (secondsLeft === 0 && !isRunning ? duration * 60 : 0)}
          totalSeconds={isRunning || secondsLeft > 0 ? displayTotal : duration * 60}
          isRunning={isRunning}
        />
      </div>

      {/* Controls */}
      <PomodoroControls
        isRunning={isRunning}
        secondsLeft={secondsLeft}
        onStart={handleStart}
        onPause={handlePause}
        onStop={handleStop}
      />
    </div>
  )
}
