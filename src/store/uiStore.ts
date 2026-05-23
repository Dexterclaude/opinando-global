import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Notification } from '../types'
import { mockNotifications } from '../lib/mockData'

interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  message: string
}

interface UIStore {
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  notifications: Notification[]
  toasts: Toast[]
  realtimeOnline: number
  toggleTheme: () => void
  toggleSidebar: () => void
  markAllRead: () => void
  markRead: (id: string) => void
  addToast: (type: Toast['type'], message: string) => void
  removeToast: (id: string) => void
  setOnlineCount: (n: number) => void
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      theme: 'light',
      sidebarOpen: true,
      notifications: mockNotifications,
      toasts: [],
      realtimeOnline: 1247,

      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),

      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      markAllRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        })),

      markRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n
          ),
        })),

      addToast: (type, message) => {
        const id = `toast_${Date.now()}`
        set((state) => ({ toasts: [...state.toasts, { id, type, message }] }))
        setTimeout(() => {
          set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
        }, 4000)
      },

      removeToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

      setOnlineCount: (n) => set({ realtimeOnline: n }),
    }),
    { name: 'brasil-opina-ui', partialize: (s) => ({ theme: s.theme }) }
  )
)
