'use client'

import { VCenterRow } from '@/components/layout/v-center-row'
import { Button } from '@/components/shadcn/ui/themed/baseui/button'

import { cn } from '@/lib/shadcn-utils'
import { textJoin } from '@/lib/text/text'
import React, { useRef, useState } from 'react'

interface FileInputProps {
  onFileSelect: (file: File | null) => void
  allowedFileTypes?: string[]
}

export function CustomFileInput({
  onFileSelect,

  allowedFileTypes = ['.txt', '.tsv', '.csv', '.xlsx'],
}: FileInputProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)

  // Unified handler for both browse and drop
  function handleFileChange(file: File | null) {
    if (!file) {
      return
    }

    if (!isFileValid(file)) {
      setError(`Invalid file type. Allowed: ${allowedFileTypes.join(', ')}`)
      setSelectedFile(null)
      onFileSelect(null)

      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }

      return
    }

    setError(null)
    setSelectedFile(file)
    onFileSelect(file) // Passes the raw File object up to your parent component
  }

  // Trigger hidden file input click
  function handleBrowseClick() {
    fileInputRef.current?.click()
  }

  // Handle file selection from the OS file dialog
  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null
    handleFileChange(file)
  }

  // Drag-and-drop event handlers
  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault() // Required to allow dropping
    e.stopPropagation()
    setIsDragging(true)
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const file = e.dataTransfer.files?.[0] || null
    if (file) {
      handleFileChange(file)
    }
  }

  function isFileValid(file: File) {
    if (!allowedFileTypes || allowedFileTypes.length === 0) return true

    const fileName = file.name.toLowerCase()
    const fileType = file.type.toLowerCase()

    return allowedFileTypes.some((type) => {
      const cleanType = type.toLowerCase().trim()
      if (cleanType.startsWith('.')) {
        return fileName.endsWith(cleanType) // Matches extension (e.g., ".pdf")
      }
      if (cleanType.endsWith('/*')) {
        return fileType.startsWith(cleanType.replace('/*', '/')) // Matches wildcard (e.g., "image/*")
      }
      return fileType === cleanType // Matches exact MIME type (e.g., "application/pdf")
    })
  }

  return (
    <VCenterRow
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-full overflow-hidden rounded-theme transition-colors text-sm`}
    >
      {/* Hidden native file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={formatFileTypes(allowedFileTypes)}
        onChange={onInputChange}
        className="hidden"
      />

      {/* Read-only text field displaying the file name */}
      <input
        type="text"
        readOnly
        value={selectedFile ? selectedFile.name : ''}
        placeholder={
          isDragging
            ? 'Drop file here...'
            : 'Drag & drop ' +
              (textJoin(allowedFileTypes, {
                sort: true,
                finalDelimiter: 'or',
              }) || 'a file')
        }
        onClick={handleBrowseClick}
        className={cn(
          'w-full px-3 py-2 h-button-md text-sm text-foreground border-l border-t border-b',
          'rounded-l-lg bg-transparent focus:outline-none cursor-pointer trans-color',
          isDragging
            ? 'border-app-theme bg-app-theme/2'
            : 'border-border bg-background'
        )}
      />

      {/* Browse button */}
      <Button
        variant="app-theme"
        rounded="none"
        size="md"
        //type="button"
        onClick={handleBrowseClick}
        // /className="font-medium"
      >
        Browse
      </Button>
    </VCenterRow>
  )
}

export function formatFileTypes(fileTypes: string[]) {
  return fileTypes
    .map((type) => (type.startsWith('.') ? type : `.${type}`))
    .join(', ')
}
