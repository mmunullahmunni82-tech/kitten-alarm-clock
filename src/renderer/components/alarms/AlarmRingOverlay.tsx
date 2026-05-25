import { useEffect, useRef } from 'react'

interface Props {
  alarm: any
  onSnooze: () => void
  onDismiss: () => void
}

export default function AlarmRingOverlay({ alarm, onSnooze, onDismiss }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    try {
      const audio = new Audio(`../../resources/sounds/${alarm.ringtone || 'alarm-kitten'}.mp3`)
      audio.loop = true
      audio.play().catch(() => {})
      audioRef.current = audio
      return () => { audio.pause(); audio.currentTime = 0 }
    } catch {}
  }, [alarm.ringtone])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: 'rgba(255,240,243,0.95)', backdropFilter: 'blur(10px)' }}>
      {/* Animated cat */}
      <div className="text-8xl mb-6 animate-bounce-slow">🐱</div>

      <h1 className="text-4xl font-kitty mb-2" style={{ color: 'var(--accent)' }}>
        ⏰ 闹钟响了！
      </h1>
      <p className="text-xl font-kitty mb-2 opacity-70">{alarm.label}</p>
      <p className="text-5xl font-kitty mb-10" style={{ color: 'var(--kitty-charcoal)' }}>
        {String(alarm.hour).padStart(2, '0')}:{String(alarm.minute).padStart(2, '0')}
      </p>

      <div className="flex gap-6">
        <button onClick={onSnooze}
          className="px-10 py-4 rounded-3xl text-xl font-kitty transition-all hover:scale-110 active:scale-95 cursor-pointer"
          style={{ background: 'var(--primary-light)', color: 'var(--kitty-charcoal)' }}>
          😴 贪睡 {alarm.snoozeDuration}分钟
        </button>
        <button onClick={onDismiss}
          className="px-10 py-4 rounded-3xl text-xl font-kitty text-white transition-all hover:scale-110 active:scale-95 cursor-pointer"
          style={{ background: 'var(--accent)' }}>
          ✋ 关闭
        </button>
      </div>
    </div>
  )
}
