import { useId, useState } from 'react'
import { clsx } from 'clsx'
import type { VariantProps } from 'class-variance-authority'
import { switchVariants } from './Switch.gen'

// 변형·클래스는 specs/switch.yaml 에서 생성된다 (Switch.gen.ts).
export type { SwitchSize } from './Switch.gen'

type SwitchProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'checked' | 'defaultChecked' | 'onChange' | 'role'
> & {
  /** 제어 모드: 켜짐 상태. 주지 않으면 비제어로 동작한다 */
  checked?: boolean
  /** 비제어 모드: 처음 켜짐 상태 */
  defaultChecked?: boolean
  /** 상태가 바뀔 때 호출. 비제어 모드에서도 알림 용도로 받을 수 있다 */
  onCheckedChange?: (checked: boolean) => void
  /** 스위치 오른쪽 라벨. 없으면 aria-label 이나 Field 의 label 로 이름을 붙인다 */
  label?: React.ReactNode
} & VariantProps<typeof switchVariants>

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  size,
  id,
  disabled,
  className,
  onKeyDown,
  ...props
}: SwitchProps) {
  const autoId = useId()
  const switchId = id ?? autoId

  const isControlled = checked !== undefined
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const isOn = isControlled ? checked : internalChecked

  const commit = (next: boolean) => {
    if (!isControlled) setInternalChecked(next)
    onCheckedChange?.(next)
  }

  // Space 는 네이티브 checkbox 가 처리한다. APG switch 패턴은 Enter 도 토글로 허용한다
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e)
    if (e.key === 'Enter' && !disabled) {
      e.preventDefault()
      commit(!isOn)
    }
  }

  return (
    <label htmlFor={switchId} className={clsx(switchVariants({ size }), disabled && 'yds-switch-disabled', className)}>
      {/* role="switch" 를 단 checkbox 는 checked 가 곧 aria-checked 로 읽힌다 */}
      <input
        id={switchId}
        type="checkbox"
        role="switch"
        className="yds-switch-input sr-only"
        checked={isOn}
        disabled={disabled}
        onChange={e => commit(e.target.checked)}
        onKeyDown={handleKeyDown}
        {...props}
      />
      <span className="yds-switch-track" aria-hidden="true">
        <span className="yds-switch-thumb" />
      </span>
      {label != null && <span className="yds-switch-label">{label}</span>}
    </label>
  )
}

Switch.displayName = 'Switch'
