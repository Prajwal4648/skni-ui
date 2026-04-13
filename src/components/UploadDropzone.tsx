import { useRef, useState } from 'react'
import { useAddEntry } from '@/hooks/useEntries'
import { cn } from '@/lib/utils'
import { Upload } from 'lucide-react'

interface UploadDropzoneProps {
  sessionId: string
  className?: string
}

export function UploadDropzone({ sessionId, className }: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { mutate: upload, isPending, isError, error } = useAddEntry(sessionId)

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return
    upload(files[0])
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className={cn('space-y-2', className)}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-8 text-center cursor-pointer transition-colors',
          isDragging ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100',
          isPending && 'pointer-events-none opacity-60'
        )}
      >
        <Upload className="h-6 w-6 text-gray-400" />
        <p className="text-sm text-gray-600">
          {isPending ? 'Analysing image…' : 'Drop an image or click to upload'}
        </p>
        <p className="text-xs text-gray-400">JPEG, PNG up to 10 MB</p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {isError && (
        <p className="text-xs text-red-500">
          Upload failed:{' '}
          {error instanceof Error ? error.message : 'please try again'}
        </p>
      )}
    </div>
  )
}
