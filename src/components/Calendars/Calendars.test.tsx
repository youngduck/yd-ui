import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DatePicker, DateTimePicker, MonthPicker, YearPicker } from '.'
import { parseDateTimeValue } from './utils/calendarDate'

// 트리거도 선택값과 같은 이름('2026년 7월 10일')을 가지므로 셀은 패널 안에서 찾는다
const inPanel = (name: string) => within(screen.getByRole('dialog')).getByRole('button', { name })

const openPicker = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { expanded: false }))
}

// 0.23.3 ~ 0.27.2: 템플릿 문자열에서 공백이 빠져 'yds-calendar-cellyds-calendar-cell-selected' 처럼
// 클래스가 붙어 버렸고, 오늘·선택·다른 달 셀과 빈 트리거가 기본 스타일을 잃었다
describe('Calendar 클래스 이름', () => {
  it('빈 트리거는 기본 클래스와 placeholder 클래스를 따로 갖는다', () => {
    render(<DatePicker value="" onValueChange={() => {}} />)

    const trigger = screen.getByRole('button', { name: /날짜 선택/ })
    expect(trigger.classList).toContain('yds-calendar-trigger')
    expect(trigger.classList).toContain('yds-calendar-trigger-empty')
  })

  it('DatePicker 선택 셀은 기본 셀 클래스를 유지한다', async () => {
    const user = userEvent.setup()
    render(<DatePicker value="2026-07-10" onValueChange={() => {}} />)
    await openPicker(user)

    const cell = inPanel('2026년 7월 10일')
    expect(cell.classList).toContain('yds-calendar-cell')
    expect(cell.classList).toContain('yds-calendar-cell-selected')
    expect(inPanel('2026년 6월 30일').classList).toContain('yds-calendar-cell')
  })

  it('MonthPicker · YearPicker 선택 셀도 기본 셀 클래스를 유지한다', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<MonthPicker value="2026-07" onValueChange={() => {}} />)
    await openPicker(user)
    for (const el of document.querySelectorAll('[aria-pressed="true"]')) {
      expect(el.classList).toContain('yds-calendar-cell')
    }
    unmount()

    render(<YearPicker value="2026" onValueChange={() => {}} />)
    await openPicker(user)
    for (const el of document.querySelectorAll('[aria-pressed="true"]')) {
      expect(el.classList).toContain('yds-calendar-cell')
    }
  })
})

describe('DatePicker', () => {
  it('날짜를 누르면 YYYY-MM-DD 로 알리고 닫힌다', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<DatePicker value="2026-07-10" onValueChange={onValueChange} />)
    await openPicker(user)

    await user.click(inPanel('2026년 7월 21일'))

    expect(onValueChange).toHaveBeenCalledWith('2026-07-21')
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('DateTimePicker', () => {
  function Controlled({ initial = '', minuteStep }: { initial?: string; minuteStep?: number }) {
    const [value, setValue] = useState(initial)
    return (
      <>
        <DateTimePicker value={value} onValueChange={setValue} minuteStep={minuteStep} />
        <output>{value}</output>
      </>
    )
  }

  it('날짜·시·분을 고르고 확인을 누르면 YYYY-MM-DDTHH:mm 로 반영된다', async () => {
    const user = userEvent.setup()
    render(<Controlled initial="2026-12-15T09:00" />)
    await openPicker(user)

    await user.click(inPanel('2026년 12월 24일'))
    expect(screen.getByRole('dialog')).toBeTruthy() // 날짜만 눌러서는 닫히지 않는다
    await user.click(inPanel('18시'))
    await user.click(inPanel('30분'))
    await user.click(inPanel('확인'))

    expect(screen.getByRole('status').textContent).toBe('2026-12-24T18:30')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('button', { name: /2026년 12월 24일 18:30/ })).toBeTruthy()
  })

  it('날짜를 고르기 전에는 확인이 비활성이다', async () => {
    const user = userEvent.setup()
    render(<Controlled />)
    await openPicker(user)

    expect((inPanel('확인') as HTMLButtonElement).disabled).toBe(true)
  })

  it('Escape 로 닫으면 고르던 값은 버린다', async () => {
    const user = userEvent.setup()
    render(<Controlled initial="2026-12-15T09:00" />)
    await openPicker(user)

    await user.click(inPanel('2026년 12월 24일'))
    await user.keyboard('{Escape}')

    expect(screen.getByRole('status').textContent).toBe('2026-12-15T09:00')
  })

  it('minuteStep 에 안 맞는 기존 분도 목록에 남아 선택 상태로 보인다', async () => {
    const user = userEvent.setup()
    render(<Controlled initial="2026-12-15T09:07" minuteStep={15} />)
    await openPicker(user)

    const minutes = screen.getByRole('group', { name: '분' })
    const labels = Array.from(minutes.querySelectorAll('button')).map(b => b.textContent)
    expect(labels).toEqual(['00', '07', '15', '30', '45'])
    expect(inPanel('7분').getAttribute('aria-pressed')).toBe('true')
  })
})

describe('parseDateTimeValue', () => {
  it('형식·범위가 맞지 않으면 null', () => {
    expect(parseDateTimeValue('2026-12-15T14:30')).toEqual({ year: 2026, month: 12, day: 15, hour: 14, minute: 30 })
    expect(parseDateTimeValue('2026-12-15')).toBeNull()
    expect(parseDateTimeValue('2026-02-30T10:00')).toBeNull()
    expect(parseDateTimeValue('2026-12-15T24:00')).toBeNull()
    expect(parseDateTimeValue('2026-12-15T10:60')).toBeNull()
  })
})
