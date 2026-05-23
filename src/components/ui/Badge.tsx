import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'green' | 'blue' | 'red' | 'yellow' | 'purple' | 'gray' | 'orange'
  size?: 'sm' | 'md'
}

export function Badge({ className, variant = 'gray', size = 'sm', ...props }: BadgeProps) {
  const variants = {
    green: 'bg-green-100 text-green-700',
    blue: 'bg-blue-100 text-blue-700',
    red: 'bg-red-100 text-red-700',
    yellow: 'bg-yellow-100 text-yellow-700',
    purple: 'bg-purple-100 text-purple-700',
    gray: 'bg-slate-100 text-slate-600',
    orange: 'bg-orange-100 text-orange-700',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  }

  return (
    <span
      className={cn('inline-flex items-center gap-1 font-medium rounded-full', variants[variant], sizes[size], className)}
      {...props}
    />
  )
}
