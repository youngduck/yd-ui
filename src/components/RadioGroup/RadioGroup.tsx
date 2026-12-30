import { useId, useState } from 'react'
import { clsx } from 'clsx'
import type { VariantProps } from 'class-variance-authority'
import { radioGroupVariants } from './RadioGroup.gen'

export type { RadioGroupOrientation, RadioGroupSize, RadioGroupShape } from './RadioGroup.gen'

export interface RadioOption {
  label: React.ReactNode
  value: string
  description?: React.ReactNode
  disabled?: boolean
}

export interface RadioGroupProps extends VariantProps<typeof radioGroupVariants> {
  options: RadioOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  disabled?: boolean
  className?: string
  'aria-label'?: string
  'aria-labelledby'?: string
}

export function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  orientation,
  size,
  shape,
  disabled = false,
  className,
  ...ariaProps
}: RadioGroupProps) {
  const autoName = useId()
  const groupName = name ?? autoName
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue ?? '')
  const currentValue = isControlled ? value : internalValue

  const handleChange = (next: string) => {
    if (!isControlled) setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <div role="radiogroup" className={clsx(radioGroupVariants({ orientation, size, shape }), className)} {...ariaProps}>
      {options.map(option => {
        const isDisabled = disabled || option.disabled
        const isChecked = currentValue === option.value
        return (
          <label key={option.value} className={clsx('yds-radio-item', isDisabled && 'yds-radio-item-disabled')}>
            <input
              type="radio"
              name={groupName}
              value={option.value}
              checked={isChecked}
              disabled={isDisabled}
              onChange={() => handleChange(option.value)}
              className="yds-radio-input sr-only"
            />
            <span className="yds-radio-indicator" aria-hidden="true">
              <span className="yds-radio-dot" />
            </span>
            <span className="yds-radio-content">
              <span className="yds-radio-label">{option.label}</span>
              {option.description != null && <span className="yds-radio-description">{option.description}</span>}
            </span>
          </label>
        )
      })}
    </div>
  )
}

RadioGroup.displayName = 'RadioGroup'
