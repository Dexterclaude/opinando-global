import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '../types'
import { mockUsers, currentUser } from '../lib/mockData'

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (data: Partial<User>) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email, _password) => {
        set({ isLoading: true })
        await new Promise((r) => setTimeout(r, 800))
        const found = mockUsers.find((u) => u.email === email) ?? currentUser
        set({ user: found, isAuthenticated: true, isLoading: false })
        return true
      },

      register: async (name, email, _password) => {
        set({ isLoading: true })
        await new Promise((r) => setTimeout(r, 1000))
        const newUser: User = {
          id: `u_${Date.now()}`,
          name,
          email,
          role: 'user',
          level: 'Iniciante',
          points: 0,
          xp: 0,
          badges: [],
          surveysCreated: 0,
          votesGiven: 0,
          commentsCount: 0,
          joinedAt: new Date().toISOString(),
          isVerified: false,
        }
        set({ user: newUser, isAuthenticated: true, isLoading: false })
        return true
      },

      logout: () => set({ user: null, isAuthenticated: false }),

      updateUser: (data) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        })),
    }),
    { name: 'brasil-opina-auth' }
  )
)
