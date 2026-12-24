import type { IDivProps } from '@/interfaces/div-props'
import { BaseCol } from '@/layout/base-col'
import { ContentDiv } from '@/layout/content-div'

import { VCenterCol } from '@/layout/v-center-col'
import { cn } from '@/lib/shadcn-utils'
import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef, type HTMLAttributes } from 'react'

interface ICardContainerProps extends HTMLAttributes<HTMLDivElement> {
  gap?: string
}

export const CardContainer = forwardRef<HTMLDivElement, ICardContainerProps>(
  ({ className, gap = 'gap-y-4', children }, ref) => (
    <ContentDiv className="py-8" ref={ref}>
      <BaseCol className={cn(gap, className)}>{children}</BaseCol>
    </ContentDiv>
  )
)
CardContainer.displayName = 'CardContainer'

export const CenteredCardContainer = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { gap?: string }
>(({ gap = 'gap-y-4', children }, ref) => (
  <VCenterCol ref={ref} className="grow">
    <CardContainer gap={gap}>{children}</CardContainer>
  </VCenterCol>
))
CenteredCardContainer.displayName = 'CenteredCardContainer'

export const variants = cva('flex border border-border', {
  variants: {
    variant: {
      default: 'bg-background',
      content: 'bg-white min-p-2',
      simple: 'bg-background',
    },
    pad: {
      none: '',
      toolbar: 'px-1.5 py-1',
    },
    gap: {
      default: 'gap-y-2',
      lg: 'gap-y-6',
      xl: 'gap-y-8',
      sm: 'gap-y-2',
      none: '',
    },
    rounded: {
      sm: 'rounded-sm',
      lg: 'rounded-lg',
      theme: 'rounded-theme',
      '2xl': 'rounded-2xl',
      none: '',
    },
    shadow: {
      xs: 'shadow-xs',
      sm: 'shadow-sm',
      xl: 'shadow-xl',
      none: '',
    },
    direction: {
      row: 'flex-row',
      col: 'flex-col',
    },
  },
  defaultVariants: {
    variant: 'default',
    gap: 'default',
    pad: 'none',
    rounded: 'theme',
    shadow: 'xs',
    direction: 'col',
  },
})

export function Card({
  variant,
  gap,
  rounded,
  shadow,
  pad,
  direction,
  className,
  ...props
}: IDivProps & VariantProps<typeof variants>) {
  return (
    <div
      className={variants({
        variant,
        gap,
        rounded,
        shadow,
        direction,
        pad,
        className,
      })}
      {...props}
    />
  )
}

const SecondaryCard = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('rounded-2xl bg-muted text-foreground', className)}
    {...props}
  />
))
SecondaryCard.displayName = 'SecondaryCard'

const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5', className)}
      {...props}
    />
  )
)
CardHeader.displayName = 'CardHeader'

const CardTitle = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('font-semibold leading-none tracking-tight', className)}
    {...props}
  />
))
CardTitle.displayName = 'CardTitle'

const CardDescription = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
))
CardDescription.displayName = 'CardDescription'

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn(className)} {...props} />
  )
)
CardContent.displayName = 'CardContent'

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex', className)} {...props} />
  )
)
CardFooter.displayName = 'CardFooter'

export {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  SecondaryCard,
}
