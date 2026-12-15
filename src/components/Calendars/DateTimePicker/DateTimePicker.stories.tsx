import { useState } from 'react'
import { Meta, StoryObj } from '@storybook/react'
import { DateTimePicker } from './DateTimePicker'
import { dateTimePickerArgTypes } from './DateTimePicker.gen'

const meta: Meta<typeof DateTimePicker> = {
  title: 'Components/Calendar/DateTimePicker',
  component: DateTimePicker,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
YD-UI 디자인 시스템의 날짜 + 시간 선택 피커입니다.

왼쪽 날짜 그리드(DatePicker 와 동일)와 오른쪽 시·분 목록에서 고른 뒤 **확인**을 누르면 \`YYYY-MM-DDTHH:mm\` 문자열로 값이 전달됩니다.

## 주요 특징
- 제어 컴포넌트: \`value\` / \`onValueChange\` (\`'2026-12-15T14:30'\`, \`input type="datetime-local"\` 과 같은 형식)
- 확인을 눌러야 반영, 바깥 클릭·Escape 는 취소
- \`minuteStep\` 으로 분 간격 지정 (기본 5분)
- md / lg / full 사이즈
- 접근성: 날짜 그리드·시·분 목록 각각 로빙 탭인덱스, Escape 닫기 + 트리거 포커스 복귀
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    ...dateTimePickerArgTypes,
    value: { control: false, description: '현재 선택된 값 (YYYY-MM-DDTHH:mm 형식, 제어 컴포넌트)' },
    onValueChange: { control: false, description: '확인을 눌렀을 때 호출되는 콜백' },
    minuteStep: { control: { type: 'select' }, options: [1, 5, 10, 15, 30], description: '분 목록 간격' },
    placeholder: { control: { type: 'text' }, description: '미선택 시 트리거에 표시할 문구' },
    disabled: { control: { type: 'boolean' }, description: '피커 전체 비활성화 여부' },
  },
}

export default meta

type Story = StoryObj<typeof DateTimePicker>

export const Default: Story = {
  render: args => {
    const [value, setValue] = useState('')

    return (
      <div className="flex flex-col gap-3">
        <DateTimePicker size={args.size} minuteStep={args.minuteStep} value={value} onValueChange={setValue} />
        <p className="text-yds-c1r text-gray-400">선택된 값: {value || '(없음)'}</p>
      </div>
    )
  },
  args: {
    size: 'md',
    minuteStep: 5,
  },
}

export const WithDefaultValue: Story = {
  render: () => {
    const [value, setValue] = useState('2026-12-15T14:30')

    return <DateTimePicker value={value} onValueChange={setValue} />
  },
}

export const ThirtyMinuteStep: Story = {
  render: () => {
    const [value, setValue] = useState('')

    return <DateTimePicker value={value} onValueChange={setValue} minuteStep={30} placeholder="30분 단위 예약" />
  },
}

export const AllSizes: Story = {
  render: () => {
    const [md, setMd] = useState('')
    const [lg, setLg] = useState('')
    const [full, setFull] = useState('')

    return (
      <div className="flex w-[480px] flex-col gap-8">
        <div>
          <div className="mb-2 text-lg font-bold text-white">Medium (기본)</div>
          <DateTimePicker size="md" value={md} onValueChange={setMd} />
        </div>
        <div>
          <div className="mb-2 text-lg font-bold text-white">Large</div>
          <DateTimePicker size="lg" value={lg} onValueChange={setLg} />
        </div>
        <div>
          <div className="mb-2 text-lg font-bold text-white">Full</div>
          <DateTimePicker size="full" value={full} onValueChange={setFull} />
        </div>
      </div>
    )
  },
}

export const Disabled: Story = {
  render: () => <DateTimePicker value="2026-12-15T14:30" onValueChange={() => {}} disabled />,
}
