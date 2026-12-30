import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Spinner } from './Spinner'

describe('Spinner', () => {
  it('role="status"와 기본 라벨로 노출된다', () => {
    render(<Spinner />)

    const status = screen.getByRole('status', { name: '로딩 중' })
    expect(status).toBeTruthy()
    expect(status.className).toContain('yds-spinner-md')
    expect(status.className).toContain('yds-spinner-primary')
  })

  it('size, color, 커스텀 label이 적용된다', () => {
    render(<Spinner size="xl" color="white" label="불러오는 중" />)

    const status = screen.getByRole('status', { name: '불러오는 중' })
    expect(status.className).toContain('yds-spinner-xl')
    expect(status.className).toContain('yds-spinner-white')
  })
})
