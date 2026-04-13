import axios from 'axios'
import { useAuthStore } from '@/store/authStore'

export const api = axios.create({
  baseURL: '/api',
})

// Attach Basic auth header from the store on every request
api.interceptors.request.use((config) => {
  const credentials = useAuthStore.getState().credentials
  if (credentials) {
    const token = btoa(`${credentials.email}:${credentials.password}`)
    config.headers.Authorization = `Basic ${token}`
  }
  return config
})
