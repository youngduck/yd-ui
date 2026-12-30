// 자동 생성: specs/divider.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const dividerVariants = cva('yds-divider', {
  variants: {
    orientation: {
      horizontal: 'yds-divider-horizontal',
      vertical: 'yds-divider-vertical',
    },
    variant: {
      default: 'yds-divider-default',
      subtle: 'yds-divider-subtle',
    },
  },
  defaultVariants: { orientation: 'horizontal', variant: 'default' },
})

export type DividerOrientation = VariantProps<typeof dividerVariants>['orientation']
export type DividerVariant = VariantProps<typeof dividerVariants>['variant']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const dividerArgTypes = {
  orientation: {
    options: ['horizontal', 'vertical'],
    control: { type: 'select' as const },
    description: '구분선 방향',
    table: { defaultValue: { summary: 'horizontal' } },
  },
  variant: {
    options: ['default', 'subtle'],
    control: { type: 'select' as const },
    description: '구분선 대비 (default는 카드·테이블용, subtle은 모바일 설정 목록용)',
    table: { defaultValue: { summary: 'default' } },
  },
}
