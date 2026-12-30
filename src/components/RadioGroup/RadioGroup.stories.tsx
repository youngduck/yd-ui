import type { Meta, StoryObj } from '@storybook/react'
import { RadioGroup } from './RadioGroup'
import { radioGroupArgTypes } from './RadioGroup.gen'

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    ...radioGroupArgTypes,
  },
}

export default meta
type Story = StoryObj<typeof RadioGroup>

const sampleOptions = [
  { label: '일반 배송', value: 'standard', description: '영업일 기준 2~3일 소요' },
  { label: '새벽 배송', value: 'dawn', description: '내일 오전 7시 전 도착' },
  { label: '방문 수령', value: 'pickup', disabled: true, description: '현재 일시 중단' },
]

export const Default: Story = {
  args: {
    options: sampleOptions,
    defaultValue: 'standard',
    orientation: 'vertical',
    size: 'md',
  },
}

export const Horizontal: Story = {
  args: {
    options: [
      { label: '일간', value: 'day' },
      { label: '주간', value: 'week' },
      { label: '월간', value: 'month' },
    ],
    defaultValue: 'week',
    orientation: 'horizontal',
  },
}
