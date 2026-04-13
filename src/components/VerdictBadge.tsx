import { cn } from '@/lib/utils'
import type { ComparisonVerdict } from '@/types'

interface VerdictBadgeProps {
  verdict: ComparisonVerdict
  className?: string
}

const VERDICT_CONFIG: Record<ComparisonVerdict, { label: string; classes: string }> = {
  FIRST:        { label: 'First entry',    classes: 'bg-blue-100 text-blue-800' },
  IMPROVED:     { label: 'Improved',       classes: 'bg-green-100 text-green-800' },
  WORSENED:     { label: 'Worsened',       classes: 'bg-red-100 text-red-800' },
  UNCHANGED:    { label: 'Unchanged',      classes: 'bg-gray-100 text-gray-700' },
  CLASS_CHANGE: { label: 'Condition changed', classes: 'bg-yellow-100 text-yellow-800' },
}

export function VerdictBadge({ verdict, className }: VerdictBadgeProps) {
  const { label, classes } = VERDICT_CONFIG[verdict]
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        classes,
        className
      )}
    >
      {label}
    </span>
  )
}
