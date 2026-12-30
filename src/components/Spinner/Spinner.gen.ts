// 자동 생성: specs/spinner.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const spinnerVariants = cva('yds-spinner', {
  variants: {
    size: {
      sm: 'yds-spinner-sm',
      md: 'yds-spinner-md',
      lg: 'yds-spinner-lg',
      xl: 'yds-spinner-xl',
    },
    color: {
      primary: 'yds-spinner-primary',
      white: 'yds-spinner-white',
      current: 'yds-spinner-current',
    },
  },
  defaultVariants: { size: 'md', color: 'primary' },
})

export type SpinnerSize = VariantProps<typeof spinnerVariants>['size']
export type SpinnerColor = VariantProps<typeof spinnerVariants>['color']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const spinnerArgTypes = {
  size: {
    options: ['sm', 'md', 'lg', 'xl'],
    control: { type: 'select' as const },
    description: '스피너 크기',
    table: { defaultValue: { summary: 'md' } },
  },
  color: {
    options: ['primary', 'white', 'current'],
    control: { type: 'select' as const },
    description: '스피너 색상',
    table: { defaultValue: { summary: 'primary' } },
  },
}
