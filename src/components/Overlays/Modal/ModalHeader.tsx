import { type ReactNode, useContext, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { ModalSlotContext } from './ModalSlotContext'

export interface IModalHeaderProps {
  children: ReactNode
  className?: string
}

/**
 * 모달 상단 고정 제목 슬롯.
 * Modal(useOverlay.modalOpen) 내부에서 사용하면 스크롤되지 않는 상단 헤더(h2) 영역에 자동으로 렌더링됩니다.
 * Modal 외부(예: 단위 테스트)에서는 제자리에 h2로 fallback 렌더링됩니다.
 */
export const ModalHeader = ({ children, className }: IModalHeaderProps) => {
  const slotContext = useContext(ModalSlotContext)

  useLayoutEffect(() => {
    if (!slotContext) return
    return slotContext.registerHeader()
  }, [slotContext])

  if (slotContext?.headerSlotEl) {
    return createPortal(children, slotContext.headerSlotEl)
  }

  return <h2 className={className ?? 'yds-modal-title'}>{children}</h2>
}

ModalHeader.displayName = 'ModalHeader'
