import { ChevronRightIcon } from '@/components/icons/arrows/chevron-right-icon'
import { present } from '@/lib/dom-utils'
import { cn } from '@/lib/shadcn-utils'
import { ICON_BUTTON_CLS } from '@/theme'
import { buttonVariants, type IButtonProps } from '@/themed/baseui/button'
import { type ComponentProps } from 'react'

export function Pagination({ className, ...props }: ComponentProps<'nav'>) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn('flex', className)}
      {...props}
    />
  )
}

export function PaginationContent({
  className,
  ...props
}: ComponentProps<'ul'>) {
  return (
    <ul
      className={cn('flex flex-row items-center gap-1', className)}
      {...props}
    />
  )
}

export function PaginationItem({ className, ...props }: ComponentProps<'li'>) {
  return <li className={cn('', className)} {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
} & IButtonProps

export function PaginationLink({
  className,
  isActive,
  size = 'icon',
  rounded,
  ...props
}: PaginationLinkProps) {
  return (
    <button
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        buttonVariants({
          variant: 'flat',
          justify: 'center',
          rounded,
          size,
        }),
        className
      )}
      data-checked={present(isActive)}
      data-outline={true}
      {...props}
    />
  )
}

export function PaginationPrevious({
  className,
  ...props
}: ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="icon"
      className={cn('gap-1 ', className)}
      {...props}
    >
      <ChevronRightIcon className="rotate-180" />
      {/* <span>Previous</span> */}
    </PaginationLink>
  )
}

export function PaginationNext({
  className,
  ...props
}: ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="icon"
      className={cn('gap-1', className)}
      {...props}
    >
      {/* <span>Next</span> */}
      <ChevronRightIcon />
    </PaginationLink>
  )
}

export function PaginationEllipsis({
  className,
  ...props
}: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex justify-center items-center',
        ICON_BUTTON_CLS,
        className
      )}
      {...props}
    >
      <span>...</span>
      <span className="sr-only">More pages</span>
    </span>
  )
}
