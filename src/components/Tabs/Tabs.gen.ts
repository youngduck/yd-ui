// 자동 생성: specs/tabs.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const tabsVariants = cva('yds-tabs', {
  variants: {
    variant: {
      /** 테두리 컨테이너 안에서 선택 — Segmented Control 모양 (기본) */
      segmented: '',
      /** 하단 구분선 위의 표시선으로 선택 */
      underline: 'yds-tabs-underline',
    },
    size: {
      sm: 'yds-tabs-sm',
      md: 'yds-tabs-md',
      lg: 'yds-tabs-lg',
    },
  },
  defaultVariants: { variant: 'segmented', size: 'md' },
})

export type TabsVariant = VariantProps<typeof tabsVariants>['variant']
export type TabsSize = VariantProps<typeof tabsVariants>['size']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const tabsArgTypes = {
  variant: {
    options: ['segmented', 'underline'],
    control: { type: 'select' as const },
    description:
      '탭 모양 — segmented: 테두리 컨테이너 안에서 선택 — Segmented Control 모양 (기본) / underline: 하단 구분선 위의 표시선으로 선택',
    table: { defaultValue: { summary: 'segmented' } },
  },
  size: {
    options: ['sm', 'md', 'lg'],
    control: { type: 'select' as const },
    description: '탭 크기 (높이는 48px 고정, 글자 크기만 바뀜)',
    table: { defaultValue: { summary: 'md' } },
  },
}
