import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'

interface Credentials {
  email: string
  password: string
}

interface AuthState {
  user: User | null
  credentials: Credentials | null
  setAuth: (user: User, credentials: Credentials) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      credentials: null,
      setAuth: (user, credentials) => set({ user, credentials }),
      clearAuth: () => set({ user: null, credentials: null }),
    }),
    {
      name: 'skin-auth',
      // Only persist the minimum needed — never store raw password in production
      partialize: (state) => ({
        user: state.user,
        credentials: state.credentials,
      }),
    }
  )
)
