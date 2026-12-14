// 자동 생성: specs/month-picker.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const monthPickerVariants = cva('yds-calendar', {
  variants: {
    size: {
      /** 200px */
      sm: 'yds-calendar-sm',
      /** 300px */
      md: 'yds-calendar-md',
      /** 400px */
      lg: 'yds-calendar-lg',
      /** 부모 너비 100% */
      full: 'yds-calendar-full',
    },
  },
  defaultVariants: { size: 'md' },
})

export type MonthPickerSize = VariantProps<typeof monthPickerVariants>['size']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const monthPickerArgTypes = {
  size: {
    options: ['sm', 'md', 'lg', 'full'],
    control: { type: 'select' as const },
    description: '트리거 너비 — sm: 200px / md: 300px / lg: 400px / full: 부모 너비 100%',
    table: { defaultValue: { summary: 'md' } },
  },
}
