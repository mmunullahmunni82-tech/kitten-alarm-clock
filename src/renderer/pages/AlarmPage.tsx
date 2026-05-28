import { useEffect, useState } from 'react'
import { useAlarmStore } from '../stores/useAlarmStore'
import AlarmForm from '../components/alarms/AlarmForm'

export default function AlarmPage() {
  const { alarms, loadAlarms, createAlarm, updateAlarm, deleteAlarm, toggleAlarm } = useAlarmStore()
  const [showForm, setShowForm] = useState(false)
  const [editingAlarm, setEditingAlarm] = useState<any>(null)

  useEffect(() => { loadAlarms() }, [])

  const handleSave = async (data: any) => {
    if (editingAlarm) {
      await updateAlarm({ ...editingAlarm, ...data })
    } else {
      await createAlarm(data)
    }
    setShowForm(false)
    setEditingAlarm(null)
  }

  const enabledAlarms = alarms.filter(a => a.enabled)
  const disabledAlarms = alarms.filter(a => !a.enabled)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-kitty">⏰ 我的闹钟</h2>
        <button onClick={() => { setEditingAlarm(null); setShowForm(true) }}
          className="btn-kitty text-lg px-4">+ 添加</button>
      </div>

      {alarms.length === 0 && (
        <div className="text-center py-16 opacity-40">
          <div className="text-6xl mb-4">🐱</div>
          <p className="font-kitty">还没有闹钟，快来添加一个吧~</p>
        </div>
      )}

      {/* Enabled alarms */}
      {enabledAlarms.map(alarm => (
        <div key={alarm.id} className="card flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => toggleAlarm(alarm.id)}
              className="w-5 h-5 rounded-full transition-all cursor-pointer"
              style={{ background: 'var(--primary)' }} />
            <div>
              <span className="text-3xl font-kitty" style={{ color: 'var(--kitty-charcoal)' }}>
                {String(alarm.hour).padStart(2, '0')}:{String(alarm.minute).padStart(2, '0')}
              </span>
              <span className="ml-3 text-sm font-kitty opacity-60">{alarm.label}</span>
            </div>
          </div>
          <div className="flex gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <button onClick={() => { setEditingAlarm(alarm); setShowForm(true) }}
              className="px-3 py-1 rounded-xl text-xs font-kitty bg-white/50 hover:bg-white transition-all cursor-pointer">编辑</button>
            <button onClick={() => deleteAlarm(alarm.id)}
              className="px-3 py-1 rounded-xl text-xs font-kitty bg-red-50 text-red-400 hover:bg-red-100 transition-all cursor-pointer">删除</button>
          </div>
        </div>
      ))}

      {/* Disabled alarms */}
      {disabledAlarms.length > 0 && (
        <>
          <h3 className="text-sm font-kitty opacity-40 mt-6">已关闭</h3>
          {disabledAlarms.map(alarm => (
            <div key={alarm.id} className="card flex items-center justify-between opacity-50">
              <div className="flex items-center gap-4">
                <button onClick={() => toggleAlarm(alarm.id)}
                  className="w-5 h-5 rounded-full border-2 transition-all cursor-pointer"
                  style={{ borderColor: 'rgba(0,0,0,0.2)' }} />
                <span className="text-3xl font-kitty">
                  {String(alarm.hour).padStart(2, '0')}:{String(alarm.minute).padStart(2, '0')}
                </span>
                <span className="ml-3 text-sm font-kitty">{alarm.label}</span>
              </div>
              <div className="flex gap-2 opacity-60 hover:opacity-100 transition-opacity">
                <button onClick={() => { setEditingAlarm(alarm); setShowForm(true) }}
                  className="px-3 py-1 rounded-xl text-xs font-kitty bg-white/50 hover:bg-white transition-all cursor-pointer">编辑</button>
                <button onClick={() => deleteAlarm(alarm.id)}
                  className="px-3 py-1 rounded-xl text-xs font-kitty bg-red-50 text-red-400 hover:bg-red-100 transition-all cursor-pointer">删除</button>
              </div>
            </div>
          ))}
        </>
      )}

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-40 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.3)' }}
          onClick={e => { if (e.target === e.currentTarget) { setShowForm(false); setEditingAlarm(null) } }}>
          <div className="card w-96 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <AlarmForm
              initial={editingAlarm}
              onSave={handleSave}
              onCancel={() => { setShowForm(false); setEditingAlarm(null) }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
