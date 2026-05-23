import { cn } from '../../lib/utils'
import type { User } from '../../types'

interface AvatarProps {
  user?: Partial<User>
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const sizes = {
  xs: 'size-6 text-xs',
  sm: 'size-8 text-sm',
  md: 'size-10 text-base',
  lg: 'size-14 text-xl',
  xl: 'size-20 text-3xl',
}

export function Avatar({ user, size = 'md', className }: AvatarProps) {
  const initials = user?.name
    ?.split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className={cn(
        'relative rounded-full overflow-hidden bg-green-600 flex items-center justify-center shrink-0',
        sizes[size],
        className
      )}
    >
      {user?.avatar ? (
        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
      ) : (
        <span className="font-semibold text-white">{initials ?? '?'}</span>
      )}
      {user?.isVerified && size !== 'xs' && (
        <span className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-white rounded-full" />
      )}
    </div>
  )
}
