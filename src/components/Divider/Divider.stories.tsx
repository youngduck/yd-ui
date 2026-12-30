import type { Meta, StoryObj } from '@storybook/react'
import { Divider } from './Divider'
import { dividerArgTypes } from './Divider.gen'

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    ...dividerArgTypes,
  },
}

export default meta
type Story = StoryObj<typeof Divider>

export const Default: Story = {
  render: () => (
    <div className="flex w-[320px] flex-col gap-6 text-white">
      <div className="flex flex-col gap-2">
        <span className="text-yds-c1r text-primary-100">default (카드·테이블용)</span>
        <Divider />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-yds-c1r text-primary-100">subtle (설정 목록용)</span>
        <Divider variant="subtle" />
      </div>
      <Divider label="또는" />
      <div className="text-primary-100 flex items-center gap-3 text-sm">
        <span>홈</span>
        <Divider orientation="vertical" />
        <span>설정</span>
        <Divider orientation="vertical" />
        <span>프로필</span>
      </div>
    </div>
  ),
}
