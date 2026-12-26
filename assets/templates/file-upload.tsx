'use client'

/**
 * 檔案上傳（拖放、點選、貼上、進度、重試、取消）。底層：react-dropzone v20
 * 前端檢查只是體驗；檔案類型與大小一定要在伺服器再驗一次。
 */
import { FileText, RotateCw, Upload, X } from 'lucide-react'
import * as React from 'react'
import { ErrorCode, useDropzone, type Accept } from 'react-dropzone'
import { cn } from './cn'

type UploadFn = (file: File, options: { signal: AbortSignal; onProgress: (ratio: number) => void }) => Promise<void>
type Entry = {
  id: string
  file: File
  preview?: string
  status: 'uploading' | 'done' | 'error'
  progress: number
  error?: string
}

type FileUploadProps = {
  label: string
  /** 例：{ 'image/*': ['.png', '.jpg'], 'application/pdf': ['.pdf'] } */
  accept?: Accept
  /** 給人看的格式說明，例：「PNG、JPG、PDF」 */
  acceptLabel: string
  maxSize?: number
  maxFiles?: number
  upload: UploadFn
}

export function FileUpload({
  label,
  accept,
  acceptLabel,
  maxSize = 10 * 1024 * 1024,
  maxFiles = 10,
  upload,
}: FileUploadProps) {
  const [entries, setEntries] = React.useState<Entry[]>([])
  const controllers = React.useRef(new Map<string, AbortController>())
  const previews = React.useRef(new Set<string>())
  const hintId = React.useId()

  React.useEffect(() => {
    const running = controllers.current
    const urls = previews.current
    return () => {
      running.forEach((controller) => controller.abort())
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const patch = (id: string, change: Partial<Entry>) =>
    setEntries((list) => list.map((entry) => (entry.id === id ? { ...entry, ...change } : entry)))

  const start = async (entry: Entry) => {
    const controller = new AbortController()
    controllers.current.set(entry.id, controller)
    patch(entry.id, { status: 'uploading', progress: 0, error: undefined })
    try {
      await upload(entry.file, {
        signal: controller.signal,
        onProgress: (progress) => patch(entry.id, { progress }),
      })
      patch(entry.id, { status: 'done', progress: 1 })
    } catch (error) {
      if (controller.signal.aborted) return
      patch(entry.id, { status: 'error', error: error instanceof Error ? error.message : '上傳失敗' })
    } finally {
      controllers.current.delete(entry.id)
    }
  }

  const remove = (entry: Entry) => {
    controllers.current.get(entry.id)?.abort()
    if (entry.preview) {
      URL.revokeObjectURL(entry.preview)
      previews.current.delete(entry.preview)
    }
    setEntries((list) => list.filter((item) => item.id !== entry.id))
  }

  const remaining = Math.max(0, maxFiles - entries.length)
  const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections } = useDropzone({
    accept,
    maxSize,
    maxFiles: remaining,
    disabled: remaining === 0,
    onDrop: (accepted) => {
      const next = accepted.map((file): Entry => {
        const preview = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
        if (preview) previews.current.add(preview)
        return { id: crypto.randomUUID(), file, preview, status: 'uploading', progress: 0 }
      })
      setEntries((list) => [...list, ...next])
      next.forEach(start)
    },
    getErrorMessage: (error, file) => {
      if (error.code === ErrorCode.FileTooLarge) return `檔案 ${formatBytes(file.size)}，上限是 ${formatBytes(maxSize)}`
      if (error.code === ErrorCode.FileInvalidType) return `只接受 ${acceptLabel}`
      if (error.code === ErrorCode.TooManyFiles) return `最多 ${maxFiles} 個檔案`
      return error.message
    },
  })

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3">
      <div
        {...getRootProps({
          role: 'button',
          'aria-label': label,
          'aria-describedby': hintId,
          'aria-disabled': remaining === 0,
          className: cn(
            'grid min-h-36 place-items-center rounded-surface border border-dashed border-input bg-card p-6 text-center transition-colors',
            isDragActive && 'border-primary bg-accent',
            isDragReject && 'border-destructive',
            remaining === 0 && 'opacity-50',
          ),
        })}
      >
        <input {...getInputProps()} />
        <div className="grid justify-items-center gap-1">
          <Upload aria-hidden className="size-5 text-muted-foreground" />
          <p className="text-sm font-medium">
            {isDragReject ? '有檔案格式不符' : isDragActive ? '放開就開始上傳' : '拖放、貼上，或點一下選擇檔案'}
          </p>
          <p id={hintId} className="text-sm text-muted-foreground">
            {acceptLabel}，單檔上限 {formatBytes(maxSize)}，還可以加 {remaining} 個
          </p>
        </div>
      </div>

      {fileRejections.length > 0 && (
        <ul role="alert" className="grid gap-1 text-sm text-destructive">
          {fileRejections.map(({ file, errors }) => (
            <li key={`${file.name}-${file.size}`} className="break-token">
              {file.name}：{errors.map((error) => error.message).join('；')}
            </li>
          ))}
        </ul>
      )}

      {entries.length > 0 && (
        <ul className="grid min-w-0 grid-cols-1 gap-2">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-center gap-3 rounded-control border bg-card p-2">
              {entry.preview ? (
                <img src={entry.preview} alt="" width={40} height={40} className="size-10 rounded object-cover" />
              ) : (
                <span aria-hidden className="grid size-10 place-items-center rounded bg-secondary">
                  <FileText className="size-4 text-muted-foreground" />
                </span>
              )}
              <div className="min-w-0 flex-1 text-sm">
                <p className="truncate font-medium" title={entry.file.name}>
                  {entry.file.name}
                </p>
                {entry.status === 'uploading' && (
                  <progress
                    value={entry.progress}
                    max={1}
                    aria-label={`${entry.file.name} 上傳進度`}
                    className="h-1.5 w-full accent-primary"
                  />
                )}
                {entry.status === 'done' && (
                  <p className="text-muted-foreground">{formatBytes(entry.file.size)}，已上傳</p>
                )}
                {entry.status === 'error' && (
                  <p role="alert" className="text-destructive">
                    {entry.error}
                  </p>
                )}
              </div>
              {entry.status === 'error' && (
                <RowButton label={`重試 ${entry.file.name}`} onClick={() => start(entry)}>
                  <RotateCw />
                </RowButton>
              )}
              <RowButton
                label={`${entry.status === 'uploading' ? '取消' : '移除'} ${entry.file.name}`}
                onClick={() => remove(entry)}
              >
                <X />
              </RowButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function RowButton({ label, ...props }: React.ComponentProps<'button'> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-10 shrink-0 place-items-center rounded-control text-muted-foreground transition-colors hover:bg-accent [&_svg]:size-4"
      {...props}
    />
  )
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${value.toLocaleString('zh-TW', { maximumFractionDigits: 1 })} ${units[unit]}`
}
