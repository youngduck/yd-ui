// 자동 생성: specs/accordion.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const accordionVariants = cva('yds-accordion', {
  variants: {
    variant: {
      /** 테두리로 영역을 구분 (기본) */
      outlined: 'yds-accordion-outlined',
      /** 배경색으로 영역을 구분 */
      filled: 'yds-accordion-filled',
    },
  },
  defaultVariants: { variant: 'outlined' },
})

export type AccordionVariant = VariantProps<typeof accordionVariants>['variant']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const accordionArgTypes = {
  variant: {
    options: ['outlined', 'filled'],
    control: { type: 'radio' as const },
    description: '영역 구분 방식 — outlined: 테두리로 영역을 구분 (기본) / filled: 배경색으로 영역을 구분',
    table: { defaultValue: { summary: 'outlined' } },
  },
}
