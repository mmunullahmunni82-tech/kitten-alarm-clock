interface Props {
  value: { type: string; days: number[] }
  onChange: (rule: { type: string; days: number[] }) => void
}

const dayLabels = ['日', '一', '二', '三', '四', '五', '六']

export default function RecurringRulePicker({ value, onChange }: Props) {
  const types = [
    { id: 'once', label: '一次性' },
    { id: 'daily', label: '每天' },
    { id: 'weekdays', label: '工作日' },
    { id: 'weekends', label: '周末' },
    { id: 'custom', label: '自定义' },
  ]

  return (
    <div className="space-y-2">
      <label className="text-xs font-kitty opacity-60">重复规则</label>
      <div className="flex flex-wrap gap-1.5">
        {types.map(t => (
          <button
            key={t.id}
            onClick={() => onChange({ ...value, type: t.id })}
            className="px-3 py-1 rounded-xl text-xs font-kitty transition-all cursor-pointer"
            style={{
              background: value.type === t.id ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
              color: value.type === t.id ? 'white' : 'var(--kitty-charcoal)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      {value.type === 'custom' && (
        <div className="flex gap-1.5 mt-2">
          {dayLabels.map((label, i) => (
            <button
              key={i}
              onClick={() => {
                const days = value.days.includes(i)
                  ? value.days.filter(d => d !== i)
                  : [...value.days, i]
                onChange({ ...value, days })
              }}
              className="w-8 h-8 rounded-full text-xs font-kitty transition-all cursor-pointer"
              style={{
                background: value.days.includes(i) ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
                color: value.days.includes(i) ? 'white' : 'var(--kitty-charcoal)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
