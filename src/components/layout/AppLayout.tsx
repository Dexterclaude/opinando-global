import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { ToastContainer } from '../ui/Toast'
import { useUIStore } from '../../store/uiStore'
import { useEffect } from 'react'

export function AppLayout() {
  const { theme, setOnlineCount } = useUIStore()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount(Math.floor(1200 + Math.random() * 200))
    }, 15000)
    return () => clearInterval(interval)
  }, [setOnlineCount])

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <div className="flex h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Outlet />
          </div>
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}
