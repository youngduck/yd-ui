import { type ReactNode, useContext, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { ModalSlotContext } from './ModalSlotContext'

export interface IModalFooterProps {
  children: ReactNode
  className?: string
}

/**
 * 모달 하단 고정 액션 슬롯.
 * Modal(useOverlay.modalOpen) 내부에서 사용하면 스크롤되지 않는 하단 푸터 영역에 자동으로 렌더링됩니다.
 * 본문 컴포넌트 내부 상태(로딩, 비활성화 등)를 그대로 따라가며, Modal 외부(예: 단위 테스트)에서는 제자리에 렌더링됩니다.
 */
export const ModalFooter = ({ children, className }: IModalFooterProps) => {
  const slotContext = useContext(ModalSlotContext)

  useLayoutEffect(() => {
    if (!slotContext) return
    return slotContext.registerFooter()
  }, [slotContext])

  const content = <div className={className ?? 'flex w-full gap-2'}>{children}</div>

  if (slotContext?.footerSlotEl) {
    return createPortal(content, slotContext.footerSlotEl)
  }

  return content
}

ModalFooter.displayName = 'ModalFooter'
