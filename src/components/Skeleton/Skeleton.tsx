import { clsx } from 'clsx'
import type { VariantProps } from 'class-variance-authority'
import { skeletonVariants } from './Skeleton.gen'

export type { SkeletonVariant, SkeletonTextSize, SkeletonAnimated } from './Skeleton.gen'

export interface SkeletonProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'>, VariantProps<typeof skeletonVariants> {
  width?: number | string
  height?: number | string
}

export function Skeleton({
  variant,
  textSize,
  animated = true,
  width,
  height,
  style,
  className,
  ...props
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={clsx(skeletonVariants({ variant, textSize, animated }), className)}
      style={{
        ...(width !== undefined ? { width: typeof width === 'number' ? `${width}px` : width } : {}),
        ...(height !== undefined ? { height: typeof height === 'number' ? `${height}px` : height } : {}),
        ...style,
      }}
      {...props}
    />
  )
}

Skeleton.displayName = 'Skeleton'
