// 자동 생성: specs/chips.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const chipsVariants = cva('yds-chips', {
  variants: {
    variant: {
      /** 채운 칩 */
      fill: '',
      /** 테두리 칩 */
      outlined: 'bg-transparent border-2',
    },
    color: {
      /** 브랜드 노랑 */
      primary: '',
    },
  },
  compoundVariants: [
    { variant: 'fill', color: 'primary', class: 'yds-chips-fill-primary' },
    { variant: 'outlined', color: 'primary', class: 'yds-chips-outlined-primary' },
  ],
  defaultVariants: { variant: 'fill', color: 'primary' },
})

export type ChipsVariant = VariantProps<typeof chipsVariants>['variant']
export type ChipsColor = VariantProps<typeof chipsVariants>['color']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const chipsArgTypes = {
  variant: {
    options: ['fill', 'outlined'],
    control: { type: 'select' as const },
    description: '칩 스타일 — fill: 채운 칩 / outlined: 테두리 칩',
    table: { defaultValue: { summary: 'fill' } },
  },
  color: {
    options: ['primary'],
    control: { type: 'select' as const },
    description: '칩 색상 — primary: 브랜드 노랑',
    table: { defaultValue: { summary: 'primary' } },
  },
}
