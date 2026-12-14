// 자동 생성: specs/number-input.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const numberInputVariants = cva('yds-number-input', {
  variants: {
    size: {
      /** 200px */
      sm: 'yds-number-input-sm',
      /** 300px */
      md: 'yds-number-input-md',
      /** 400px */
      lg: 'yds-number-input-lg',
      /** 부모 너비 100% */
      full: 'yds-number-input-full',
    },
  },
  defaultVariants: { size: 'md' },
})

export type NumberInputSize = VariantProps<typeof numberInputVariants>['size']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const numberInputArgTypes = {
  size: {
    options: ['sm', 'md', 'lg', 'full'],
    control: { type: 'select' as const },
    description: '입력 필드 너비 — sm: 200px / md: 300px / lg: 400px / full: 부모 너비 100%',
    table: { defaultValue: { summary: 'md' } },
  },
}
