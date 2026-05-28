interface Props {
  secondsLeft: number
  totalSeconds: number
  isRunning: boolean
}

export default function TimerCircle({ secondsLeft, totalSeconds, isRunning }: Props) {
  const radius = 100
  const circumference = 2 * Math.PI * radius
  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0
  const dashOffset = circumference * (1 - progress)

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60

  const label = !isRunning && secondsLeft === 0
    ? '准备开始'
    : !isRunning && secondsLeft > 0
      ? '已暂停'
      : '倒计时中'

  return (
    <div className="flex flex-col items-center">
      <svg width="250" height="250" viewBox="0 0 250 250">
        <circle cx="125" cy="125" r={radius} fill="none" stroke="rgba(0,0,0,0.05)"
          strokeWidth="12" />
        <circle cx="125" cy="125" r={radius} fill="none"
          stroke="var(--primary)"
          strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 125 125)"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
        <text x="125" y="115" textAnchor="middle" className="text-5xl font-kitty"
          fill="var(--kitty-charcoal)" style={{ fontWeight: 'bold' }}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </text>
        <text x="125" y="145" textAnchor="middle" className="text-sm font-kitty" fill="var(--kitty-charcoal)" opacity="0.5">
          {label}
        </text>
      </svg>
    </div>
  )
}
