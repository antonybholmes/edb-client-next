import { cn } from '@/lib/shadcn-utils'

import { type IDivProps } from '@/interfaces/div-props'

import {
  BaseSelectTrigger,
  Select,
  SelectContent,
  SelectItem,
} from '@/themed/baseui/select'
import { useEffect, useState } from 'react'

// import { Slider } from "../toolbar/slider"
import { Slider } from '@/components/shadcn/ui/themed/baseui/slider/slider'
import { DEFAULT_ZOOM_CHANNEL_NAME, useZoom } from '@/providers/zoom-provider'

import { useDebounceCallback } from '@/hooks/debounce'
import { present } from '@/lib/dom-utils'
import { findNearest } from '@/lib/search'
import { ChevronDown, Minus, Plus } from 'lucide-react'
import { VCenterRow } from '../layout/v-center-row'
import { Input } from '../shadcn/ui/themed/baseui/input'
import { ToolbarFooterButton } from './toolbar-footer-button'
import { formatZoom } from './zoom-select-list'

interface IZoomSliderProps extends IDivProps {
  channel?: string
}

export function ZoomSlider({ channel, className }: IZoomSliderProps) {
  const { zoom, levels, setZoom, increaseZoom, decreaseZoom } = useZoom({
    channel,
  })

  const [_index, _setIndex] = useState(
    Math.max(0, findNearest(zoom, levels).index)
  )

  useEffect(() => {
    _setIndex(Math.max(0, findNearest(zoom, levels).index))
  }, [zoom, levels])

  const { debounced: debouncedSetZoom } = useDebounceCallback(
    (index: number) => setZoom(levels[index]),
    { delayMs: 300 }
  )

  return (
    <VCenterRow className={cn('gap-x-1', className)}>
      <Slider
        variant="material-thin"
        value={_index}
        min={0}
        max={levels.length - 1}
        onValueChange={(v) => {
          const l = Array.isArray(v) ? v[0]! : v

          _setIndex(l)
          debouncedSetZoom(l)
        }}
        step={1}
        className="w-20"
        title="Set Zoom Level"
      />

      <VCenterRow className="gap-x-1">
        <ToolbarFooterButton
          title="Zoom Out"
          onClick={() => decreaseZoom()}
          size="icon-xs"
        >
          <Minus className="w-4 h-4" strokeWidth={2} />
        </ToolbarFooterButton>
        <ZoomSelect channel={channel} />{' '}
        <ToolbarFooterButton
          title="Zoom In"
          onClick={() => increaseZoom()}
          size="icon-xs"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
        </ToolbarFooterButton>
      </VCenterRow>
    </VCenterRow>
  )
}

export function ZoomSelect({
  channel = DEFAULT_ZOOM_CHANNEL_NAME,
}: IZoomSliderProps) {
  const [open, setOpen] = useState(false)

  const { zoom, levels, setZoom } = useZoom({ channel })

  function _setValue(value: number) {
    setZoom(value)
    setOpen(false)
  }

  return (
    <VCenterRow
      data-open={present(open)}
      className={cn(
        'gap-x-1  h-7 pl-2 overflow-hidden rounded-sm',
        'hover:bg-muted data-open:bg-muted'
      )}
    >
      <Input
        variant="plain"
        aria-label="Zoom level"
        value={formatZoom(zoom)}
        onTextChanged={(v) => {
          const parsed = parseInt(v.replace('%', ''))

          if (!isNaN(parsed)) {
            _setValue(parsed / 100)
          }
        }}
        className="w-10"
      />
      <Select
        open={open}
        onOpenChange={setOpen}
        value={zoom}
        onValueChange={(value) => {
          if (value !== null) {
            console.log('Selected zoom level:', value)
            _setValue(value)
          }
        }}
      >
        <BaseSelectTrigger
          className="flex flex-col items-center justify-center focus-within:bg-subdued hover:bg-subdued data-popup-open:bg-subdued h-full aspect-4/5"
          aria-label="Show zoom levels"
        >
          <ChevronDown size={16} />
        </BaseSelectTrigger>

        <SelectContent className="text-xs">
          {levels
            .map((l, li) => ({ index: li, value: l }))
            .sort((a, b) => b.index - a.index)
            .map((v) => (
              <SelectItem value={v.value} key={v.index}>
                {formatZoom(v.value)}
              </SelectItem>
            ))}
        </SelectContent>
      </Select>
    </VCenterRow>
  )
}

//font-semibold bg-blue-600 hover:bg-blue-600 text-white shadow-md rounded px-5 py-3 trans"
