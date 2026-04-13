import { useState } from 'react'
import { useCreateSession, useDeleteSession, useSessions } from '@/hooks/useSessions'
import { cn } from '@/lib/utils'
import { Plus, Trash2 } from 'lucide-react'
import type { Session } from '@/types'

interface SessionListProps {
  selectedId: string | null
  onSelect: (session: Session) => void
  className?: string
}

export function SessionList({ selectedId, onSelect, className }: SessionListProps) {
  const { data: sessions, isLoading } = useSessions()
  const { mutate: create, isPending: isCreating } = useCreateSession()
  const { mutate: remove } = useDeleteSession()
  const [newTitle, setNewTitle] = useState('')

  function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    create(title, { onSuccess: () => setNewTitle('') })
  }

  return (
    <aside className={cn('flex flex-col gap-4', className)}>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        Sessions
      </h2>

      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New session…"
          className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={isCreating || !newTitle.trim()}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
        </button>
      </form>

      {isLoading && (
        <p className="text-sm text-gray-400">Loading…</p>
      )}

      <ul className="space-y-1">
        {sessions?.map((session) => (
          <li key={session.id}>
            <div
              className={cn(
                'group flex items-center justify-between rounded-md px-3 py-2 text-sm cursor-pointer',
                selectedId === session.id
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              )}
              onClick={() => onSelect(session)}
            >
              <span className="truncate">{session.title}</span>
              <button
                onClick={(e) => { e.stopPropagation(); remove(session.id) }}
                className="ml-2 hidden group-hover:block text-gray-400 hover:text-red-500"
                aria-label={`Delete ${session.title}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {sessions?.length === 0 && !isLoading && (
        <p className="text-sm text-gray-400">No sessions yet.</p>
      )}
    </aside>
  )
}
