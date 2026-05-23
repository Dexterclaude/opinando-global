import { cn, levelColor } from '../../lib/utils'
import type { UserLevel, Badge } from '../../types'

interface LevelBadgeProps {
  level: UserLevel
  size?: 'sm' | 'md' | 'lg'
}

export function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const sizes = { sm: 'text-xs px-2 py-0.5', md: 'text-sm px-3 py-1', lg: 'text-base px-4 py-1.5' }

  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full font-bold text-white', sizes[size], levelColor(level))}>
      <LevelIcon level={level} />
      {level}
    </span>
  )
}

function LevelIcon({ level }: { level: UserLevel }) {
  const icons: Record<UserLevel, string> = {
    Iniciante: '🌱',
    Participante: '⭐',
    Engajado: '🔵',
    Influente: '💜',
    Especialista: '🔥',
    Mestre: '👑',
  }
  return <span>{icons[level]}</span>
}

interface AchievementCardProps {
  badge: Badge
  unlocked?: boolean
}

export function AchievementCard({ badge, unlocked = true }: AchievementCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-2 p-4 rounded-xl border text-center transition-all',
        unlocked
          ? 'bg-gradient-to-b from-yellow-50 to-white border-yellow-200 shadow-sm'
          : 'bg-slate-50 border-slate-200 opacity-50 grayscale'
      )}
    >
      <span className="text-3xl">{badge.icon}</span>
      <div>
        <p className="text-sm font-semibold text-slate-900">{badge.name}</p>
        <p className="text-xs text-slate-500 mt-0.5">{badge.description}</p>
      </div>
      {unlocked && badge.unlockedAt && (
        <span className="text-xs text-yellow-600 font-medium">Desbloqueado ✓</span>
      )}
    </div>
  )
}
