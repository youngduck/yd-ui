// 자동 생성: specs/skeleton.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const skeletonVariants = cva('yds-skeleton', {
  variants: {
    variant: {
      text: 'yds-skeleton-text',
      rect: 'yds-skeleton-rect',
      circle: 'yds-skeleton-circle',
    },
    textSize: {
      h1: 'yds-skeleton-text-h1',
      h2: 'yds-skeleton-text-h2',
      s1: 'yds-skeleton-text-s1',
      s2: 'yds-skeleton-text-s2',
      b1: 'yds-skeleton-text-b1',
      b2: 'yds-skeleton-text-b2',
      c1m: 'yds-skeleton-text-c1m',
      c1r: 'yds-skeleton-text-c1r',
      c2r: 'yds-skeleton-text-c2r',
    },
    animated: { true: 'yds-skeleton-animated' },
  },
  defaultVariants: { variant: 'rect' },
})

export type SkeletonVariant = VariantProps<typeof skeletonVariants>['variant']
export type SkeletonTextSize = VariantProps<typeof skeletonVariants>['textSize']
export type SkeletonAnimated = VariantProps<typeof skeletonVariants>['animated']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const skeletonArgTypes = {
  variant: {
    options: ['text', 'rect', 'circle'],
    control: { type: 'select' as const },
    description: '스켈레톤 모양',
    table: { defaultValue: { summary: 'rect' } },
  },
  textSize: {
    options: ['h1', 'h2', 's1', 's2', 'b1', 'b2', 'c1m', 'c1r', 'c2r'],
    control: { type: 'select' as const },
    description: 'variant="text" 일 때 yd-ui 타이포그래피 line-height와 1:1 매칭',
  },
  animated: { control: { type: 'boolean' as const }, description: '맥동(pulse) 애니메이션 활성화' },
}
