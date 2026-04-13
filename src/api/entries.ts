import { api } from './index'
import type { Entry } from '@/types'

export async function getEntries(sessionId: string): Promise<Entry[]> {
  const { data } = await api.get<Entry[]>(`/sessions/${sessionId}/entries`)
  return data
}

export async function addEntry(sessionId: string, file: File): Promise<Entry> {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post<Entry>(`/sessions/${sessionId}/entries`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

// Returns a URL that can be used directly in <img src> — includes auth header via axios
// For image display, use getImageUrl() and let the browser handle it via the proxy
export function getImageUrl(entryId: string): string {
  return `/api/entries/${entryId}/image`
}
