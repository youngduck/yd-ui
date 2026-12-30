import { clsx } from 'clsx'
import type { VariantProps } from 'class-variance-authority'
import { dividerVariants } from './Divider.gen'

export type { DividerOrientation, DividerVariant } from './Divider.gen'

export interface DividerProps extends VariantProps<typeof dividerVariants> {
  label?: React.ReactNode
  className?: string
}

export function Divider({ orientation = 'horizontal', variant = 'default', label, className }: DividerProps) {
  const isVertical = orientation === 'vertical'

  return (
    <div
      role="separator"
      aria-orientation={orientation ?? 'horizontal'}
      className={clsx(
        dividerVariants({ orientation, variant }),
        !label && !isVertical && 'yds-divider-plain',
        className,
      )}
    >
      {!isVertical && label != null && <span>{label}</span>}
    </div>
  )
}

Divider.displayName = 'Divider'
