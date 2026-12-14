// 자동 생성: specs/modal.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const modalVariants = cva('yds-modal', {
  variants: {
    size: {
      /** 320 × 400px */
      sm: 'yds-modal-size-sm',
      /** 480 × 600px */
      md: 'yds-modal-size-md',
      /** 640 × 800px */
      lg: 'yds-modal-size-lg',
      /** 800 × 900px */
      xl: 'yds-modal-size-xl',
    },
  },
})

export type ModalSize = VariantProps<typeof modalVariants>['size']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const modalArgTypes = {
  size: {
    options: ['sm', 'md', 'lg', 'xl'],
    control: { type: 'select' as const },
    description: '모달 크기 (너비 × 높이) — sm: 320 × 400px / md: 480 × 600px / lg: 640 × 800px / xl: 800 × 900px',
  },
}
