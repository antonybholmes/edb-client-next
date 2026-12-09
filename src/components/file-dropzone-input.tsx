'use client'

import { FileDropZonePanel } from '@/components/file-dropzone-panel'
import { VCenterRow } from '@/components/layout/v-center-row'
import { Button } from '@/components/shadcn/ui/themed/baseui/button'

import { cn } from '@/lib/shadcn-utils'
import { textJoin } from '@/lib/text/text'
import { useMemo, useRef, useState } from 'react'
import { Accept } from 'react-dropzone'

interface FileInputProps {
  onFileSelect: (file: File | null) => void
  allowedFileTypes?: Accept
}

export function FileDropZoneInput({
  onFileSelect,

  allowedFileTypes = {
    'text/plain': ['.txt'],
    'text/tab-separated-values': ['.tsv'],
    'text/csv': ['.csv'],
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
      '.xlsx',
    ],
  },
}: FileInputProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)

  const exts = useMemo(() => {
    return Object.values(allowedFileTypes).flat().sort()
  }, [allowedFileTypes])

  // Unified handler for both browse and drop
  function handleFileChange(file: File | File[] | null) {
    if (!file) {
      return
    }

    if (Array.isArray(file)) {
      file = file[0] || null
    }

    setError(null)
    setSelectedFile(file)
    onFileSelect(file) // Passes the raw File object up to your parent component
  }

  // Trigger hidden file input click
  function handleBrowseClick() {
    fileInputRef.current?.click()
  }

  return (
    <VCenterRow
      className={cn('w-full overflow-hidden text-sm pl-3 pr-1.5 py-1.5 gap-2')}
    >
      <FileDropZonePanel
        fileTypes={allowedFileTypes}
        onFileDrop={handleFileChange}
        className="grow"
      >
        {/* Read-only text field displaying the file name */}
        <input
          type="text"
          readOnly
          value={selectedFile ? selectedFile.name : ''}
          placeholder={
            isDragging
              ? 'Drop file here...'
              : 'Drag & drop ' +
                (textJoin(exts, {
                  sort: true,
                  finalDelimiter: 'or',
                }) || 'a file')
          }
          onClick={handleBrowseClick}
          className={cn('bg-muted/60 h-button-md rounded-theme px-2')}
        />
      </FileDropZonePanel>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
      />

      {/* Browse button */}
      <Button
        variant="app-theme"
        //rounded="none"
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
