import { Button } from '@/themed/baseui/button'
import type { ComponentProps } from 'react'

export function ToolbarButton({
  size = 'toolbar',
  pad = 'sm',
  rounded = 'md',
  //pad = 'default',
  className = '',
  children,
  ...props
}: ComponentProps<typeof Button>) {
  //const [hover, setHover] = useState(false)
  //const [down, setDown] = useState(false)

  return (
    <Button
      //variant="flat"
      rounded={rounded}
      size={size}
      pad={pad}
      className={className}
      // ripple={ripple}
      {...props}
    >
      {children}
    </Button>
  )
}
