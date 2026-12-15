import { clsx } from 'clsx'
import type { VariantProps } from 'class-variance-authority'
import { datePickerVariants } from './DatePicker.gen'
import { CalendarDays } from 'lucide-react'
import { usePickerDropdown } from '../hooks/usePickerDropdown'
import { formatDateValue, parseDateValue } from '../utils/calendarDate'
import { DateGrid } from './DateGrid'

// 변형·클래스는 specs/date-picker.yaml 에서 생성된다 (DatePicker.gen.ts).
export type { DatePickerSize } from './DatePicker.gen'

type DatePickerProps = {
  /** 현재 선택된 값 (YYYY-MM-DD 형식, 미선택 시 빈 문자열) */
  value: string
  /** 값이 변경될 때 호출 */
  onValueChange: (value: string) => void
  /** 선택 가능한 최소 연도 */
  minYear?: number
  /** 선택 가능한 최대 연도 */
  maxYear?: number
  /** 미선택 시 트리거에 표시할 문구 */
  placeholder?: string
  /** 피커 전체 비활성화 여부 */
  disabled?: boolean
} & Omit<React.ComponentPropsWithoutRef<'div'>, 'onChange'> &
  VariantProps<typeof datePickerVariants>

export function DatePicker({
  value,
  onValueChange,
  minYear = 1900,
  maxYear = 2100,
  placeholder = '날짜 선택',
  disabled,
  size,
  className = '',
  ...props
}: DatePickerProps) {
  const { isOpen, containerRef, setTriggerRef, setPanelRef, panelStyle, toggle, close, handlePanelKeyDown } =
    usePickerDropdown()

  const selected = parseDateValue(value)

  return (
    <div ref={containerRef} className={`${datePickerVariants({ size })} ${className}`} {...props}>
      <button
        ref={setTriggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        disabled={disabled}
        className={clsx('yds-calendar-trigger', !selected && 'yds-calendar-trigger-empty')}
        onClick={toggle}
      >
        {selected ? `${selected.year}년 ${selected.month}월 ${selected.day}일` : placeholder}
        <CalendarDays size={20} aria-hidden />
      </button>
      {isOpen && (
        <div
          ref={setPanelRef}
          role="dialog"
          aria-label="날짜 선택 달력"
          className="yds-calendar-panel"
          style={panelStyle}
          onKeyDown={handlePanelKeyDown}
        >
          <DateGrid
            selected={selected}
            minYear={minYear}
            maxYear={maxYear}
            onSelect={day => {
              onValueChange(formatDateValue(day.year, day.month, day.day))
              close(true)
            }}
          />
        </div>
      )}
    </div>
  )
}

DatePicker.displayName = 'DatePicker'
