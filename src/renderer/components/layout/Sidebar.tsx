const navItems = [
  { id: 'alarms' as const, icon: '⏰', label: '闹钟' },
  { id: 'reminders' as const, icon: '📌', label: '提醒' },
  { id: 'todos' as const, icon: '✅', label: '待办' },
  { id: 'pomodoro' as const, icon: '⏱️', label: '倒计时' },
  { id: 'habits' as const, icon: '🔥', label: '习惯' },
  { id: 'settings' as const, icon: '⚙️', label: '设置' },
]

interface Props {
  activePage: string
  onNavigate: (page: any) => void
}

export default function Sidebar({ activePage, onNavigate }: Props) {
  return (
    <div className="flex flex-col items-center w-20 py-6 gap-3" style={{ background: 'var(--sidebar-bg)' }}>
      {/* App logo */}
      <div className="text-3xl mb-4 animate-float">🐱</div>

      {navItems.map(item => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center gap-0.5
                     transition-all duration-200 cursor-pointer no-drag"
          style={{
            background: activePage === item.id ? 'var(--primary)' : 'transparent',
            transform: activePage === item.id ? 'scale(1.05)' : 'scale(1)',
          }}
          title={item.label}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-xs font-kitty"
            style={{ color: activePage === item.id ? 'white' : 'var(--kitty-charcoal)' }}
          >
            {item.label}
          </span>
        </button>
      ))}

      {/* Minimize to tray */}
      <button
        onClick={() => window.api.window.minimizeToTray()}
        className="mt-auto w-10 h-10 rounded-xl flex items-center justify-center
                   hover:bg-white/50 transition-all cursor-pointer no-drag text-lg"
        title="最小化到托盘"
      >
        🙈
      </button>
    </div>
  )
}
