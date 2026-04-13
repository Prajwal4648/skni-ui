import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SessionList } from '@/components/SessionList'
import { EntryTimeline } from '@/components/EntryTimeline'
import { useAuth } from '@/hooks/useAuth'
import type { Session } from '@/types'

export function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex h-screen flex-col">
      {/* Top nav */}
      <header className="flex items-center justify-between border-b bg-white px-6 py-3">
        <h1 className="text-lg font-bold text-gray-900">SkinTrack</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">{user?.name}</span>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-gray-800"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <SessionList
          selectedId={selectedSession?.id ?? null}
          onSelect={setSelectedSession}
          className="w-64 shrink-0 overflow-y-auto border-r bg-white p-4"
        />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {selectedSession ? (
            <EntryTimeline
              sessionId={selectedSession.id}
              sessionTitle={selectedSession.title}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-sm text-gray-400">
                Select a session or create a new one to get started.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
