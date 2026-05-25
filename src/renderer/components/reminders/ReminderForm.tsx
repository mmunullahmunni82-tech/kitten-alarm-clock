import { useState } from 'react'
import RecurringRulePicker from '../ui/RecurringRulePicker'

interface Props {
  initial?: any
  onSave: (data: any) => void
  onCancel: () => void
}

export default function ReminderForm({ initial, onSave, onCancel }: Props) {
  const [hour, setHour] = useState(initial?.hour ?? 9)
  const [minute, setMinute] = useState(initial?.minute ?? 0)
  const [message, setMessage] = useState(initial?.message ?? '')
  const [recurringRule, setRecurringRule] = useState(initial?.recurringRule ?? { type: 'once', days: [] })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ hour, minute, message: message || '提醒事项', recurringRule, enabled: true })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-kitty text-center">{initial ? '编辑提醒' : '新建提醒'}</h3>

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

      <div>
        <label className="text-xs font-kitty opacity-60">提醒内容</label>
        <input type="text" value={message} onChange={e => setMessage(e.target.value)}
          placeholder="如：喝水、开会..."
          className="input-kitty w-full mt-1" />
      </div>

      <RecurringRulePicker value={recurringRule} onChange={setRecurringRule} />

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="flex-1 py-2 rounded-2xl font-kitty text-sm bg-white/50 hover:bg-white/80 transition-all cursor-pointer">
          取消
        </button>
        <button type="submit" className="flex-1 btn-kitty">保存</button>
      </div>
    </form>
  )
}
