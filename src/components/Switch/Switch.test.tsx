import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Switch } from './Switch'
import { Field } from '../Layouts'

const toggle = (name: string) => screen.getByRole('switch', { name }) as HTMLInputElement

describe('Switch', () => {
  it('라벨로 이름이 붙은 switch 로 노출된다', () => {
    render(<Switch label="알림 받기" />)

    expect(toggle('알림 받기').checked).toBe(false)
  })

  it('비제어: 클릭하면 상태가 바뀌고 onCheckedChange 로 알린다', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Switch label="알림 받기" onCheckedChange={onCheckedChange} />)

    await user.click(toggle('알림 받기'))

    expect(toggle('알림 받기').checked).toBe(true)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it('defaultChecked 로 처음부터 켜 둘 수 있다', () => {
    render(<Switch label="알림 받기" defaultChecked />)

    expect(toggle('알림 받기').checked).toBe(true)
  })

  it('제어: checked 를 바꾸지 않으면 클릭해도 그대로다', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Switch label="알림 받기" checked={false} onCheckedChange={onCheckedChange} />)

    await user.click(toggle('알림 받기'))

    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(toggle('알림 받기').checked).toBe(false)
  })

  it('제어: 부모 상태와 함께 바뀐다', async () => {
    const user = userEvent.setup()
    function Controlled() {
      const [on, setOn] = useState(false)
      return <Switch label="다크 모드" checked={on} onCheckedChange={setOn} />
    }
    render(<Controlled />)

    await user.click(toggle('다크 모드'))

    expect(toggle('다크 모드').checked).toBe(true)
  })

  it('Space 와 Enter 로 토글된다', async () => {
    const user = userEvent.setup()
    render(<Switch label="알림 받기" />)

    await user.tab()
    await user.keyboard(' ')
    expect(toggle('알림 받기').checked).toBe(true)

    await user.keyboard('{Enter}')
    expect(toggle('알림 받기').checked).toBe(false)
  })

  it('disabled 면 클릭·Enter 모두 무시한다', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Switch label="알림 받기" disabled onCheckedChange={onCheckedChange} />)

    await user.click(toggle('알림 받기'))
    toggle('알림 받기').focus()
    await user.keyboard('{Enter}')

    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(toggle('알림 받기').checked).toBe(false)
  })

  it('Field 안에서는 Field 의 라벨과 설명이 연결된다', () => {
    render(
      <Field label="자동 로그인" description="30일간 유지">
        <Switch />
      </Field>,
    )

    const input = toggle('자동 로그인')
    const describedBy = input.getAttribute('aria-describedby')
    expect(describedBy && document.getElementById(describedBy)?.textContent).toBe('30일간 유지')
  })
})
