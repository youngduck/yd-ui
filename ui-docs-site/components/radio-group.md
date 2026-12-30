# RadioGroup

여러 항목 중 하나만 선택하는 라디오 그룹입니다. 기존 [CheckBox](./checkbox)와 동일한 사각형 디자인 언어(`shape="square"`)를 기본으로 사용하며, 원형(`shape="circle"`)도 선택할 수 있습니다.

## 기본 사용법

```tsx
import { RadioGroup } from '@youngduck/yd-ui'

function App() {
  return (
    <RadioGroup
      defaultValue="standard"
      options={[
        { label: '일반 배송', value: 'standard', description: '영업일 기준 2~3일 소요' },
        { label: '새벽 배송', value: 'dawn', description: '내일 오전 7시 전 도착' },
      ]}
    />
  )
}
```

## Controlled 모드

```tsx
import { useState } from 'react'
import { RadioGroup } from '@youngduck/yd-ui'

function App() {
  const [value, setValue] = useState('week')
  return (
    <RadioGroup
      orientation="horizontal"
      value={value}
      onValueChange={setValue}
      options={[
        { label: '일간', value: 'day' },
        { label: '주간', value: 'week' },
        { label: '월간', value: 'month' },
      ]}
    />
  )
}
```

<!-- @generated:radio-group — specs/radio-group.yaml 에서 생성. 이 영역은 직접 고치지 말 것 -->
## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | 라디오 항목 배치 방향 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 라디오 버튼 크기 |
| `shape` | `'square' \| 'circle'` | `'square'` | 인디케이터 모양 (CheckBox와 통일된 square 기본) |
| `options` | `RadioOption[]` | **필수** | 선택 가능한 라디오 항목 배열 |
| `value` | `string` | - | 선택된 값 (제어 모드) |
| `defaultValue` | `string` | - | 초기 선택 값 (비제어 모드) |
| `onValueChange` | `(value: string) => void` | - | 선택 변경 시 호출 |
| `name` | `string` | - | 폼 필드 이름 |
| `disabled` | `boolean` | `false` | 전체 비활성화 |
| `className` | `string` | `''` | 추가 CSS 클래스 |
<!-- @end:radio-group -->
