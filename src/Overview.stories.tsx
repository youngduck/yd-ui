import type { Meta, StoryObj } from '@storybook/react'
import React, { useState } from 'react'
import { Button } from './components/Button/Button'
import { Card } from './components/Cards/Card/Card'
import { PagedCard } from './components/Cards/PagedCard'
import { Input } from './components/Inputs/Input/Input'
import { NumberInput } from './components/Inputs/NumberInput/NumberInput'
import { CheckBox } from './components/CheckBox/CheckBox'
import { SelectBox } from './components/SelectBox/SelectBox'
import { useSelectBox } from './components/SelectBox/hooks/useSelectBox'
import { Chips } from './components/Chips/Chips'
import { Tabs, type TabsSize, type TabsVariant } from './components/Tabs/Tabs'
import { Accordion } from './components/Accordion'
import { YearPicker } from './components/Calendars/YearPicker/YearPicker'
import { MonthPicker } from './components/Calendars/MonthPicker/MonthPicker'
import { DatePicker } from './components/Calendars/DatePicker/DatePicker'
import { DateTimePicker } from './components/Calendars/DateTimePicker/DateTimePicker'
import { Switch } from './components/Switch/Switch'
import { RadioGroup } from './components/RadioGroup/RadioGroup'
import { Spinner } from './components/Spinner/Spinner'
import { Skeleton } from './components/Skeleton/Skeleton'
import { Divider } from './components/Divider/Divider'
import { Stack } from './components/Layouts/Stack/Stack'
import { Table, THead, TBody, Tr, Th, Td } from './components/Table'

