import type { VariantProps } from 'class-variance-authority'

import { buttonVariants } from './Button.gen'

// 크기·변형·클래스는 specs/button.yaml 에서 생성된다 (Button.gen.ts).
export type { ButtonColor, ButtonDisabled, ButtonSize, ButtonVariant } from './Button.gen'

type ButtonProps = {
  ref?: React.Ref<HTMLButtonElement>
  isActive?: boolean
  children: React.ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

export function Button({
  size = 'md',
  variant,
  color,
  children,
  className = '',
  ref,
  disabled = false,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      className={`${buttonVariants({ size, variant, color, className, disabled })}`}
      tabIndex={disabled ? -1 : 0}
      aria-label={props['aria-label'] || (typeof children === 'string' ? children : 'button')}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

Button.displayName = 'Button'
