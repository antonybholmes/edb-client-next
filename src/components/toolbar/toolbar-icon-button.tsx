import { type IButtonProps } from '@/themed/baseui/button'
import { ToolbarButton } from './toolbar-button'

export function ToolbarIconButton({
  ref,
  variant = 'flat',
  pad = 'none',
  aspect = 'icon',
  rounded = 'md',
  className = '',
  children,
  ...props
}: IButtonProps) {
  return (
    <ToolbarButton
      ref={ref}
      variant={variant}
      size="toolbar"
      pad={pad}
      aspect={aspect}
      rounded={rounded}
      className={className}
      {...props}
    >
      {children}
    </ToolbarButton>
  )
}
