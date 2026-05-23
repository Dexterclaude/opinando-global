import { Bell, Search, Menu, Wifi, Moon, Sun, Plus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useUIStore } from '../../store/uiStore'
import { useAuthStore } from '../../store/authStore'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { formatNumber } from '../../lib/utils'

export function Header() {
  const { theme, toggleTheme, notifications, markAllRead, toggleSidebar, realtimeOnline } = useUIStore()
  const { user, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [showNotifs, setShowNotifs] = useState(false)
  const [search, setSearch] = useState('')

  const unread = notifications.filter((n) => !n.isRead).length

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) navigate(`/feed?q=${encodeURIComponent(search.trim())}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 h-16 flex items-center px-4 gap-4">
      <button
        onClick={toggleSidebar}
        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <Link to="/" className="flex items-center gap-2 shrink-0">
        <div className="size-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
          BO
        </div>
        <span className="font-bold text-slate-900 hidden sm:block">Brasil Opina</span>
      </Link>

      <form onSubmit={handleSearch} className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar pesquisas..."
          className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </form>

      <div className="flex items-center gap-2 ml-auto">
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-green-600 font-medium">
          <Wifi className="size-3.5" />
          <span>{formatNumber(realtimeOnline)} online</span>
        </div>

        {isAuthenticated && (
          <Button size="sm" onClick={() => navigate('/criar')} className="hidden sm:flex">
            <Plus className="size-4" />
            Criar
          </Button>
        )}

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
        >
          {theme === 'light' ? <Moon className="size-5" /> : <Sun className="size-5" />}
        </button>

        {isAuthenticated && (
          <div className="relative">
            <button
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
            >
              <Bell className="size-5" />
              {unread > 0 && (
                <span className="absolute top-1 right-1 size-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center leading-none">
                  {unread}
                </span>
              )}
            </button>

            {showNotifs && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowNotifs(false)} />
                <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <span className="font-semibold text-sm text-slate-900">Notificações</span>
                    {unread > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-xs text-green-600 hover:text-green-700 font-medium"
                      >
                        Marcar todas como lidas
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`px-4 py-3 flex gap-3 text-sm ${!n.isRead ? 'bg-green-50' : ''}`}
                      >
                        <div className="shrink-0 mt-0.5">
                          {n.type === 'badge' && '🏆'}
                          {n.type === 'vote' && '🗳️'}
                          {n.type === 'comment' && '💬'}
                          {n.type === 'level_up' && '⭐'}
                          {n.type === 'survey_approved' && '✅'}
                        </div>
                        <div>
                          <p className="text-slate-700">{n.message}</p>
                        </div>
                        {!n.isRead && (
                          <div className="shrink-0 size-2 bg-green-500 rounded-full mt-1.5" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {isAuthenticated ? (
          <Link to="/perfil">
            <Avatar user={user ?? undefined} size="sm" />
          </Link>
        ) : (
          <Link to="/auth">
            <Button size="sm">Entrar</Button>
          </Link>
        )}
      </div>
    </header>
  )
}
