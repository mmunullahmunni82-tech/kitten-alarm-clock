import { useState, useEffect } from 'react'

export default function CatClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const beijingStr = time.toLocaleString('en-US', { timeZone: 'Asia/Shanghai' })
  const beijing = new Date(beijingStr)
  const hours = beijing.getHours()
  const minutes = beijing.getMinutes()
  const seconds = beijing.getSeconds()

  const hourAngle = (hours % 12) * 30 + minutes * 0.5
  const minuteAngle = minutes * 6 + seconds * 0.1

  const cx = 60, cy = 68, r = 48

  const hourHandLen = r * 0.55
  const minHandLen = r * 0.8

  const hourRad = ((hourAngle - 90) * Math.PI) / 180
  const minRad = ((minuteAngle - 90) * Math.PI) / 180

  const hourX = cx + hourHandLen * Math.cos(hourRad)
  const hourY = cy + hourHandLen * Math.sin(hourRad)
  const minX = cx + minHandLen * Math.cos(minRad)
  const minY = cy + minHandLen * Math.sin(minRad)

  const tickMarks = Array.from({ length: 12 }, (_, i) => {
    const angle = ((i * 30 - 90) * Math.PI) / 180
    const isMain = i % 3 === 0
    const inner = isMain ? r - 6 : r - 3.5
    const outer = r
    return {
      x1: cx + inner * Math.cos(angle),
      y1: cy + inner * Math.sin(angle),
      x2: cx + outer * Math.cos(angle),
      y2: cy + outer * Math.sin(angle),
      isMain,
    }
  })

  const title = beijing.toLocaleTimeString('zh-CN', { timeZone: 'Asia/Shanghai' })

  return (
    <svg
      width="120" height="130"
      viewBox="0 0 120 130"
      xmlns="http://www.w3.org/2000/svg"
      className="no-drag"
      title={title}
    >
      {/* Ears */}
      <polygon points="18,34 8,4 40,24" fill="var(--primary)" stroke="var(--accent)" strokeWidth="1.5" />
      <polygon points="20,32 14,12 36,26" fill="var(--primary-light)" />
      <polygon points="102,34 112,4 80,24" fill="var(--primary)" stroke="var(--accent)" strokeWidth="1.5" />
      <polygon points="100,32 106,12 84,26" fill="var(--primary-light)" />

      {/* Clock face */}
      <circle cx={cx} cy={cy} r={r} fill="var(--primary)" stroke="var(--accent)" strokeWidth="2" />

      {/* Tick marks */}
      {tickMarks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
          stroke="var(--kitty-charcoal)"
          strokeWidth={t.isMain ? 2 : 1}
          strokeLinecap="round"
          opacity={t.isMain ? 0.5 : 0.3}
        />
      ))}

      {/* Hour hand */}
      <line x1={cx} y1={cy} x2={hourX} y2={hourY}
        stroke="var(--kitty-charcoal)" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

      {/* Minute hand */}
      <line x1={cx} y1={cy} x2={minX} y2={minY}
        stroke="var(--kitty-charcoal)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="4" fill="var(--kitty-rose)" />
    </svg>
  )
}
