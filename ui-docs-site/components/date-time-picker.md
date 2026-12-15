# DateTimePicker

DateTimePicker 컴포넌트는 연·월·일에 시·분까지 고르는 달력 피커입니다. 왼쪽 날짜 그리드는 [DatePicker](./date-picker)와 같고, 오른쪽에 시·분 목록이 붙습니다. 예약 시각·알림 시각처럼 날짜와 시간을 함께 입력받을 때 사용합니다.

## 기본 사용법

```tsx
import { DateTimePicker } from '@youngduck/yd-ui'
import { useState } from 'react'

function App() {
  const [at, setAt] = useState('') // 'YYYY-MM-DDTHH:mm' 형식, 미선택 시 빈 문자열

  return <DateTimePicker value={at} onValueChange={setAt} />
}
```

## 주요 특징

- **값 형식**: `'2026-12-15T14:30'` 처럼 `YYYY-MM-DDTHH:mm` 문자열입니다. `input type="datetime-local"` 과 같은 형식이라 서버로 보낼 때 `new Date(value)` 로 바로 바꿀 수 있습니다. (시간대 정보는 없습니다)
- **확인으로 반영**: 날짜를 눌러도 바로 닫히지 않습니다. 시·분까지 고르고 **확인**을 눌러야 `onValueChange` 가 호출됩니다. 바깥 클릭·Escape 로 닫으면 고르던 값은 버려집니다.
- **분 간격**: `minuteStep` 으로 분 목록 간격을 정합니다. (기본 5분) 기존 값의 분이 간격에 맞지 않아도(예: 5분 간격에 07분) 목록에 함께 표시됩니다.
- **사이즈**: md / lg / full. 값이 길어 sm(200px)은 제공하지 않습니다.

## 분 간격 바꾸기

```tsx
<DateTimePicker value={at} onValueChange={setAt} minuteStep={30} />
```

## 키보드 접근성

날짜 그리드·시 목록·분 목록에 각각 로빙 탭인덱스가 적용되어 `Tab` 한 번에 한 영역씩 이동합니다.

| 키 | 동작 |
|----|------|
| `Tab` / `Shift+Tab` | 이전/다음 달 버튼 → 날짜 그리드 → 시 목록 → 분 목록 → 확인 사이를 순환 |
| `←` `→` `↑` `↓` | 날짜 그리드: 하루 / 한 주 이동 |
| `↑` / `↓` | 시·분 목록: 한 칸 이동 |
| `Home` / `End` | 날짜 그리드: 주의 처음 / 끝 · 시·분 목록: 처음 / 끝 |
| `Enter` / `Space` | 포커스한 날짜·시·분 선택, 확인 버튼에서는 반영 후 닫기 |
| `Escape` | 반영하지 않고 닫기 + 트리거로 포커스 복귀 |

<!-- @generated:date-time-picker — specs/date-time-picker.yaml 에서 생성. 이 영역은 직접 고치지 말 것 -->
## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'md' \| 'lg' \| 'full'` | `'md'` | 트리거 너비<br>md: 300px<br>lg: 400px<br>full: 부모 너비 100% |
| `value` | `string` | **필수** | 현재 선택된 값, `YYYY-MM-DDTHH:mm` 형식 (미선택 시 빈 문자열) |
| `onValueChange` | `(value: string) => void` | **필수** | 확인을 눌렀을 때 호출 |
| `minuteStep` | `number` | `5` | 분 목록 간격 (1·5·10·15·30 등 60의 약수) |
| `minYear` | `number` | `1900` | 선택 가능한 최소 연도 |
| `maxYear` | `number` | `2100` | 선택 가능한 최대 연도 |
| `placeholder` | `string` | `'날짜·시간 선택'` | 미선택 시 트리거에 표시할 문구 |
| `disabled` | `boolean` | `false` | 피커 전체 비활성화 여부 |
<!-- @end:date-time-picker -->

DateTimePicker는 표준 HTML div 요소의 속성(`onChange` 제외)을 함께 지원합니다. 색·간격은 [DatePicker](./date-picker#디자인-토큰)의 Calendar 토큰을 함께 씁니다.
