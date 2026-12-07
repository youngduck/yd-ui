import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { OverlayProvider } from '../OverlayProvider'
import { useOverlay } from '../useOverlay'
import { ModalHeader } from './ModalHeader'
import { ModalFooter } from './ModalFooter'

const StatefulModalContent = ({ onClose }: { onClose: () => void }) => {
  const [count, setCount] = useState(0)

  return (
    <div>
      <ModalHeader>동적 제목 ({count})</ModalHeader>
      <button type="button" onClick={() => setCount(c => c + 1)}>
        증가
      </button>
      <ModalFooter>
        <button type="button" onClick={onClose}>
          취소
        </button>
        <button type="button" disabled={count === 0}>
          {count}건 저장
        </button>
      </ModalFooter>
    </div>
  )
}

const TestHarness = () => {
  const { modalOpen } = useOverlay()
  return (
    <button
      type="button"
      onClick={() =>
        modalOpen({
          config: { size: 'sm' },
          content: onClose => <StatefulModalContent onClose={onClose} />,
        })
      }
    >
      열기
    </button>
  )
}

describe('ModalHeader / ModalFooter Context 슬롯', () => {
  it('Modal 내부에서 ModalHeader/ModalFooter 가 고정 header/footer 영역으로 포탈되고 본문 상태와 동기화된다', () => {
    render(
      <OverlayProvider>
        <TestHarness />
      </OverlayProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: '열기' }))

    const dialog = screen.getByRole('dialog')
    const header = dialog.querySelector('header.yds-modal-header') as HTMLElement
    const footer = dialog.querySelector('footer.yds-modal-footer') as HTMLElement

    expect(header.hidden).toBe(false)
    expect(footer.hidden).toBe(false)
    expect(header.textContent).toBe('동적 제목 (0)')
    expect((screen.getByRole('button', { name: '0건 저장' }) as HTMLButtonElement).disabled).toBe(true)
    expect(dialog.getAttribute('aria-labelledby')).toBe(header.querySelector('h2')?.id)

    fireEvent.click(screen.getByRole('button', { name: '증가' }))

    expect(header.textContent).toBe('동적 제목 (1)')
    expect((screen.getByRole('button', { name: '1건 저장' }) as HTMLButtonElement).disabled).toBe(false)
  })

  it('Modal 외부에서 단독 렌더링하면 제자리에 fallback 렌더링된다', () => {
    render(
      <div>
        <ModalHeader>단독 제목</ModalHeader>
        <ModalFooter>
          <button type="button">확인</button>
        </ModalFooter>
      </div>,
    )

    expect(screen.getByRole('heading', { name: '단독 제목' })).toBeTruthy()
    expect(screen.getByRole('button', { name: '확인' })).toBeTruthy()
  })
})
