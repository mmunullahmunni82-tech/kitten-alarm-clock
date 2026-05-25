import { useState } from 'react'
import RecurringRulePicker from '../ui/RecurringRulePicker'

interface Props {
  initial?: any
  onSave: (data: any) => void
  onCancel: () => void
}

const ringtones = [
  { id: 'alarm-kitten', label: '🐱 小猫喵喵' },
  { id: 'alarm-bells', label: '🔔 铃铛' },
  { id: 'alarm-chime', label: '🎵 和风铃' },
]

export default function AlarmForm({ initial, onSave, onCancel }: Props) {
  const [hour, setHour] = useState(initial?.hour ?? 7)
  const [minute, setMinute] = useState(initial?.minute ?? 0)
  const [label, setLabel] = useState(initial?.label ?? '')
  const [ringtone, setRingtone] = useState(initial?.ringtone ?? 'alarm-kitten')
  const [snoozeDuration, setSnoozeDuration] = useState(initial?.snoozeDuration ?? 9)
  const [recurringRule, setRecurringRule] = useState(initial?.recurringRule ?? { type: 'once', days: [] })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ hour, minute, label: label || '闹钟', ringtone, snoozeDuration, recurringRule, enabled: true })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-kitty text-center">{initial ? '编辑闹钟' : '新建闹钟'}</h3>

      {/* Time picker */}
      <div className="flex items-center justify-center gap-2">
        <select value={hour} onChange={e => setHour(+e.target.value)}
          className="input-kitty text-2xl text-center w-20">
          {Array.from({ length: 24 }, (_, i) => (
            <option key={i} value={i}>{String(i).padStart(2, '0')}</option>
          ))}
        </select>
        <span className="text-2xl">:</span>
        <select value={minute} onChange={e => setMinute(+e.target.value)}
          className="input-kitty text-2xl text-center w-20">
          {Array.from({ length: 60 }, (_, i) => (
            <option key={i} value={i}>{String(i).padStart(2, '0')}</option>
          ))}
        </select>
      </div>

      {/* Label */}
      <div>
        <label className="text-xs font-kitty opacity-60">标签</label>
        <input type="text" value={label} onChange={e => setLabel(e.target.value)}
          placeholder="如：起床、开会..."
          className="input-kitty w-full mt-1" />
      </div>

      {/* Ringtone */}
      <div>
        <label className="text-xs font-kitty opacity-60">铃声</label>
        <div className="flex flex-wrap gap-1.5 mt-1">
          {ringtones.map(r => (
            <button key={r.id} type="button"
              onClick={() => setRingtone(r.id)}
              className="px-3 py-1.5 rounded-xl text-xs font-kitty transition-all cursor-pointer"
              style={{
                background: ringtone === r.id ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
                color: ringtone === r.id ? 'white' : 'var(--kitty-charcoal)',
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Snooze duration */}
      <div>
        <label className="text-xs font-kitty opacity-60">贪睡时长 (分钟)</label>
        <select value={snoozeDuration} onChange={e => setSnoozeDuration(+e.target.value)}
          className="input-kitty w-full mt-1">
          {[5, 9, 10, 15, 20, 30].map(n => (
            <option key={n} value={n}>{n} 分钟</option>
          ))}
        </select>
      </div>

      <RecurringRulePicker value={recurringRule} onChange={setRecurringRule} />

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="flex-1 py-2 rounded-2xl font-kitty text-sm bg-white/50 hover:bg-white/80 transition-all cursor-pointer">
          取消
        </button>
        <button type="submit"
          className="flex-1 btn-kitty">
          保存
        </button>
      </div>
    </form>
  )
}
