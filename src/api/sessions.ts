import { api } from './index'
import type { Session, SessionDetail } from '@/types'

export async function getSessions(): Promise<Session[]> {
  const { data } = await api.get<Session[]>('/sessions')
  return data
}

export async function getSession(id: string): Promise<SessionDetail> {
  const { data } = await api.get<SessionDetail>(`/sessions/${id}`)
  return data
}

export async function createSession(title: string): Promise<Session> {
  const { data } = await api.post<Session>('/sessions', { title })
  return data
}

export async function deleteSession(id: string): Promise<void> {
  await api.delete(`/sessions/${id}`)
}
