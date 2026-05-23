import { NavLink } from 'react-router-dom'
import {
  Home, BarChart2, TrendingUp, Trophy, User, Settings,
  Shield, PlusCircle, LogIn, LogOut, X,
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useUIStore } from '../../store/uiStore'
import { Avatar } from '../ui/Avatar'
import { Progress } from '../ui/Progress'
import { levelColor, xpToNextLevel, formatNumber } from '../../lib/utils'
import { cn } from '../../lib/utils'

interface NavItem {
  to: string
  icon: React.ElementType
  label: string
  requireAuth?: boolean
  adminOnly?: boolean
}

const navItems: NavItem[] = [
  { to: '/', icon: Home, label: 'Início' },
  { to: '/feed', icon: BarChart2, label: 'Feed de Pesquisas' },
  { to: '/trending', icon: TrendingUp, label: 'Em Alta' },
  { to: '/rankings', icon: Trophy, label: 'Rankings' },
  { to: '/criar', icon: PlusCircle, label: 'Criar Pesquisa', requireAuth: true },
  { to: '/perfil', icon: User, label: 'Meu Perfil', requireAuth: true },
  { to: '/admin', icon: Shield, label: 'Painel Admin', adminOnly: true },
]

export function Sidebar() {
  const { user, isAuthenticated, logout } = useAuthStore()
  const { sidebarOpen, toggleSidebar } = useUIStore()

  const xpInfo = user ? xpToNextLevel(user.xp) : null

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
      isActive
        ? 'bg-green-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    )

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={cn(
          'fixed left-0 top-16 bottom-0 z-30 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:translate-x-0 lg:static lg:h-[calc(100vh-4rem)]'
        )}
      >
        <button
          onClick={toggleSidebar}
          className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 lg:hidden"
        >
          <X className="size-4" />
        </button>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems
            .filter((item) => {
              if (item.adminOnly) return user?.role === 'admin' || user?.role === 'moderator'
              if (item.requireAuth) return isAuthenticated
              return true
            })
            .map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                <item.icon className="size-4 shrink-0" />
                {item.label}
              </NavLink>
            ))}
        </div>

        {isAuthenticated && user ? (
          <div className="border-t border-slate-100 p-4 space-y-3">
            <div className="flex items-center gap-3">
              <Avatar user={user} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                <div className="flex items-center gap-1.5">
                  <span className={cn('size-2 rounded-full', levelColor(user.level))} />
                  <p className="text-xs text-slate-500">{user.level}</p>
                </div>
              </div>
            </div>
            {xpInfo && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>XP: {formatNumber(xpInfo.current)}</span>
                  <span>{formatNumber(xpInfo.next)}</span>
                </div>
                <Progress value={xpInfo.current} max={xpInfo.next} size="sm" color="green" />
              </div>
            )}
            <div className="flex gap-2">
              <NavLink to="/perfil" className={cn(navLinkClass({ isActive: false }), 'flex-1 justify-center')}>
                <Settings className="size-4" />
                Configurações
              </NavLink>
              <button
                onClick={logout}
                className="p-2.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                title="Sair"
              >
                <LogOut className="size-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="border-t border-slate-100 p-4">
            <NavLink
              to="/auth"
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors justify-center"
            >
              <LogIn className="size-4" />
              Entrar / Cadastrar
            </NavLink>
          </div>
        )}
      </aside>
    </>
  )
}
