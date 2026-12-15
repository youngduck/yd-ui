import { useState } from 'react'
import { Meta, StoryObj } from '@storybook/react'
import { Switch, type SwitchSize } from './Switch'
import { switchArgTypes } from './Switch.gen'
import { Field } from '../Layouts'

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
YD-UI 디자인 시스템의 토글 스위치입니다.

누르는 즉시 적용되는 on/off 설정에 씁니다. 제출해야 반영되는 선택이면 CheckBox 를 쓰세요.

## 주요 특징
- sm / md / lg 사이즈 (트랙·손잡이 크기 토큰화)
- 기본은 비제어(\`defaultChecked\`), 바깥에서 상태를 읽어야 할 때만 \`checked\` / \`onCheckedChange\` 로 제어
- 접근성: \`role="switch"\`, Space·Enter 토글, 포커스 링, \`prefers-reduced-motion\` 대응
- \`Field\` 로 감싸면 라벨·설명이 자동 연결
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    ...switchArgTypes,
    checked: { control: false, description: '켜짐 상태 (제어 모드). 주지 않으면 비제어로 동작합니다' },
    defaultChecked: { control: 'boolean', description: '처음 켜짐 상태 (비제어 모드)' },
    onCheckedChange: { control: false, description: '상태가 바뀔 때 호출되는 콜백' },
    label: { control: 'text', description: '스위치 오른쪽 라벨' },
    disabled: { control: 'boolean', description: '비활성화' },
  },
}

export default meta

type Story = StoryObj<typeof Switch>

export const Default: Story = {
  args: {
    size: 'md',
    label: '알림 받기',
    defaultChecked: false,
    disabled: false,
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-x-10 gap-y-6">
      {(['sm', 'md', 'lg'] as SwitchSize[]).map(size => (
        <div key={size} className="contents">
          <Switch size={size} label={`${size} · 꺼짐`} />
          <Switch size={size} label={`${size} · 켜짐`} defaultChecked />
        </div>
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Switch label="꺼짐 · 비활성" disabled />
      <Switch label="켜짐 · 비활성" disabled defaultChecked />
    </div>
  ),
}

export const Controlled: Story = {
  render: () => <ControlledExample />,
}

function ControlledExample() {
  const [enabled, setEnabled] = useState(true)
  return (
    <div className="flex flex-col gap-3 text-white">
      <Switch label="다크 모드" checked={enabled} onCheckedChange={setEnabled} />
      <span className="text-sm text-gray-300">현재: {enabled ? '켜짐' : '꺼짐'}</span>
    </div>
  )
}

export const WithField: Story = {
  render: () => (
    <div className="w-[320px]">
      <Field label="자동 로그인" description="이 기기에서 30일간 로그인을 유지합니다">
        <Switch />
      </Field>
    </div>
  ),
}
