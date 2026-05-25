import StreakBadge from './StreakBadge'

interface Habit {
  id: string; name: string; emoji: string; completedDates: string[]
  currentStreak: number; longestStreak: number; recurringRule: any
}

interface Props {
  habit: Habit
  today: string
  onToggle: (id: string, date: string) => void
  onDelete: (id: string) => void
}

export default function HabitCard({ habit, today, onToggle, onDelete }: Props) {
  const done = habit.completedDates.includes(today)

  // Week view
  const days: { label: string; date: string }[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push({
      label: ['日', '一', '二', '三', '四', '五', '六'][d.getDay()],
      date: d.toISOString().slice(0, 10),
    })
  }

  return (
    <div className="card group">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{habit.emoji}</span>
          <span className="font-kitty text-sm">{habit.name}</span>
          <StreakBadge streak={habit.currentStreak} />
        </div>
        <button
          onClick={() => onDelete(habit.id)}
          className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded-full flex items-center justify-center
                     hover:bg-red-100 text-red-400 transition-all cursor-pointer text-xs"
        >
          ✕
        </button>
      </div>

      {/* Week mini grid */}
      <div className="flex gap-1.5 justify-between mb-2">
        {days.map(d => {
          const completed = habit.completedDates.includes(d.date)
          return (
            <div key={d.date} className="flex flex-col items-center gap-0.5">
              <span className="text-xs opacity-40">{d.label}</span>
              <div
                className="w-7 h-7 rounded-lg transition-all"
                style={{
                  background: completed ? 'var(--primary)' : 'rgba(0,0,0,0.05)',
                }}
              >
                {completed && <span className="text-xs flex items-center justify-center h-full">✓</span>}
              </div>
            </div>
          )
        })}
      </div>

      {/* Today button */}
      <button
        onClick={() => onToggle(habit.id, today)}
        className="w-full py-2 rounded-xl font-kitty text-sm transition-all hover:scale-102 active:scale-98 cursor-pointer"
        style={{
          background: done ? 'var(--primary-light)' : 'var(--primary)',
          color: done ? 'var(--kitty-charcoal)' : 'white',
        }}
      >
        {done ? '✅ 今日已完成' : '🐾 打卡今天'}
      </button>
    </div>
  )
}
