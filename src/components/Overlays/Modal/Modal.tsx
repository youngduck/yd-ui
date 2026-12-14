/**
 * 작성자: KYD
 * 기능:
 * 프로세스 설명: 프로세스 복잡시 노션링크 첨부권장
 */
import React, { useCallback, useId, useMemo, useState } from 'react'
import { modalVariants } from './Modal.gen'
import { IModal } from './ModalTypes'
import { ModalSlotContext } from './ModalSlotContext'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useScrollLock } from '../hooks/useScrollLock'

export const Modal = ({ onClose, children, size, title, footer }: IModal) => {
  const focusTrapRef = useFocusTrap<HTMLDivElement>()
  const titleId = useId()
  const [headerSlotEl, setHeaderSlotEl] = useState<HTMLElement | null>(null)
  const [footerSlotEl, setFooterSlotEl] = useState<HTMLElement | null>(null)
  const [headerSlotCount, setHeaderSlotCount] = useState(0)
  const [footerSlotCount, setFooterSlotCount] = useState(0)

  useScrollLock()

  //SECTION 메서드 영역
  const registerHeader = useCallback(() => {
    setHeaderSlotCount(prev => prev + 1)
    return () => setHeaderSlotCount(prev => Math.max(0, prev - 1))
  }, [])

  const registerFooter = useCallback(() => {
    setFooterSlotCount(prev => prev + 1)
    return () => setFooterSlotCount(prev => Math.max(0, prev - 1))
  }, [])

  const slotContextValue = useMemo(
    () => ({
      headerSlotEl,
      footerSlotEl,
      registerHeader,
      registerFooter,
    }),
    [headerSlotEl, footerSlotEl, registerHeader, registerFooter],
  )

  const handleCloseBubble = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }
  //!SECTION 메서드 영역

  const showHeader = Boolean(title) || headerSlotCount > 0
  const showFooter = Boolean(footer) || footerSlotCount > 0

  return (
    <ModalSlotContext.Provider value={slotContextValue}>
      <div className="yds-modal-backdrop" onClick={handleCloseBubble} onKeyDown={handleKeyDown} tabIndex={-1}>
        <div
          ref={focusTrapRef}
          className={modalVariants({ size })}
          role="dialog"
          aria-modal="true"
          aria-labelledby={showHeader ? titleId : undefined}
          tabIndex={-1}
        >
          <header
            className="yds-modal-header"
            hidden={!showHeader}
            style={showHeader ? undefined : { display: 'none' }}
          >
            <h2 id={titleId} className="yds-modal-title" ref={setHeaderSlotEl}>
              {title}
            </h2>
          </header>
          <div className="yds-modal-body">{children}</div>
          <footer
            className="yds-modal-footer"
            hidden={!showFooter}
            style={showFooter ? undefined : { display: 'none' }}
            ref={setFooterSlotEl}
          >
            {footer}
          </footer>
        </div>
      </div>
    </ModalSlotContext.Provider>
  )
}

Modal.displayName = 'Modal'
