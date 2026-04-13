import { useEntries } from '@/hooks/useEntries'
import { EntryCard } from './EntryCard'
import { UploadDropzone } from './UploadDropzone'
import { cn } from '@/lib/utils'

interface EntryTimelineProps {
  sessionId: string
  sessionTitle: string
  className?: string
}

export function EntryTimeline({ sessionId, sessionTitle, className }: EntryTimelineProps) {
  const { data: entries, isLoading, isError } = useEntries(sessionId)

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">{sessionTitle}</h2>
        <span className="text-sm text-gray-500">
          {entries?.length ?? 0} {entries?.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      <UploadDropzone sessionId={sessionId} />

      {isLoading && (
        <p className="text-sm text-gray-500 text-center py-8">Loading entries…</p>
      )}

      {isError && (
        <p className="text-sm text-red-500 text-center py-8">Failed to load entries.</p>
      )}

      {entries && entries.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-8">
          No entries yet. Upload an image to start tracking.
        </p>
      )}

      {entries && entries.length > 0 && (
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
          <ol className="space-y-6 pl-12">
            {entries.map((entry) => (
              <li key={entry.id} className="relative">
                {/* dot */}
                <div className="absolute -left-8 top-4 h-3 w-3 rounded-full border-2 border-white bg-gray-400 shadow" />
                <EntryCard entry={entry} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
