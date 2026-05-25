import { useEffect, useState } from 'react'
import { useReminderStore } from '../stores/useReminderStore'
import ReminderForm from '../components/reminders/ReminderForm'

export default function ReminderPage() {
  const { reminders, loadReminders, createReminder, updateReminder, deleteReminder, toggleReminder } = useReminderStore()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)

  useEffect(() => { loadReminders() }, [])

  const handleSave = async (data: any) => {
    if (editing) await updateReminder({ ...editing, ...data })
    else await createReminder(data)
    setShowForm(false)
    setEditing(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-kitty">📌 提醒事项</h2>
        <button onClick={() => { setEditing(null); setShowForm(true) }}
          className="btn-kitty text-lg px-4">+ 添加</button>
      </div>

      {reminders.length === 0 && (
        <div className="text-center py-16 opacity-40">
          <div className="text-6xl mb-4">📝</div>
          <p className="font-kitty">还没有提醒，喵~</p>
        </div>
      )}

      {reminders.map(r => (
        <div key={r.id} className={`card flex items-center justify-between ${!r.enabled ? 'opacity-50' : ''}`}>
          <div className="flex items-center gap-4">
            <button onClick={() => toggleReminder(r.id)}
              className={`w-5 h-5 rounded-full transition-all cursor-pointer ${r.enabled ? '' : 'border-2'}`}
              style={r.enabled ? { background: 'var(--primary)' } : { borderColor: 'rgba(0,0,0,0.2)' }} />
            <span className="text-xl font-kitty">
              {String(r.hour).padStart(2, '0')}:{String(r.minute).padStart(2, '0')}
            </span>
            <span className="text-sm font-kitty">{r.message}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => { setEditing(r); setShowForm(true) }}
              className="px-3 py-1 rounded-xl text-xs font-kitty bg-white/50 hover:bg-white transition-all cursor-pointer">编辑</button>
            <button onClick={() => deleteReminder(r.id)}
              className="px-3 py-1 rounded-xl text-xs font-kitty bg-red-50 text-red-400 hover:bg-red-100 transition-all cursor-pointer">删除</button>
          </div>
        </div>
      ))}

      {showForm && (
        <div className="fixed inset-0 z-40 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.3)' }}
          onClick={e => { if (e.target === e.currentTarget) { setShowForm(false); setEditing(null) } }}>
          <div className="card w-96" onClick={e => e.stopPropagation()}>
            <ReminderForm initial={editing} onSave={handleSave}
              onCancel={() => { setShowForm(false); setEditing(null) }} />
          </div>
        </div>
      )}
    </div>
  )
}
