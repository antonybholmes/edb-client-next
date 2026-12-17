import { Button, type IButtonProps } from '@/themed/baseui/button'

export function DropDownButton({
  ref,
  variant = 'flat',
  ripple = false,
  size = 'dropdown',
  pad = 'none',
  rounded = 'md',
  className = '',
  children,
  ...props
}: IButtonProps) {
  return (
    <Button
      ref={ref}
      variant={variant}
      // ripple={ripple}
      size={size}
      pad={pad}
      rounded={rounded}
      className={className}
      {...props}
    >
      {children}
    </Button>
  )
}
