import type { Meta, StoryObj } from '@storybook/react'
import { Skeleton } from './Skeleton'
import { skeletonArgTypes } from './Skeleton.gen'

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    ...skeletonArgTypes,
  },
}

export default meta
type Story = StoryObj<typeof Skeleton>

export const Default: Story = {
  render: () => (
    <div className="flex w-[320px] flex-col gap-3">
      <div className="flex items-center gap-3">
        <Skeleton variant="circle" width={44} height={44} />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton variant="text" textSize="b1" width="60%" />
          <Skeleton variant="text" textSize="c1r" width="40%" />
        </div>
      </div>
      <Skeleton variant="rect" height={100} />
    </div>
  ),
}

export const TypographySizes: Story = {
  render: () => (
    <div className="flex w-[360px] flex-col gap-3 text-white">
      {(['h2', 's1', 's2', 'b1', 'b2', 'c1m', 'c1r'] as const).map(size => (
        <div key={size} className="flex items-center gap-4">
          <span className="text-yds-c1m text-primary-100 w-12">{size}</span>
          <Skeleton variant="text" textSize={size} width="100%" />
        </div>
      ))}
    </div>
  ),
}
