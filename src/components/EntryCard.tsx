import { getImageUrl } from '@/api/entries'
import { useAuthStore } from '@/store/authStore'
import { VerdictBadge } from './VerdictBadge'
import { cn } from '@/lib/utils'
import type { Entry } from '@/types'

interface EntryCardProps {
  entry: Entry
  className?: string
}

export function EntryCard({ entry, className }: EntryCardProps) {
  const credentials = useAuthStore((s) => s.credentials)

  // Build a URL with Basic auth baked in via the proxy — browsers can't send
  // custom headers on <img>, so we encode credentials in the URL for the dev
  // proxy. In production, replace with pre-signed URLs or a cookie-based approach.
  const imageUrl = credentials
    ? getImageUrl(entry.id)
    : null

  return (
    <div className={cn('rounded-lg border bg-white shadow-sm overflow-hidden', className)}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`Entry ${entry.sequenceNo}`}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            #{entry.sequenceNo}
          </span>
          <VerdictBadge verdict={entry.comparisonVerdict} />
        </div>

        {entry.detectedClass && (
          <p className="text-sm font-semibold text-gray-900">
            {entry.detectedClass}
            {entry.detectedSubclass && (
              <span className="font-normal text-gray-500"> — {entry.detectedSubclass}</span>
            )}
          </p>
        )}

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Severity</span>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'h-1.5 w-4 rounded-full',
                  i < entry.severityLevel ? 'bg-orange-400' : 'bg-gray-200'
                )}
              />
            ))}
          </div>
        </div>

        {entry.descriptionSnapshot && (
          <p className="text-xs text-gray-600 line-clamp-3">{entry.descriptionSnapshot}</p>
        )}

        {entry.comparisonText && entry.comparisonVerdict !== 'FIRST' && (
          <p className="text-xs text-gray-500 italic">{entry.comparisonText}</p>
        )}

        <p className="text-xs text-gray-400">
          {new Date(entry.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  )
}
