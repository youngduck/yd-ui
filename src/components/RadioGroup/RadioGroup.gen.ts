// 자동 생성: specs/radio-group.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const radioGroupVariants = cva('yds-radio-group', {
  variants: {
    orientation: {
      vertical: 'yds-radio-group-vertical',
      horizontal: 'yds-radio-group-horizontal',
    },
    size: {
      sm: 'yds-radio-group-sm',
      md: 'yds-radio-group-md',
      lg: 'yds-radio-group-lg',
    },
    shape: {
      square: 'yds-radio-group-square',
      circle: 'yds-radio-group-circle',
    },
  },
  defaultVariants: { orientation: 'vertical', size: 'md', shape: 'square' },
})

export type RadioGroupOrientation = VariantProps<typeof radioGroupVariants>['orientation']
export type RadioGroupSize = VariantProps<typeof radioGroupVariants>['size']
export type RadioGroupShape = VariantProps<typeof radioGroupVariants>['shape']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const radioGroupArgTypes = {
  orientation: {
    options: ['vertical', 'horizontal'],
    control: { type: 'select' as const },
    description: '라디오 항목 배치 방향',
    table: { defaultValue: { summary: 'vertical' } },
  },
  size: {
    options: ['sm', 'md', 'lg'],
    control: { type: 'select' as const },
    description: '라디오 버튼 크기',
    table: { defaultValue: { summary: 'md' } },
  },
  shape: {
    options: ['square', 'circle'],
    control: { type: 'select' as const },
    description: '인디케이터 모양 (CheckBox와 통일된 square 기본)',
    table: { defaultValue: { summary: 'square' } },
  },
}
