import { useEffect } from 'react'
import { useSettingsStore } from '../stores/useSettingsStore'

const themes = [
  { id: 'pastel-pink', label: '🌸 粉色', color: '#FFB5C2' },
  { id: 'pastel-blue', label: '🌊 蓝色', color: '#B8D8F0' },
  { id: 'pastel-purple', label: '💜 紫色', color: '#E8D5F5' },
  { id: 'pastel-mint', label: '🌿 薄荷', color: '#B8E8D0' },
]

export default function SettingsPage() {
  const { settings, loadSettings, updateSettings } = useSettingsStore()

  useEffect(() => { loadSettings() }, [])

  if (!settings) return <div className="text-center py-16 opacity-40">加载中...</div>

  const toggle = (key: string) => {
    updateSettings({ [key]: !(settings as any)[key] })
  }

  return (
    <div className="space-y-6 max-w-lg">
      <h2 className="text-2xl font-kitty">⚙️ 设置</h2>

      {/* Theme */}
      <div className="card">
        <h3 className="font-kitty text-sm mb-3 opacity-60">主题颜色</h3>
        <div className="flex gap-3">
          {themes.map(t => (
            <button key={t.id} onClick={() => updateSettings({ theme: t.id })}
              className="flex flex-col items-center gap-1 transition-all hover:scale-105 cursor-pointer">
              <div className="w-12 h-12 rounded-2xl border-2 transition-all"
                style={{
                  background: t.color,
                  borderColor: settings.theme === t.id ? 'var(--kitty-charcoal)' : 'transparent',
                }} />
              <span className="text-xs font-kitty">{t.label.split(' ')[1]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Behavior */}
      <div className="card space-y-3">
        <h3 className="font-kitty text-sm mb-3 opacity-60">行为设置</h3>

        {[
          { key: 'minimizeToTray', label: '最小化到托盘', desc: '最小化时隐藏到系统托盘' },
          { key: 'closeToTray', label: '关闭到托盘', desc: '点击关闭按钮时隐藏到托盘而非退出' },
          { key: 'startMinimized', label: '开机最小化启动', desc: '启动时不显示窗口' },
          { key: 'soundEnabled', label: '启用音效', desc: '闹钟和提醒播放声音' },
          { key: 'notificationEnabled', label: '启用通知', desc: '显示系统通知' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <p className="font-kitty text-sm">{label}</p>
              <p className="text-xs opacity-40">{desc}</p>
            </div>
            <button
              onClick={() => toggle(key)}
              className="w-12 h-7 rounded-full transition-all cursor-pointer relative"
              style={{
                background: (settings as any)[key] ? 'var(--primary)' : '#ddd',
              }}
            >
              <div className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all"
                style={{
                  left: (settings as any)[key] ? 'calc(100% - 25px)' : '2px',
                }}
              />
            </button>
          </div>
        ))}
      </div>

      {/* About */}
      <div className="card text-center">
        <p className="font-kitty text-sm">🐱 小猫闹钟 v1.0.0</p>
        <p className="text-xs opacity-40 mt-1">每天都要元气满满喵~</p>
      </div>
    </div>
  )
}
