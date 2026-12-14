/**
 * 작성자: KYD
 * 기능: 콘텐츠를 담는 면(surface) 컴포넌트
 * 프로세스 설명: outlined(테두리) / filled(배경) 두 가지 variant 로 대시보드 타일, 패널, 폼 컨테이너 등에 사용
 */

import type { VariantProps } from 'class-variance-authority'
import { cardVariants } from './Card.gen'

// 변형·클래스는 specs/card.yaml 에서 생성된다 (Card.gen.ts).
export type { CardVariant } from './Card.gen'

type CardProps = {
  children: React.ReactNode
} & React.ComponentPropsWithoutRef<'div'> &
  VariantProps<typeof cardVariants>

export function Card({ variant, children, className = '', ...props }: CardProps) {
  return (
    <div className={`${cardVariants({ variant })} ${className}`} {...props}>
      {children}
    </div>
  )
}

Card.displayName = 'Card'
