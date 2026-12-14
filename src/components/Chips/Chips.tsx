import type { VariantProps } from 'class-variance-authority'
import { chipsVariants } from './Chips.gen'

// 변형·클래스는 specs/chips.yaml 에서 생성된다 (Chips.gen.ts).
export type { ChipsColor, ChipsVariant } from './Chips.gen'

type ChipsProps = {
  children: React.ReactNode
} & React.ComponentPropsWithoutRef<'div'> &
  VariantProps<typeof chipsVariants>

export function Chips({ variant, color, children, ...props }: ChipsProps) {
  return (
    <div className={chipsVariants({ variant, color })} {...props}>
      {children}
    </div>
  )
}

Chips.displayName = 'Chips'
