// 자동 생성: specs/card.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const cardVariants = cva('yds-card', {
  variants: {
    variant: {
      /** 테두리로 영역을 구분 (기본) */
      outlined: 'yds-card-outlined',
      /** 배경색으로 영역을 구분 (대시보드 타일, 패널 등) */
      filled: 'yds-card-filled',
    },
  },
  defaultVariants: { variant: 'outlined' },
})

export type CardVariant = VariantProps<typeof cardVariants>['variant']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const cardArgTypes = {
  variant: {
    options: ['outlined', 'filled'],
    control: { type: 'select' as const },
    description: 'outlined: 테두리로 영역을 구분 (기본) / filled: 배경색으로 영역을 구분 (대시보드 타일, 패널 등)',
    table: { defaultValue: { summary: 'outlined' } },
  },
}
