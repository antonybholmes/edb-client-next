import { useNumDebounce } from '@/hooks/debounce'
import { present } from '@/lib/dom-utils'
import { cn } from '@/lib/shadcn-utils'
import {
  Slider as SliderPrimitive,
  SliderRootChangeEventDetails,
} from '@base-ui/react/slider'
import { useEffect, useRef, useState } from 'react'
import { ISliderProps } from './round-slider'

const THUMB_CLS = cn(
  'h-5 w-0.5 shrink-0 rounded-full bg-app-theme cursor-pointer'
)

export function MaterialSliderThin({
  value,
  min = 0,
  max = 100,
  delayMs = 300,
  ticks,
  tickSize = 3,
  onValueChange,
  onNumChange,
  onNumChanged,
  className = '',
  ...props
}: ISliderProps) {
  const [focus, setFocus] = useState(false)
  const [hover, setHover] = useState(false)

  const thumbRef = useRef<HTMLDivElement | null>(null)
  const track1Ref = useRef<HTMLSpanElement | null>(null)
  const track2Ref = useRef<HTMLSpanElement | null>(null)

  const [_v, setV] = useState<number>(
    Array.isArray(value) ? value[0] : value || 0
  )

  const range = max - min
  const p = (_v - min) / range

  const prevValueRef = useRef<number>(_v)
  const debouncedV = useNumDebounce(_v, { delayMs })

  useEffect(() => {
    const v = Array.isArray(value) ? value[0] : value || 0
    setV(v)
  }, [value])

  useEffect(() => {
    if (prevValueRef.current !== debouncedV) {
      prevValueRef.current = debouncedV
      onNumChanged?.(debouncedV)
    }
  }, [debouncedV, onNumChanged])

  function _onValueChange(
    value: number | readonly number[],
    eventDetails: SliderRootChangeEventDetails
  ) {
    const v = Array.isArray(value) ? value[0] : value

    setV(v)
    onValueChange?.(value, eventDetails)
    onNumChange?.(v)
  }

  return (
    <SliderPrimitive.Root
      value={_v}
      min={min}
      max={max}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onValueChange={(value, eventDetails) => {
        _onValueChange?.(value, eventDetails)
      }}
      // allow space on right side of slider for thumb to move fully to the end without being cut off
      className="px-3"
      {...props}
    >
      <SliderPrimitive.Control
        className={cn(
          'relative flex touch-none select-none flex-row items-center group min-h-4 shrink-0 min-w-20 data-dragging:cursor-pointer',
          className
        )}
      >
        <SliderPrimitive.Track
          data-focus={present(focus)}
          className="relative h-5 w-full"
        >
          {/* <SliderPrimitive.Indicator
            data-focus={present(focus)}
            className="h-1 bg-app-theme/70 rounded-full data-focus:bg-app-theme group-hover:bg-app-theme trans-color"
          /> */}

          <span
            ref={track1Ref}
            data-hover={present(hover)}
            className="bg-app-theme/70 data-hover:bg-app-theme trans-color h-1 absolute top-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: `calc(${p * 100}% - 0.25rem)`,
            }}
          />

          <SliderPrimitive.Thumb
            ref={thumbRef}
            data-focus={present(focus)}
            className={THUMB_CLS}
            aria-label="Slider control"
            style={{ zIndex: 50 }}
          />

          <span
            ref={track2Ref}
            className="bg-app-theme/20 h-1 absolute z-0 right-0 top-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: `calc(${(1 - p) * 100}% - 0.25rem)`,
            }}
          />

          {/* {ticks &&
            ticks.map((tick) => (
              <span
                key={tick.v}
                className="absolute aspect-square rounded-full shrink-0 grow-0 z-10 top-1/2 -translate-y-1/2 bg-white"
                style={{
                  left: `calc(${tick.v * 100}% - ${tickSize / 2}px)`,
                  width: tickSize,
                  height: tickSize,
                }}
              />
            ))} */}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}
