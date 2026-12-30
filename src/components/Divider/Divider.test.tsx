import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Divider } from './Divider'

describe('Divider', () => {
  it('기본 가로 separator로 렌더링된다', () => {
    render(<Divider />)

    const sep = screen.getByRole('separator')
    expect(sep.getAttribute('aria-orientation')).toBe('horizontal')
    expect(sep.className).toContain('yds-divider-default')
    expect(sep.className).toContain('yds-divider-plain')
  })

  it('label과 subtle variant를 지원한다', () => {
    render(<Divider variant="subtle" label="또는" />)

    const sep = screen.getByRole('separator')
    expect(sep.className).toContain('yds-divider-subtle')
    expect(sep.className).not.toContain('yds-divider-plain')
    expect(screen.getByText('또는')).toBeTruthy()
  })

  it('vertical orientation을 지원한다', () => {
    render(<Divider orientation="vertical" />)

    const sep = screen.getByRole('separator')
    expect(sep.getAttribute('aria-orientation')).toBe('vertical')
    expect(sep.className).toContain('yds-divider-vertical')
  })
})
