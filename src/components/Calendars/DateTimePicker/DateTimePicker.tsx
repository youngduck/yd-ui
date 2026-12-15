import { useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'
import type { VariantProps } from 'class-variance-authority'
import { CalendarClock } from 'lucide-react'
import { dateTimePickerVariants } from './DateTimePicker.gen'
import { usePickerDropdown } from '../hooks/usePickerDropdown'
import { formatDateTimeValue, pad2, parseDateTimeValue } from '../utils/calendarDate'
import { DateGrid, type CalendarDay } from '../DatePicker/DateGrid'

// 변형·클래스는 specs/date-time-picker.yaml 에서 생성된다 (DateTimePicker.gen.ts).
export type { DateTimePickerSize } from './DateTimePicker.gen'

type DateTimePickerProps = {
  /** 현재 선택된 값 (YYYY-MM-DDTHH:mm 형식, 미선택 시 빈 문자열) */
  value: string
  /** 확인을 눌렀을 때 호출 */
  onValueChange: (value: string) => void
  /** 선택 가능한 최소 연도 */
  minYear?: number
  /** 선택 가능한 최대 연도 */
  maxYear?: number
  /** 분 목록 간격 (1 · 5 · 10 · 15 · 30 등 60의 약수) */
  minuteStep?: number
  /** 미선택 시 트리거에 표시할 문구 */
  placeholder?: string
  /** 피커 전체 비활성화 여부 */
  disabled?: boolean
} & Omit<React.ComponentPropsWithoutRef<'div'>, 'onChange'> &
  VariantProps<typeof dateTimePickerVariants>

const HOURS = Array.from({ length: 24 }, (_, i) => i)

const formatLabel = (day: CalendarDay, hour: number, minute: number) =>
  `${day.year}년 ${day.month}월 ${day.day}일 ${pad2(hour)}:${pad2(minute)}`

export function DateTimePicker({
  value,
  onValueChange,
  minYear = 1900,
  maxYear = 2100,
  minuteStep = 5,
  placeholder = '날짜·시간 선택',
  disabled,
  size,
  className = '',
  ...props
}: DateTimePickerProps) {
  const { isOpen, containerRef, setTriggerRef, setPanelRef, panelStyle, toggle, close, handlePanelKeyDown } =
    usePickerDropdown()

  const selected = parseDateTimeValue(value)

  return (
    <div ref={containerRef} className={`${dateTimePickerVariants({ size })} ${className}`} {...props}>
      <button
        ref={setTriggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        disabled={disabled}
        className={clsx('yds-calendar-trigger', !selected && 'yds-calendar-trigger-empty')}
        onClick={toggle}
      >
        {selected ? formatLabel(selected, selected.hour, selected.minute) : placeholder}
        <CalendarClock size={20} aria-hidden />
      </button>
      {isOpen && (
        <div
          ref={setPanelRef}
          role="dialog"
          aria-label="날짜·시간 선택 달력"
          className="yds-calendar-panel"
          style={panelStyle}
          onKeyDown={handlePanelKeyDown}
        >
          <DateTimePanel
            selected={selected}
            minYear={minYear}
            maxYear={maxYear}
            minuteStep={minuteStep}
            onConfirm={next => {
              onValueChange(next)
              close(true)
            }}
          />
        </div>
      )}
    </div>
  )
}

DateTimePicker.displayName = 'DateTimePicker'

type DateTimePanelProps = {
  selected: ReturnType<typeof parseDateTimeValue>
  minYear: number
  maxYear: number
  minuteStep: number
  onConfirm: (value: string) => void
}

/**
 * 날짜를 눌러도 바로 닫지 않고, 시·분까지 고른 뒤 확인으로 한 번에 반영한다.
 * 패널이 열릴 때마다 새로 마운트되므로 바깥 클릭·Escape 로 닫으면 고르던 값은 버려진다.
 */
function DateTimePanel({ selected, minYear, maxYear, minuteStep, onConfirm }: DateTimePanelProps) {
  const [day, setDay] = useState<CalendarDay | null>(selected)
  const [hour, setHour] = useState(selected?.hour ?? 0)
  const [minute, setMinute] = useState(selected?.minute ?? 0)

  // 기존 값의 분이 간격에 안 맞아도(예: 5분 간격에 07분) 목록에 넣어 선택 상태를 잃지 않게 한다
  const stepped = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep)
  const minutes = [...new Set([...stepped, minute])].sort((x, y) => x - y)

  return (
    <>
      <div className="yds-calendar-datetime">
        <div className="yds-calendar-datetime-date">
          <DateGrid selected={day} minYear={minYear} maxYear={maxYear} onSelect={setDay} />
        </div>
        <TimeColumn label="시" unit="시" values={HOURS} selected={hour} onSelect={setHour} />
        <TimeColumn label="분" unit="분" values={minutes} selected={minute} onSelect={setMinute} />
      </div>
      <div className="yds-calendar-footer">
        <span className="yds-calendar-footer-label" aria-live="polite">
          {day ? formatLabel(day, hour, minute) : '날짜를 선택하세요'}
        </span>
        <button
          type="button"
          className="yds-calendar-confirm"
          disabled={!day}
          onClick={() => day && onConfirm(formatDateTimeValue(day.year, day.month, day.day, hour, minute))}
        >
          확인
        </button>
      </div>
    </>
  )
}

type TimeColumnProps = {
  label: string
  unit: string
  values: number[]
  selected: number
  onSelect: (value: number) => void
}

const TIME_KEY_MOVES: Record<string, (index: number, last: number) => number> = {
  ArrowDown: (index, last) => Math.min(index + 1, last),
  ArrowUp: index => Math.max(index - 1, 0),
  Home: () => 0,
  End: (_, last) => last,
}

// 시·분 세로 목록. 날짜 그리드와 같은 로빙 탭인덱스 — Tab 한 번에 목록 하나, 안에서는 ↑↓·Home·End
function TimeColumn({ label, unit, values, selected, onSelect }: TimeColumnProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const selectedIndex = Math.max(values.indexOf(selected), 0)
  const [focusIndex, setFocusIndex] = useState(selectedIndex)

  // 열릴 때 선택된 항목이 목록 가운데 오도록. scrollIntoView 는 페이지까지 굴려서 쓰지 않는다
  useEffect(() => {
    const list = listRef.current
    const item = itemRefs.current[selectedIndex]
    if (list && item) list.scrollTop = item.offsetTop - (list.clientHeight - item.offsetHeight) / 2
  }, [])

  const moveFocus = (next: number) => {
    setFocusIndex(next)
    itemRefs.current[next]?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = TIME_KEY_MOVES[e.key]?.(index, values.length - 1)
    if (next === undefined) return
    e.preventDefault()
    moveFocus(next)
  }

  return (
    <div className="yds-calendar-time">
      <span className="yds-calendar-weekday" aria-hidden="true">
        {label}
      </span>
      <div ref={listRef} role="group" aria-label={label} className="yds-calendar-time-list">
        {values.map((v, index) => (
          <button
            key={v}
            ref={el => {
              itemRefs.current[index] = el
            }}
            type="button"
            tabIndex={index === focusIndex ? 0 : -1}
            aria-pressed={v === selected}
            aria-label={`${v}${unit}`}
            className={clsx('yds-calendar-cell', v === selected && 'yds-calendar-cell-selected')}
            onClick={() => {
              setFocusIndex(index)
              onSelect(v)
            }}
            onKeyDown={e => handleKeyDown(e, index)}
          >
            {pad2(v)}
          </button>
        ))}
      </div>
    </div>
  )
}
