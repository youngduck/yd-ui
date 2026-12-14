// 자동 생성: specs/select-box.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const selectBoxVariants = cva('relative h-12', {
  variants: {
    size: {
      /** 200px */
      sm: 'w-[200px]',
      /** 300px */
      md: 'w-[300px]',
      /** 400px */
      lg: 'w-[400px]',
      /** 부모 너비 100% */
      full: 'w-full',
    },
  },
  defaultVariants: { size: 'full' },
})

export type SelectBoxSize = VariantProps<typeof selectBoxVariants>['size']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const selectBoxArgTypes = {
  size: {
    options: ['sm', 'md', 'lg', 'full'],
    control: { type: 'select' as const },
    description: '선택박스 너비 — sm: 200px / md: 300px / lg: 400px / full: 부모 너비 100%',
    table: { defaultValue: { summary: 'full' } },
  },
}
