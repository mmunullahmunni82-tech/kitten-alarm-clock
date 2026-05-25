interface Props {
  isRunning: boolean
  phase: string
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onSkip: () => void
}

export default function PomodoroControls({ isRunning, phase, onStart, onPause, onResume, onStop, onSkip }: Props) {
  return (
    <div className="flex gap-3 justify-center">
      {phase === 'idle' && (
        <button onClick={onStart} className="btn-kitty px-8 py-3 text-lg">▶ 开始</button>
      )}
      {phase !== 'idle' && !isRunning && (
        <button onClick={onResume} className="btn-kitty px-8 py-3 text-lg">▶ 继续</button>
      )}
      {isRunning && (
        <button onClick={onPause}
          className="px-8 py-3 rounded-2xl font-kitty text-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
          style={{ background: 'var(--kitty-peach)', color: 'white' }}>
          ⏸ 暂停
        </button>
      )}
      {phase !== 'idle' && (
        <>
          <button onClick={onSkip}
            className="px-4 py-3 rounded-2xl font-kitty text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer bg-white/50">
            ⏭ 跳过
          </button>
          <button onClick={onStop}
            className="px-4 py-3 rounded-2xl font-kitty text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer bg-white/50 text-red-400">
            ⏹ 结束
          </button>
        </>
      )}
    </div>
  )
}
