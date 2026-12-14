// 자동 생성: specs/stack.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const stackVariants = cva('yds-stack', {
  variants: {
    gap: {
      /** 8px */
      sm: 'yds-stack-gap-sm',
      /** 16px */
      md: 'yds-stack-gap-md',
      /** 24px */
      lg: 'yds-stack-gap-lg',
    },
    align: {
      start: 'yds-stack-align-start',
      center: 'yds-stack-align-center',
      end: 'yds-stack-align-end',
      stretch: 'yds-stack-align-stretch',
    },
  },
  defaultVariants: { gap: 'md', align: 'stretch' },
})

export type StackGap = VariantProps<typeof stackVariants>['gap']
export type StackAlign = VariantProps<typeof stackVariants>['align']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const stackArgTypes = {
  gap: {
    options: ['sm', 'md', 'lg'],
    control: { type: 'select' as const },
    description: '자식 사이 수직 간격 — sm: 8px / md: 16px / lg: 24px',
    table: { defaultValue: { summary: 'md' } },
  },
  align: {
    options: ['start', 'center', 'end', 'stretch'],
    control: { type: 'select' as const },
    description: '교차축(가로) 정렬',
    table: { defaultValue: { summary: 'stretch' } },
  },
}
