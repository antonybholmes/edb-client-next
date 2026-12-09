import { BaseCol } from '@/layout/base-col'
import { ReactNode, useCallback } from 'react'
import { CenterRow } from './layout/center-row'

import { TEXT_DRAG_HERE } from '@/consts'
import type { IDivProps } from '@/interfaces/div-props'
import { cn } from '@/lib/shadcn-utils'
import { DRAG_OUTLINE_CLS } from '@/theme'
import { Plus } from 'lucide-react'
import { useDropzone, type Accept } from 'react-dropzone'

const FILE_DRAG_CLS = cn(
  'top-0 left-0 w-full h-full absolute z-(--z-overlay)',
  'grow trans-opacity backdrop-blur-sm items-center gap-2',
  'p-2 text-center pointer-events-none rounded-theme',
  DRAG_OUTLINE_CLS
)

export type FileDrop = (files: File[]) => void

export interface IFileDropProps {
  onFileDrop?: FileDrop | undefined
}

export interface IProps extends IDivProps, IFileDropProps {}

export function FileDrag() {
  return (
    <CenterRow
      className={FILE_DRAG_CLS}
      data-drag={true}
      // className={cn(
      //   FILE_DRAG_CLS,
      //   [isDragging && animate, 'opacity-100', 'opacity-0'],
      //   className
      // )}

      // onDrop={event => {
      //   event.preventDefault()

      //   onFileDrop?.(Array.from(event.dataTransfer.files))
      // }}
      // onDragOver={event => {
      //   event.preventDefault()
      // }}
      // onDragEnter={event => {
      //   event.preventDefault()
      // }}
      // onDragLeave={event => {
      //   event.preventDefault()

      //   onDragLeave?.(event)
      // }}
      // {...props}
    >
      <span className="font-bold text-app-theme/80">{TEXT_DRAG_HERE}</span>
      <span className="bg-app-theme/70 overflow-hidden rounded-full inline-flex items-center justify-center p-0.5">
        <Plus size={18} className="text-white/80" />
      </span>
    </CenterRow>
  )
}

export interface IFileDropProps {
  fileTypes?: Accept
  onFileDrop?: FileDrop | undefined
  dragComp?: ReactNode | undefined
}

export interface IProps extends IDivProps, IFileDropProps {}

export function FileDropZonePanel({
  fileTypes = {},
  onFileDrop = undefined,
  dragComp,
  className,
  children,
}: IProps) {
  dragComp = dragComp ?? <FileDrag />

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onFileDrop?.(acceptedFiles)
    },
    [onFileDrop]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    noClick: true,
    noKeyboard: true,
    accept: fileTypes,
    onDrop,
  })

  return (
    <BaseCol {...getRootProps({ className: cn('relative', className) })}>
      <input {...getInputProps({ 'aria-label': 'Drop files here' })} />
      {isDragActive && dragComp}
      {children}
    </BaseCol>
  )
}
