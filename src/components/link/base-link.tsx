import { type ILinkProps } from '@/interfaces/link-props'
import { BASE_COMPONENT_CLS, FOCUS_RING_CLS } from '@/theme'

import { present } from '@/lib/dom-utils'
import { cn } from '@/lib/shadcn-utils'
import Link from 'next/link'

export const UNDERLINE_CLS =
  'data-[underline=true]:underline data-[underline=hover]:hover:underline data-[underline=false]:decoration-transparent'

const LINK_CLS = cn(BASE_COMPONENT_CLS, FOCUS_RING_CLS, UNDERLINE_CLS)

export const BLANK_TARGET = '_blank'

export function BaseLink({
  ref,
  title,
  href = '',
  selected = false,
  target,
  className,
  children,
  ...props
}: ILinkProps) {
  if (!props['aria-label']) {
    if (title) {
      props['aria-label'] = title
    } else {
      props['aria-label'] = `Click to visit ${href}`
    }
  }

  // External links open in new windows, app urls do not.
  const isExt = href.startsWith('http') || href.startsWith('www')

  // if (isExt && !target) {
  //   target = BLANK_TARGET
  // }

  if (isExt) {
    return (
      <a
        ref={ref}
        href={href}
        title={title}
        data-checked={present(selected)}
        className={cn(LINK_CLS, className)}
        target={target}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <Link
      ref={ref}
      href={href}
      title={title}
      data-checked={present(selected)}
      className={cn(LINK_CLS, className)}
      target={target}
      {...props}
    >
      {children}
    </Link>
  )
}
