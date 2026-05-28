interface Props {
  isRunning: boolean
  secondsLeft: number
  onStart: () => void
  onPause: () => void
  onStop: () => void
}

export default function PomodoroControls({ isRunning, secondsLeft, onStart, onPause, onStop }: Props) {
  const isIdle = !isRunning && secondsLeft === 0

  return (
    <div className="flex gap-3 justify-center">
      {isIdle && (
        <button onClick={onStart} className="btn-kitty px-8 py-3 text-lg">▶ 开始</button>
      )}
      {!isIdle && !isRunning && (
        <>
          <button onClick={onStart} className="btn-kitty px-8 py-3 text-lg">▶ 继续</button>
          <button onClick={onStop}
            className="px-6 py-3 rounded-2xl font-kitty text-lg transition-all hover:scale-105 active:scale-95 cursor-pointer bg-white/50 text-red-400">
            ⏹ 结束
          </button>
        </>
      )}
      {isRunning && (
        <>
          <button onClick={onPause}
            className="px-8 py-3 rounded-2xl font-kitty text-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
            style={{ background: 'var(--kitty-peach)', color: 'white' }}>
            ⏸ 暂停
          </button>
          <button onClick={onStop}
            className="px-6 py-3 rounded-2xl font-kitty text-lg transition-all hover:scale-105 active:scale-95 cursor-pointer bg-white/50 text-red-400">
            ⏹ 结束
          </button>
        </>
      )}
    </div>
  )
}
