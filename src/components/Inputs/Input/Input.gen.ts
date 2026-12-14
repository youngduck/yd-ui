// 자동 생성: specs/input.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const inputVariants = cva('yds-input', {
  variants: {
    size: {
      /** 200px */
      sm: 'yds-input-sm',
      /** 300px */
      md: 'yds-input-md',
      /** 400px */
      lg: 'yds-input-lg',
      /** 부모 너비 100% */
      full: 'yds-input-full',
    },
    color: {
      white: 'yds-input-white',
      'primary-400': 'yds-input-primary-400',
      'primary-100': 'yds-input-primary-100',
    },
    variant: {
      /** 검색 아이콘 포함 */
      search: 'yds-input-variant-search',
      /** 기본 입력 */
      input: 'yds-input-variant-input',
    },
  },
  defaultVariants: { size: 'md', color: 'primary-100', variant: 'input' },
})

export const inputWrapperVariants = cva('yds-input-wrapper', {
  variants: {
    color: {
      white: 'yds-input-wrapper-white',
      'primary-400': 'yds-input-wrapper-primary-400',
      'primary-100': 'yds-input-wrapper-primary-100',
    },
  },
  defaultVariants: { color: 'primary-100' },
})

export type InputSize = VariantProps<typeof inputVariants>['size']
export type InputColor = VariantProps<typeof inputVariants>['color']
export type InputVariant = VariantProps<typeof inputVariants>['variant']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const inputArgTypes = {
  size: {
    options: ['sm', 'md', 'lg', 'full'],
    control: { type: 'select' as const },
    description: '입력 필드 너비 — sm: 200px / md: 300px / lg: 400px / full: 부모 너비 100%',
    table: { defaultValue: { summary: 'md' } },
  },
  color: {
    options: ['white', 'primary-400', 'primary-100'],
    control: { type: 'select' as const },
    description: '테두리·텍스트·placeholder·아이콘 색상',
    table: { defaultValue: { summary: 'primary-100' } },
  },
  variant: {
    options: ['search', 'input'],
    control: { type: 'select' as const },
    description: '입력 필드 모양 — search: 검색 아이콘 포함 / input: 기본 입력',
    table: { defaultValue: { summary: 'input' } },
  },
}
