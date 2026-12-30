import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RadioGroup } from './RadioGroup'

const options = [
  { label: '일반 배송', value: 'standard', description: '2~3일 소요' },
  { label: '새벽 배송', value: 'dawn' },
  { label: '방문 수령', value: 'pickup', disabled: true },
]

describe('RadioGroup', () => {
  it('radiogroup과 라디오 옵션들을 렌더링한다', () => {
    render(<RadioGroup options={options} defaultValue="standard" aria-label="배송 방식" />)

    expect(screen.getByRole('radiogroup', { name: '배송 방식' })).toBeTruthy()
    expect((screen.getByRole('radio', { name: /일반 배송/ }) as HTMLInputElement).checked).toBe(true)
    expect((screen.getByRole('radio', { name: /새벽 배송/ }) as HTMLInputElement).checked).toBe(false)
  })

  it('비제어: 다른 옵션을 클릭하면 선택이 바뀌고 onValueChange를 호출한다', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<RadioGroup options={options} defaultValue="standard" onValueChange={onValueChange} />)

    await user.click(screen.getByRole('radio', { name: /새벽 배송/ }))

    expect(onValueChange).toHaveBeenCalledWith('dawn')
    expect((screen.getByRole('radio', { name: /새벽 배송/ }) as HTMLInputElement).checked).toBe(true)
  })

  it('제어: 부모 상태와 함께 값이 바뀐다', async () => {
    const user = userEvent.setup()
    function Controlled() {
      const [val, setVal] = useState('standard')
      return <RadioGroup options={options} value={val} onValueChange={setVal} />
    }
    render(<Controlled />)

    await user.click(screen.getByRole('radio', { name: /새벽 배송/ }))

    expect((screen.getByRole('radio', { name: /새벽 배송/ }) as HTMLInputElement).checked).toBe(true)
  })

  it('비활성화된 옵션은 클릭해도 선택되지 않는다', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<RadioGroup options={options} defaultValue="standard" onValueChange={onValueChange} />)

    await user.click(screen.getByRole('radio', { name: /방문 수령/ }))

    expect(onValueChange).not.toHaveBeenCalled()
    expect((screen.getByRole('radio', { name: /일반 배송/ }) as HTMLInputElement).checked).toBe(true)
  })
})
