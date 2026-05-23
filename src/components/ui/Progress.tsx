import { cn } from '../../lib/utils'

interface ProgressProps {
  value: number
  max?: number
  className?: string
  color?: 'green' | 'blue' | 'purple' | 'orange' | 'red'
  size?: 'sm' | 'md'
  showLabel?: boolean
  animated?: boolean
}

export function Progress({
  value,
  max = 100,
  className,
  color = 'green',
  size = 'md',
  showLabel,
  animated,
}: ProgressProps) {
  const pct = Math.min(100, Math.round((value / max) * 100))

  const colors = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500',
  }

  const heights = { sm: 'h-1.5', md: 'h-2.5' }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('flex-1 bg-slate-100 rounded-full overflow-hidden', heights[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500', colors[color], animated && 'animate-pulse')}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-slate-600 w-8 text-right">{pct}%</span>
      )}
    </div>
  )
}
