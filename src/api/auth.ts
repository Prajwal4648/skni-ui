import axios from 'axios'
import type { SignupPayload, User } from '@/types'

// Signup uses a plain instance — no auth header needed
const plain = axios.create({ baseURL: '/api' })

export async function signup(payload: SignupPayload): Promise<User> {
  const { data } = await plain.post<User>('/auth/signup', payload)
  return data
}

// Verifies Basic credentials and returns the current user
export async function getMe(email: string, password: string): Promise<User> {
  const token = btoa(`${email}:${password}`)
  const { data } = await plain.get<User>('/auth/me', {
    headers: { Authorization: `Basic ${token}` },
  })
  return data
}
