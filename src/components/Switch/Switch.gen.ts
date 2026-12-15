// 자동 생성: specs/switch.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const switchVariants = cva('yds-switch', {
  variants: {
    size: {
      sm: 'yds-switch-sm',
      md: 'yds-switch-md',
      lg: 'yds-switch-lg',
    },
  },
  defaultVariants: { size: 'md' },
})

export type SwitchSize = VariantProps<typeof switchVariants>['size']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const switchArgTypes = {
  size: {
    options: ['sm', 'md', 'lg'],
    control: { type: 'select' as const },
    description: '스위치 크기',
    table: { defaultValue: { summary: 'md' } },
  },
}
