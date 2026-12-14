/**
 * 작성자: KYD
 * 기능: 사용자 입력을 받는 기본 입력 필드 컴포넌트
 * 프로세스 설명: 검색, 텍스트 입력, 폼 입력 등에 사용. 색상·간격·타이포그래피는 디자인 토큰에서 일괄 적용
 */

import React from 'react'
import type { VariantProps } from 'class-variance-authority'
import { inputVariants, inputWrapperVariants } from './Input.gen'
import { Search } from 'lucide-react'

// 변형·클래스는 specs/input.yaml 에서 생성된다 (Input.gen.ts).
export type { InputColor, InputSize, InputVariant } from './Input.gen'

export type InputProps = {} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'color'> &
  VariantProps<typeof inputVariants>

export function Input({ size, color, variant, disabled, className = '', ...props }: InputProps) {
  return (
    <div className={`${inputWrapperVariants({ color })} ${className}`}>
      <input className={inputVariants({ size, color, variant })} disabled={disabled} {...props} />
      {/* 아이콘은 input 뒤에 위치해야 input:disabled + 형제 선택자로 투명도가 동기화됨 (absolute 라 시각 위치는 동일) */}
      {variant === 'search' && <Search aria-hidden className="yds-input-icon" />}
    </div>
  )
}

Input.displayName = 'Input'
