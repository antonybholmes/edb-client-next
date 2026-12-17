import { Button, type IButtonProps } from '@/themed/baseui/button'

export function IconButton({
  ref,
  variant = 'flat',
  size = 'icon',
  aspect = 'icon',
  rounded = 'md',
  pad = 'none',
  className = '',
  children,
  ...props
}: IButtonProps) {
  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      pad={pad}
      // ripple={ripple}
      aspect={aspect}
      rounded={rounded}
      className={className}
      {...props}
    >
      {children}
    </Button>
  )
}
