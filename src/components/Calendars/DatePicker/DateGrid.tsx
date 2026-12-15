import { useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  CALENDAR_WEEKDAY_LABELS,
  clampYear,
  getDaysInMonth,
  getFirstWeekday,
  getToday,
  moveGridFocus,
} from '../utils/calendarDate'

const GRID_COLS = 7
// 항상 6주(42칸) 고정 그리드로 렌더링해 월 이동 시 패널 높이가 변하지 않도록 함
const CELL_COUNT = 42

export type CalendarDay = { year: number; month: number; day: number }

type DateCell = CalendarDay & {
  /** 표시 중인 달의 앞뒤를 채우는 다른 달 날짜 여부 */
  outside: boolean
}

// 표시 중인 달의 6주 그리드 셀 목록 (앞뒤는 이전/다음 달 날짜로 채움)
const buildDateCells = (year: number, month: number): DateCell[] => {
  const firstWeekday = getFirstWeekday(year, month)
  const daysInMonth = getDaysInMonth(year, month)
  const prevYear = month === 1 ? year - 1 : year
  const prevMonth = month === 1 ? 12 : month - 1
  const nextYear = month === 12 ? year + 1 : year
  const nextMonth = month === 12 ? 1 : month + 1
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth)

  const cells: DateCell[] = []
  for (let i = 0; i < firstWeekday; i++) {
    cells.push({ year: prevYear, month: prevMonth, day: daysInPrevMonth - firstWeekday + 1 + i, outside: true })
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ year, month, day, outside: false })
  }
  for (let day = 1; cells.length < CELL_COUNT; day++) {
    cells.push({ year: nextYear, month: nextMonth, day, outside: true })
  }
  return cells
}

type DateGridProps = {
  selected: CalendarDay | null
  onSelect: (day: CalendarDay) => void
  minYear: number
  maxYear: number
}

/**
 * DatePicker · DateTimePicker 가 같이 쓰는 월 이동 헤더 + 요일 + 6주 날짜 그리드.
 * 패널이 열릴 때만 렌더되므로, 마운트 = 열림으로 보고 선택값(없으면 오늘) 셀에 포커스한다.
 */
export function DateGrid({ selected, onSelect, minYear, maxYear }: DateGridProps) {
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([])
  const today = getToday()

  const [initial] = useState(() => {
    const base = selected ?? today
    const year = clampYear(base.year, minYear, maxYear)
    const month = year === base.year ? base.month : 1
    const day = year === base.year && month === base.month ? base.day : 1
    return { year, month, index: getFirstWeekday(year, month) + day - 1 }
  })
  const [viewYear, setViewYear] = useState(initial.year)
  const [viewMonth, setViewMonth] = useState(initial.month)
  // 로빙 탭인덱스: 그리드에서 포커스를 받을 셀 인덱스
  const [focusIndex, setFocusIndex] = useState(initial.index)

  const cells = buildDateCells(viewYear, viewMonth)

  // 패널 위치가 잡힌 다음 프레임에 포커스해야 스크롤 점프가 없다
  useEffect(() => {
    const id = requestAnimationFrame(() => cellRefs.current[initial.index]?.focus())
    return () => cancelAnimationFrame(id)
  }, [])

  const canGoPrev = viewYear > minYear || (viewYear === minYear && viewMonth > 1)
  const canGoNext = viewYear < maxYear || (viewYear === maxYear && viewMonth < 12)

  const goPrevMonth = () => {
    if (viewMonth === 1) {
      setViewYear(viewYear - 1)
      setViewMonth(12)
    } else {
      setViewMonth(viewMonth - 1)
    }
  }

  const goNextMonth = () => {
    if (viewMonth === 12) {
      setViewYear(viewYear + 1)
      setViewMonth(1)
    } else {
      setViewMonth(viewMonth + 1)
    }
  }

  const handleCellKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = moveGridFocus(index, CELL_COUNT, GRID_COLS, e.key)
    if (next === null) return

    e.preventDefault()

    // 범위 밖 날짜 셀은 disabled 라 포커스를 받을 수 없으므로 이동하지 않음 (포커스 유실 방지)
    const targetCell = cells[next]
    if (targetCell.year < minYear || targetCell.year > maxYear) return

    setFocusIndex(next)
    cellRefs.current[next]?.focus()
  }

  return (
    <>
      <div className="yds-calendar-header">
        <button
          type="button"
          className="yds-calendar-nav-button"
          aria-label="이전 달"
          disabled={!canGoPrev}
          onClick={goPrevMonth}
        >
          <ChevronLeft size={20} aria-hidden />
        </button>
        <span className="yds-calendar-header-label" aria-live="polite">
          {viewYear}년 {viewMonth}월
        </span>
        <button
          type="button"
          className="yds-calendar-nav-button"
          aria-label="다음 달"
          disabled={!canGoNext}
          onClick={goNextMonth}
        >
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
      <div className="yds-calendar-weekdays" aria-hidden="true">
        {CALENDAR_WEEKDAY_LABELS.map(label => (
          <span key={label} className="yds-calendar-weekday">
            {label}
          </span>
        ))}
      </div>
      <div className="yds-calendar-grid yds-calendar-grid-cols-7">
        {cells.map((cell, index) => {
          const isSelected =
            selected !== null &&
            selected.year === cell.year &&
            selected.month === cell.month &&
            selected.day === cell.day
          const isToday = today.year === cell.year && today.month === cell.month && today.day === cell.day

          return (
            <button
              key={`${cell.year}-${cell.month}-${cell.day}`}
              ref={el => {
                cellRefs.current[index] = el
              }}
              type="button"
              tabIndex={index === focusIndex ? 0 : -1}
              aria-pressed={isSelected}
              aria-label={`${cell.year}년 ${cell.month}월 ${cell.day}일`}
              aria-current={isToday ? 'date' : undefined}
              disabled={cell.year < minYear || cell.year > maxYear}
              className={clsx(
                'yds-calendar-cell',
                cell.outside && 'yds-calendar-cell-outside',
                isToday && 'yds-calendar-cell-today',
                isSelected && 'yds-calendar-cell-selected',
              )}
              onClick={() => {
                setFocusIndex(index)
                onSelect(cell)
              }}
              onKeyDown={e => handleCellKeyDown(e, index)}
            >
              {cell.day}
            </button>
          )
        })}
      </div>
    </>
  )
}
