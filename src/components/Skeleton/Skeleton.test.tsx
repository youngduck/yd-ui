import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Skeleton } from './Skeleton'

describe('Skeleton', () => {
  it('aria-hidden과 기본 rect/animated 클래스를 적용한다', () => {
    const { container } = render(<Skeleton />)
    const el = container.firstChild as HTMLElement

    expect(el.getAttribute('aria-hidden')).toBe('true')
    expect(el.className).toContain('yds-skeleton-rect')
    expect(el.className).toContain('yds-skeleton-animated')
  })

  it('textSize와 width/height 인라인 스타일을 적용한다', () => {
    const { container } = render(<Skeleton variant="text" textSize="s1" width={120} animated={false} />)
    const el = container.firstChild as HTMLElement

    expect(el.className).toContain('yds-skeleton-text')
    expect(el.className).toContain('yds-skeleton-text-s1')
    expect(el.className).not.toContain('yds-skeleton-animated')
    expect(el.style.width).toBe('120px')
  })
})
