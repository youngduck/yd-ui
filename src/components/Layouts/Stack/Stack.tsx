/**
 * 작성자: KYD
 * 기능: 자식들을 수직으로 나열하고 간격을 spacing 토큰으로 강제하는 레이아웃 컴포넌트
 * 프로세스 설명: 화면마다 임의의 gap 값을 쓰지 않도록 sm/md/lg 세 가지 간격만 허용합니다
 */

import type { VariantProps } from 'class-variance-authority'
import { stackVariants } from './Stack.gen'

// 변형·클래스는 specs/stack.yaml 에서 생성된다 (Stack.gen.ts).
export type { StackAlign, StackGap } from './Stack.gen'

type StackProps = React.ComponentPropsWithoutRef<'div'> & VariantProps<typeof stackVariants>

export function Stack({ gap, align, className = '', ...props }: StackProps) {
  return <div className={`${stackVariants({ gap, align })} ${className}`} {...props} />
}

Stack.displayName = 'Stack'
