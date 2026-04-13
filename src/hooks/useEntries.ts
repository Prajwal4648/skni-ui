import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addEntry, getEntries } from '@/api/entries'

export function useEntries(sessionId: string) {
  return useQuery({
    queryKey: ['entries', sessionId],
    queryFn: () => getEntries(sessionId),
    enabled: !!sessionId,
  })
}

export function useAddEntry(sessionId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => addEntry(sessionId, file),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['entries', sessionId] })
      qc.invalidateQueries({ queryKey: ['sessions', sessionId] })
    },
  })
}
