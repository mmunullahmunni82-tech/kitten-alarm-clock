import { useEffect, useState } from 'react'
import { useHabitStore } from '../stores/useHabitStore'
import HabitCard from '../components/habits/HabitCard'
import RecurringRulePicker from '../components/ui/RecurringRulePicker'

const emojis = ['🏃', '📚', '💧', '🧘', '🛏️', '🚫', '✍️', '🏋️', '🥗', '💊', '🎸', '🌱']

export default function HabitPage() {
  const { habits, loadHabits, createHabit, deleteHabit, toggleDate } = useHabitStore()
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('🏃')
  const [recurringRule, setRecurringRule] = useState({ type: 'daily', days: [] })

  useEffect(() => { loadHabits() }, [])

  const today = new Date().toISOString().slice(0, 10)

  const handleCreate = async () => {
    if (!name.trim()) return
    await createHabit({ name: name.trim(), emoji, recurringRule })
    setName('')
    setEmoji('🏃')
    setRecurringRule({ type: 'daily', days: [] })
    setShowForm(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-kitty">🔥 习惯打卡</h2>
        <button onClick={() => setShowForm(true)}
          className="btn-kitty text-lg px-4">+ 添加</button>
      </div>

      {habits.length === 0 && !showForm && (
        <div className="text-center py-16 opacity-40">
          <div className="text-6xl mb-4">🌟</div>
          <p className="font-kitty">培养好习惯，从这里开始~</p>
        </div>
      )}

      <div className="grid gap-3">
        {habits.map(habit => (
          <HabitCard key={habit.id} habit={habit} today={today}
            onToggle={toggleDate} onDelete={deleteHabit} />
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-40 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.3)' }}
          onClick={e => { if (e.target === e.currentTarget) setShowForm(false) }}>
          <div className="card w-96" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-kitty text-center mb-4">新建习惯</h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-kitty opacity-60">图标</label>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {emojis.map(e => (
                    <button key={e} onClick={() => setEmoji(e)}
                      className="w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all cursor-pointer"
                      style={{ background: emoji === e ? 'var(--primary)' : 'rgba(255,255,255,0.6)' }}>
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-kitty opacity-60">习惯名称</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="如：每天运动、早睡..."
                  className="input-kitty w-full mt-1" />
              </div>

              <RecurringRulePicker value={recurringRule} onChange={setRecurringRule} />

              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowForm(false)}
                  className="flex-1 py-2 rounded-2xl font-kitty text-sm bg-white/50 hover:bg-white/80 transition-all cursor-pointer">
                  取消
                </button>
                <button onClick={handleCreate} className="flex-1 btn-kitty">创建</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
