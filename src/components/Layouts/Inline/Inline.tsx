/**
 * 작성자: KYD
 * 기능: 자식들을 수평으로 나열(공간 부족 시 줄바꿈)하고 간격을 spacing 토큰으로 강제하는 레이아웃 컴포넌트
 * 프로세스 설명: 버튼 그룹, 칩 목록, 필터 바처럼 가로로 흐르는 요소 배치에 사용합니다
 */

import type { VariantProps } from 'class-variance-authority'
import { inlineVariants } from './Inline.gen'

// 변형·클래스는 specs/inline.yaml 에서 생성된다 (Inline.gen.ts).
export type { InlineAlign, InlineGap, InlineJustify } from './Inline.gen'

type InlineProps = React.ComponentPropsWithoutRef<'div'> & VariantProps<typeof inlineVariants>

export function Inline({ gap, align, justify, className = '', ...props }: InlineProps) {
  return <div className={`${inlineVariants({ gap, align, justify })} ${className}`} {...props} />
}

Inline.displayName = 'Inline'
