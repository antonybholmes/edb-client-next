import { cn } from '@/lib/shadcn-utils'
import { FOCUS_INSET_RING_CLS, ICON_BUTTON_CLS } from '@/theme'
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentProps } from 'react'

const TOGGLE_CLS = cn(
  FOCUS_INSET_RING_CLS,
  'flex items-center justify-center disabled:pointer-events-none disabled:opacity-50 trans-color overflow-hidden truncate'
)

export const toggleVariants = cva(TOGGLE_CLS, {
  variants: {
    variant: {
      default: cn('hover:bg-muted data-pressed:bg-muted'),
      outline:
        'border-2 border-transparent text-xs data-pressed:bg-app-theme/5 data-pressed:border-app-theme/50 hover:border-app-theme/25 rounded-theme items-center justify-center flex gap-2',
      gray: 'border border-transparent bg-transparent data-[state=off]:hover:bg-faint text-xs data-pressed:bg-faint data-pressed:border-border',
      'app-theme': cn(
        'gap-1',
        'overflow-hidden text-xs aria-[pressed=false]:hover:bg-app-theme/10 data-pressed:bg-app-theme/50 data-pressed:font-semibold data-pressed:text-white/90'
      ),
      group:
        'hover:bg-muted data-pressed:text-theme focus-visible:z-10 focus:z-10 outline-2 -outline-offset-2 outline-transparent focus-visible:outline-ring border border-border',
      flat: 'data-pressed:font-medium data-pressed:bg-background data-pressed:shadow-sm',
    },
    size: {
      xs: 'h-button-sm',
      sm: 'h-7.5',
      md: 'h-button-md',
      lg: 'h-9',
      toolbar: 'h-toolbar-button',
      header: 'h-header',
      colorful: 'h-16 w-22',
      icon: ICON_BUTTON_CLS,
    },
    aspect: {
      auto: 'aspect-auto',
      icon: 'aspect-square grow-0',
    },
    justify: {
      start: 'justify-start text-left',
      center: 'justify-center',
    },
    rounded: {
      none: '',
      sm: 'rounded-sm',
      md: 'rounded-md',
      theme: 'rounded-theme',
      lg: 'rounded-lg',
      full: 'rounded-full',
    },
    pad: {
      none: '',
      sm: 'px-1',
      md: 'px-2',
      lg: 'px-3',
    },
  },
  defaultVariants: {
    variant: 'app-theme',
    size: 'md',
    rounded: 'theme',
    justify: 'center',
    pad: 'none',
    aspect: 'auto',
  },
})

export function Toggle({
  ref,
  pressed = false,
  variant = 'default',
  size,
  justify,
  rounded,
  pad,
  aspect,
  title,
  'aria-label': ariaLabel,
  className,
  children,
  ...props
}: ComponentProps<typeof TogglePrimitive> &
  VariantProps<typeof toggleVariants>) {
  if (!ariaLabel) {
    ariaLabel = title
  }

  return (
    <TogglePrimitive
      pressed={pressed}
      ref={ref}
      className={toggleVariants({
        variant,
        size,
        justify,
        rounded,
        pad,
        aspect,
        className,
      })}
      title={title}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export function IconToggle({
  size = 'icon',
  ...props
}: ComponentProps<typeof Toggle>) {
  return (
    <Toggle {...props} size={size}>
      {props.children}
    </Toggle>
  )
}
