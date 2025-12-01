"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { X, ImagePlus } from "lucide-react"

interface ImageUploadProps {
  files: File[]
  setFiles: (files: File[]) => void
  thumbs: string[]
}

export function ImageUpload({ files, setFiles, thumbs }: ImageUploadProps) {
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const handleRemove = (idx: number) => {
    setFiles(files.filter((_, i) => i !== idx))
  }

  const onSelectFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"]
    const maxSize = 10 * 1024 * 1024 
    const fileArray = Array.from(fileList)
    const duplicateNames = fileArray
      .filter((f) => files.some((existing) => existing.name === f.name))
      .map((f) => f.name)
    if (duplicateNames.length) {
      setError(`Los siguientes archivos ya existen: ${duplicateNames.join(", ")}`)
      setTimeout(() => setError(null), 5000)
    }
    const validFiles = fileArray.filter(
      (f) => allowedTypes.includes(f.type) && f.size <= maxSize && !files.some((existing) => existing.name === f.name),
    )
    setFiles([...files, ...validFiles])
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div className="flex flex-col gap-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => onSelectFiles(e.target.files)}
      />
      <Button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mb-4 flex items-center gap-2 font-medium"
        variant="outline"
      >
        <ImagePlus className="size-4" />
        <span>Subir imágenes</span>
      </Button>
      <div className="flex flex-wrap gap-2">
        {thumbs.map((thumb, idx) => (
          <span key={thumb} className="inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2">
            <img
              src={thumb || "/placeholder.svg"}
              alt={files[idx]?.name || "imagen"}
              className="size-10 rounded object-cover"
            />
            <span className="max-w-40 truncate text-sm">{files[idx]?.name}</span>
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="ml-2 flex items-center justify-center rounded-full hover:bg-destructive/10"
            >
              <X className="size-5 text-destructive" />
            </button>
          </span>
        ))}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
