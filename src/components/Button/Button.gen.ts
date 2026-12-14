// 자동 생성: specs/button.yaml → scripts/gen-specs.js. 직접 고치지 말 것.
import { cva, type VariantProps } from 'class-variance-authority'

export const buttonVariants = cva('yds-button', {
  variants: {
    size: {
      /** 80px. 표·툴바 안의 보조 동작 */
      sm: 'w-20',
      /** 120px. 기본 크기 */
      md: 'w-[120px]',
      /** 160px. 폼 하단의 주 동작 */
      lg: 'w-40',
      /** 부모 너비를 채운다. 모바일 하단 고정 버튼·모달 버튼 줄 */
      full: 'w-full',
    },
    variant: {
      /** 가장 강조할 동작. 한 영역에 하나만 둔다 */
      fill: '',
      /** 보조 동작. fill 옆의 취소·이전 */
      outlined: 'bg-transparent border-2',
    },
    color: {
      /** 브랜드 노랑 */
      primary: '',
    },
    disabled: { true: 'opacity-50 cursor-not-allowed' },
  },
  compoundVariants: [
    { variant: 'fill', color: 'primary', class: 'yds-button-fill-primary' },
    { variant: 'outlined', color: 'primary', class: 'yds-button-outlined-primary' },
  ],
  defaultVariants: { size: 'md', variant: 'fill', color: 'primary' },
})

export type ButtonSize = VariantProps<typeof buttonVariants>['size']
export type ButtonVariant = VariantProps<typeof buttonVariants>['variant']
export type ButtonColor = VariantProps<typeof buttonVariants>['color']
export type ButtonDisabled = VariantProps<typeof buttonVariants>['disabled']

/** Storybook 컨트롤. 스토리에서만 import 한다. */
export const buttonArgTypes = {
  size: {
    options: ['sm', 'md', 'lg', 'full'],
    control: { type: 'select' as const },
    description:
      'sm: 80px. 표·툴바 안의 보조 동작 / md: 120px. 기본 크기 / lg: 160px. 폼 하단의 주 동작 / full: 부모 너비를 채운다. 모바일 하단 고정 버튼·모달 버튼 줄',
    table: { defaultValue: { summary: 'md' } },
  },
  variant: {
    options: ['fill', 'outlined'],
    control: { type: 'select' as const },
    description: 'fill: 가장 강조할 동작. 한 영역에 하나만 둔다 / outlined: 보조 동작. fill 옆의 취소·이전',
    table: { defaultValue: { summary: 'fill' } },
  },
  color: {
    options: ['primary'],
    control: { type: 'select' as const },
    description: 'primary: 브랜드 노랑',
    table: { defaultValue: { summary: 'primary' } },
  },
  disabled: { control: { type: 'boolean' as const }, description: '실행할 수 없는 상태. 탭 순서에서도 빠진다' },
}

/** Storybook Docs 상단 설명 */
export const buttonDocsDescription =
  '사용자의 동작을 실행하는 클릭 요소. 화면의 주 동작은 fill, 보조 동작은 outlined 로 구분한다.\n\n**사용 규칙**\n- 한 화면의 주요 행동은 fill 1개\n- 보조 행동은 outlined\n- 한 줄에 버튼이 2개 이상이면 같은 size 를 쓴다\n- 모바일 하단 고정 버튼은 size full\n\n**접근성**\n- aria-label 을 주지 않으면 children 문자열을 쓴다. 아이콘만 있는 버튼은 aria-label 을 꼭 준다\n- disabled 이면 tabIndex -1 로 키보드 이동에서 빠지고 opacity .5 · cursor not-allowed\n- 네이티브 `<button>` 을 유지해 Enter/Space 가 그대로 동작한다'
