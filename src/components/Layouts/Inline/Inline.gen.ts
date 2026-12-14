// 자동 생성: specs/inline.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const inlineVariants = cva('yds-inline', {
  variants: {
    gap: {
      /** 4px */
      sm: 'yds-inline-gap-sm',
      /** 8px */
      md: 'yds-inline-gap-md',
      /** 16px */
      lg: 'yds-inline-gap-lg',
    },
    align: {
      start: 'yds-inline-align-start',
      center: 'yds-inline-align-center',
      end: 'yds-inline-align-end',
    },
    justify: {
      start: 'yds-inline-justify-start',
      center: 'yds-inline-justify-center',
      end: 'yds-inline-justify-end',
      between: 'yds-inline-justify-between',
    },
  },
  defaultVariants: { gap: 'md', align: 'center', justify: 'start' },
})

export type InlineGap = VariantProps<typeof inlineVariants>['gap']
export type InlineAlign = VariantProps<typeof inlineVariants>['align']
export type InlineJustify = VariantProps<typeof inlineVariants>['justify']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const inlineArgTypes = {
  gap: {
    options: ['sm', 'md', 'lg'],
    control: { type: 'select' as const },
    description: '자식 사이 수평 간격 — sm: 4px / md: 8px / lg: 16px',
    table: { defaultValue: { summary: 'md' } },
  },
  align: {
    options: ['start', 'center', 'end'],
    control: { type: 'select' as const },
    description: '교차축(세로) 정렬',
    table: { defaultValue: { summary: 'center' } },
  },
  justify: {
    options: ['start', 'center', 'end', 'between'],
    control: { type: 'select' as const },
    description: '주축(가로) 정렬',
    table: { defaultValue: { summary: 'start' } },
  },
}