const meta: Meta = {
  title: 'Overview',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

const OverviewPage: React.FC = () => {
  const [checked1, setChecked1] = useState(false)
  const [checked2, setChecked2] = useState(true)
  const [checked3, setChecked3] = useState(false)

  const [amount, setAmount] = useState('400000')

  const [year, setYear] = useState('2026')
  const [month, setMonth] = useState('2026-07')
  const [date, setDate] = useState('2026-07-10')
  const [dateTime, setDateTime] = useState('2026-07-10T14:30')

  const tabOptions = [
    { label: '전체', value: 'all' },
    { label: '국내', value: 'domestic' },
    { label: '해외', value: 'overseas' },
  ]

  const tabVariants: { variant: TabsVariant; label: string }[] = [
    { variant: 'segmented', label: 'Segmented' },
    { variant: 'underline', label: 'Underline' },
  ]
  const tabSizes: { size: TabsSize; label: string }[] = [
    { size: 'lg', label: 'Large' },
    { size: 'md', label: 'Medium' },
    { size: 'sm', label: 'Small' },
  ]

  const accordionItems = [
    {
      label: '배송은 얼마나 걸리나요?',
      value: 'delivery',
      content: <span>영업일 기준 2~3일 이내에 발송됩니다.</span>,
    },
    {
      label: '교환·반품이 가능한가요?',
      value: 'return',
      content: <span>수령 후 7일 이내 신청하시면 가능합니다.</span>,
    },
  ]

  const selectBox1 = useSelectBox({
    options: [
      { label: 'option1', value: 'Option A' },
      { label: 'option2', value: 'Option B' },
      { label: 'option3', value: 'Option C' },
    ],
    defaultValue: 'Option A',
  })

  const selectBox2 = useSelectBox({
    options: [
      { label: 'option1', value: 'Option A' },
      { label: 'option2', value: 'Option B' },
    ],
    search: true,
  })

  const primaryColors = [
    { name: 'primary-50', value: 'rgb(252, 246, 223)', class: 'bg-primary-50' },
    { name: 'primary-100', value: 'rgb(201, 191, 145)', class: 'bg-primary-100' },
    { name: 'primary-200', value: 'rgb(253, 230, 138)', class: 'bg-primary-200' },
    { name: 'primary-300', value: 'rgb(236, 203, 67)', class: 'bg-primary-300' },
    { name: 'primary-400', value: 'rgb(233, 190, 17)', class: 'bg-primary-400' },
  ]

  const secondaryColors = [
    { name: 'secondary-50', value: 'rgb(77,89,109)', class: 'bg-secondary-50' },
    { name: 'secondary-100', value: 'rgb(52,58,70)', class: 'bg-secondary-100' },
    { name: 'secondary-200', value: 'rgb(32,36,45)', class: 'bg-secondary-200' },
    { name: 'secondary-300', value: 'rgb(42,48,60)', class: 'bg-secondary-300' },
    { name: 'secondary-400', value: 'rgb(25,25,31)', class: 'bg-secondary-400' },
  ]

  const systemColors = [
    { name: 'success / income', varName: '--color-success' },
    { name: 'error / expense', varName: '--color-error' },
  ]

  const pageBox = 'flex h-full w-full items-center justify-center text-yds-b1 text-white'

  return (
    <div className="bg-background-primary min-h-screen p-10">
      <div className="mx-auto flex w-[1000px] max-w-full flex-col gap-10">
        {/* 1행: 로고 + 색상 */}
        <div className="flex items-center gap-12">
          <div className="flex shrink-0 flex-col items-center">
            <img src="/logo.png" alt="YD-UI Logo" className="h-60 w-60" />
            <h1 className="text-yds-h1 text-primary-400">YD - Design System</h1>
          </div>
          <Card variant="outlined" className="flex flex-1 flex-col gap-6">
            <h2 className="text-yds-h2 text-primary-300">Colors</h2>
            <div>
              <div className="text-yds-c1m mb-2 text-gray-300">Primary</div>
              <div className="flex gap-3">
                {primaryColors.map(c => (
                  <div key={c.name} className={`${c.class} h-20 w-20 rounded-lg`} />
                ))}
              </div>
            </div>
            <div>
              <div className="text-yds-c1m mb-2 text-gray-300">Secondary</div>
              <div className="flex gap-3">
                {secondaryColors.map(c => (
                  <div key={c.name} className={`${c.class} border-secondary-50 h-20 w-20 rounded-lg`} />
                ))}
              </div>
            </div>
            <div>
              <div className="text-yds-c1m mb-2 text-gray-300">System</div>
              <div className="flex gap-3">
                {systemColors.map(c => (
                  <div key={c.name} className="h-20 w-20 rounded-lg" style={{ backgroundColor: `var(${c.varName})` }} />
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* 2행: Button, Input, CheckBox · Switch */}
        <div className="grid grid-cols-3 gap-8">
          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Button</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" variant="fill" color="primary">
                Small
              </Button>
              <Button size="md" variant="fill" color="primary">
                Medium
              </Button>
              <Button size="lg" variant="fill" color="primary">
                Large
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button size="sm" variant="outlined" color="primary">
                Small
              </Button>
              <Button size="md" variant="outlined" color="primary">
                Medium
              </Button>
              <Button size="lg" variant="outlined" color="primary">
                Large
              </Button>
            </div>
            <div className="mt-3">
              <Button size="full" variant="fill" color="primary">
                Full Width
              </Button>
            </div>
          </Card>

          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Input</h2>
            <div className="flex flex-col gap-3">
              <Input size="full" variant="search" color="white" placeholder="검색..." />
              <Input size="full" variant="input" color="primary-400" placeholder="입력..." />
              <Input size="full" variant="input" color="primary-100" placeholder="입력..." />
              <Input size="full" variant="input" color="primary-400" placeholder="Disabled" disabled />
              <NumberInput size="full" value={amount} onValueChange={setAmount} suffix="원" aria-label="금액" />
            </div>
          </Card>

          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">CheckBox</h2>
            <div className="flex flex-col gap-3">
              <CheckBox value="Unchecked" checked={checked1} onCheckedChange={setChecked1} shape="square" />
              <CheckBox value="Checked" checked={checked2} onCheckedChange={setChecked2} shape="square" />
              <CheckBox value="Check Shape" checked={checked3} onCheckedChange={setChecked3} shape="check" />
              <CheckBox value="Indeterminate" checked={false} onCheckedChange={() => {}} indeterminate shape="square" />
            </div>
            <h2 className="text-yds-h2 text-primary-300 mt-8 mb-4">Switch</h2>
            <div className="flex flex-col gap-3">
              <Switch size="sm" label="Small" defaultChecked />
              <Switch size="md" label="Medium" />
              <Switch size="lg" label="Large" defaultChecked />
              <Switch label="Disabled" disabled />
            </div>
          </Card>
        </div>

        {/* 3행: SelectBox, Chips, Table */}
        <div className="grid grid-cols-3 gap-8">
          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">SelectBox</h2>
            <div className="flex flex-col gap-3">
              <SelectBox selectBoxHook={selectBox1} size="full" />
              <SelectBox selectBoxHook={selectBox2} size="full" />
            </div>
          </Card>

          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Chips</h2>
            <div className="flex flex-wrap gap-3">
              <Chips variant="fill" color="primary">
                <span className="text-black">Fill</span>
              </Chips>
              <Chips variant="outlined" color="primary">
                Outlined
              </Chips>
              <Chips variant="fill" color="primary">
                <span className="text-black">Tag</span>
              </Chips>
              <Chips variant="outlined" color="primary">
                Label
              </Chips>
            </div>
          </Card>

          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Table</h2>
            <Table>
              <THead>
                <Tr>
                  <Th>Name</Th>
                  <Th>Position</Th>
                  <Th>Status</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td>김영덕</Td>
                  <Td>Frontend</Td>
                  <Td>
                    <Chips variant="fill" color="primary">
                      <span className="text-black">Active</span>
                    </Chips>
                  </Td>
                </Tr>
                <Tr>
                  <Td>홍길동</Td>
                  <Td>Backend</Td>
                  <Td>
                    <Chips variant="outlined" color="primary">
                      Inactive
                    </Chips>
                  </Td>
                </Tr>
              </TBody>
            </Table>
          </Card>
        </div>

        {/* 4행: Calendar, Tabs — Tabs 는 두 variant 를 나란히 보려고 2칸을 쓴다 */}
        <div className="grid grid-cols-3 gap-8">
          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Calendar</h2>
            <div className="flex flex-col gap-6">
              <div>
                <div className="text-yds-c1m mb-2 text-gray-300">YearPicker</div>
                <YearPicker size="full" value={year} onValueChange={setYear} />
              </div>
              <div>
                <div className="text-yds-c1m mb-2 text-gray-300">MonthPicker</div>
                <MonthPicker size="full" value={month} onValueChange={setMonth} />
              </div>
              <div>
                <div className="text-yds-c1m mb-2 text-gray-300">DatePicker</div>
                <DatePicker size="full" value={date} onValueChange={setDate} />
              </div>
              <div>
                <div className="text-yds-c1m mb-2 text-gray-300">DateTimePicker</div>
                <DateTimePicker size="full" value={dateTime} onValueChange={setDateTime} />
              </div>
            </div>
          </Card>

          <Card variant="outlined" className="col-span-2 min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Tabs</h2>
            <div className="grid grid-cols-2 gap-8">
              {tabVariants.map(({ variant, label: variantLabel }) => (
                <div key={variant} className="flex min-w-0 flex-col gap-6">
                  {tabSizes.map(({ size, label }) => (
                    <div key={size}>
                      <div className="text-yds-c1m mb-2 text-gray-300">
                        {variantLabel} · {label}
                      </div>
                      <Tabs variant={variant} size={size} defaultValue="all" options={tabOptions} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* 5행: Card, PagedCard — 같은 variant 체계라 나란히 본다 */}
        <div className="grid grid-cols-3 gap-8">
          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Card</h2>
            <div className="flex flex-col gap-6">
              <Card variant="outlined">
                <Stack gap="sm">
                  <span className="text-yds-b1 text-white">Outlined</span>
                  <span className="text-yds-c1m text-gray-300">테두리로 영역을 구분합니다.</span>
                </Stack>
              </Card>
              <Card variant="filled">
                <Stack gap="sm">
                  <span className="text-yds-b1 text-white">Filled</span>
                  <span className="text-yds-c1m text-gray-300">배경색으로 영역을 구분합니다.</span>
                </Stack>
              </Card>
            </div>
          </Card>

          <Card variant="outlined" className="col-span-2 min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">PagedCard</h2>
            {/* 고정 폭이면 칸 폭을 넘겨 세로로 떨어진다. 둘이 칸을 나눠 갖게 flex-1 로 둔다 */}
            <div className="flex gap-6">
              <PagedCard defaultPage={0} className="h-52 min-w-0 flex-1">
                <PagedCard.Header>Outlined</PagedCard.Header>
                <PagedCard.Page>
                  <div className={pageBox}>outlined 1page</div>
                </PagedCard.Page>
                <PagedCard.Page>
                  <div className={pageBox}>outlined 2page</div>
                </PagedCard.Page>
                <PagedCard.Page>
                  <div className={pageBox}>outlined 3page</div>
                </PagedCard.Page>
              </PagedCard>

              <PagedCard variant="filled" defaultPage={0} className="h-52 min-w-0 flex-1">
                <PagedCard.Header>Filled</PagedCard.Header>
                <PagedCard.Page>
                  <div className={pageBox}>filled 1page</div>
                </PagedCard.Page>
                <PagedCard.Page>
                  <div className={pageBox}>filled 2page</div>
                </PagedCard.Page>
                <PagedCard.Page>
                  <div className={pageBox}>filled 3page</div>
                </PagedCard.Page>
              </PagedCard>
            </div>
          </Card>
        </div>

        {/* 6행: Accordion, RadioGroup, Spinner · Skeleton · Divider */}
        <div className="grid grid-cols-3 gap-8">
          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Accordion</h2>
            <div className="flex flex-col gap-6">
              <div>
                <div className="text-yds-c1m mb-2 text-gray-300">Outlined</div>
                <Accordion variant="outlined" defaultValue={['delivery']} items={accordionItems} />
              </div>
              <div>
                <div className="text-yds-c1m mb-2 text-gray-300">Filled</div>
                <Accordion variant="filled" defaultValue={['delivery']} items={accordionItems} />
              </div>
            </div>
          </Card>

          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">RadioGroup</h2>
            <div className="flex flex-col gap-5">
              <RadioGroup
                defaultValue="a"
                options={[
                  { label: '옵션 A (기본 사각형)', value: 'a', description: 'CheckBox와 동일한 톤' },
                  { label: '옵션 B', value: 'b' },
                  { label: '비활성 옵션', value: 'c', disabled: true },
                ]}
              />
              <Divider variant="subtle" />
              <RadioGroup
                orientation="horizontal"
                shape="circle"
                defaultValue="x"
                options={[
                  { label: '원형 A', value: 'x' },
                  { label: '원형 B', value: 'y' },
                ]}
              />
            </div>
          </Card>

          <Card variant="outlined" className="min-w-0">
            <h2 className="text-yds-h2 text-primary-300 mb-4">Feedback &amp; Divider</h2>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Spinner size="lg" />
              </div>
              <Divider label="Skeleton" />
              <div className="flex items-center gap-3">
                <Skeleton variant="circle" width={40} height={40} />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton variant="text" textSize="b2" width="70%" />
                  <Skeleton variant="text" textSize="c1r" width="45%" />
                </div>
              </div>
              <Skeleton variant="rect" height={48} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export const Showcase: StoryObj = {
  render: () => <OverviewPage />,
}
