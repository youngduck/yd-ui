import { clsx } from 'clsx'
import type { VariantProps } from 'class-variance-authority'
import { spinnerVariants } from './Spinner.gen'

export type { SpinnerSize, SpinnerColor } from './Spinner.gen'

export interface SpinnerProps extends VariantProps<typeof spinnerVariants> {
  label?: string
  className?: string
}

export function Spinner({ size, color, label = '로딩 중', className }: SpinnerProps) {
  return (
    <span role="status" aria-label={label} className={clsx(spinnerVariants({ size, color }), className)}>
      <span className="sr-only">{label}</span>
    </span>
  )
}

Spinner.displayName = 'Spinner'
