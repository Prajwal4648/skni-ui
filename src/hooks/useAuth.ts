import { useAuthStore } from '@/store/authStore'
import { getMe, signup } from '@/api/auth'
import type { SignupPayload } from '@/types'

export function useAuth() {
  const { user, setAuth, clearAuth } = useAuthStore()

  async function login(email: string, password: string) {
    const me = await getMe(email, password)
    setAuth(me, { email, password })
    return me
  }

  async function register(payload: SignupPayload) {
    await signup(payload)
    return login(payload.email, payload.password)
  }

  function logout() {
    clearAuth()
  }

  return { user, login, register, logout, isAuthenticated: user !== null }
}
