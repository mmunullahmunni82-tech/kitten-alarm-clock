interface Props {
  streak: number
}

const colors: Record<string, { bg: string; text: string; emoji: string }> = {
  none: { bg: '#eee', text: '#999', emoji: '💤' },
  bronze: { bg: '#FDEBD0', text: '#B9770E', emoji: '🔥' },
  silver: { bg: '#E5E7EB', text: '#6B7280', emoji: '✨' },
  gold: { bg: '#FEF3C7', text: '#D97706', emoji: '⭐' },
  diamond: { bg: '#E0F2FE', text: '#0284C7', emoji: '💎' },
}

function getColor(streak: number): typeof colors['none'] {
  if (streak >= 30) return colors.diamond
  if (streak >= 15) return colors.gold
  if (streak >= 7) return colors.silver
  if (streak >= 3) return colors.bronze
  return colors.none
}

export default function StreakBadge({ streak }: Props) {
  const c = getColor(streak)
  return (
    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-kitty"
      style={{ background: c.bg, color: c.text }}>
      {c.emoji} {streak}
    </span>
  )
}
