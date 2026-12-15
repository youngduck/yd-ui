// 자동 생성: specs/date-time-picker.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const dateTimePickerVariants = cva('yds-calendar', {
  variants: {
    size: {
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

export type DateTimePickerSize = VariantProps<typeof dateTimePickerVariants>['size']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const dateTimePickerArgTypes = {
  size: {
    options: ['md', 'lg', 'full'],
    control: { type: 'select' as const },
    description: '트리거 너비 — md: 300px / lg: 400px / full: 부모 너비 100%',
    table: { defaultValue: { summary: 'md' } },
  },
}
