import { useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import { UploadCloudIcon, FileIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FileUploadProps {
  label?: string
  accept?: string
  multiple?: boolean
  onFilesChange?: (files: string[]) => void
  className?: string
}

export function FileUpload({ label = "Upload files", accept, multiple, onFilesChange, className }: FileUploadProps) {
  const [files, setFiles] = useState<string[]>([])
  const [isDragOver, setIsDragOver] = useState(false)

  const addFile = useCallback(
    (name: string) => {
      const updated = multiple ? [...files, name] : [name]
      setFiles(updated)
      onFilesChange?.(updated)
    },
    [files, multiple, onFilesChange]
  )

  const removeFile = useCallback(
    (index: number) => {
      const updated = files.filter((_, i) => i !== index)
      setFiles(updated)
      onFilesChange?.(updated)
    },
    [files, onFilesChange]
  )

  return (
    <div className={cn("space-y-2", className)}>
      {label && <p className="text-sm font-medium">{label}</p>}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragOver(false)
          addFile("uploaded-document.pdf")
        }}
        onClick={() => addFile(`document-${files.length + 1}.pdf`)}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed p-6 transition-colors",
          isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
        )}
      >
        <UploadCloudIcon className="text-muted-foreground size-8" />
        <p className="text-muted-foreground text-sm">Drag & drop or click to upload</p>
        {accept && <p className="text-muted-foreground text-xs">Accepted: {accept}</p>}
      </div>
      {files.length > 0 && (
        <ul className="space-y-1">
          {files.map((file, i) => (
            <li key={i} className="bg-muted flex items-center gap-2 rounded-md px-3 py-2 text-sm">
              <FileIcon className="size-4 shrink-0" />
              <span className="flex-1 truncate">{file}</span>
              <Button variant="ghost" size="icon-xs" onClick={(e) => { e.stopPropagation(); removeFile(i) }}>
                <XIcon className="size-3" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
