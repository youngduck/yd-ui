import type { Meta, StoryObj } from '@storybook/react'
import { Spinner } from './Spinner'
import { spinnerArgTypes } from './Spinner.gen'

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    ...spinnerArgTypes,
  },
}

export default meta
type Story = StoryObj<typeof Spinner>

export const Default: Story = {
  args: {
    size: 'md',
    color: 'primary',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner size="sm" color="primary" />
      <Spinner size="md" color="primary" />
      <Spinner size="lg" color="primary" />
      <Spinner size="xl" color="primary" />
      <Spinner size="md" color="white" />
    </div>
  ),
}
