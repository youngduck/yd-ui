# Switch

설정을 바로 켜고 끄는 토글 스위치입니다. 누르는 즉시 적용되는 on/off(알림 받기, 다크 모드 등)에 씁니다.
제출 버튼을 눌러야 반영되는 선택이라면 [CheckBox](./checkbox)를 쓰세요.

## 기본 사용법

```tsx
import { Switch } from '@youngduck/yd-ui'

function App() {
  return <Switch label="알림 받기" defaultChecked />
}
```

## Controlled 모드

`checked`를 주면 제어 모드로 동작합니다. 주지 않으면 내부 상태로 동작하고 `onCheckedChange`는 알림 용도로만 쓰입니다.

```tsx
import { useState } from 'react'
import { Switch } from '@youngduck/yd-ui'

function App() {
  const [enabled, setEnabled] = useState(false)

  return <Switch label="다크 모드" checked={enabled} onCheckedChange={setEnabled} />
}
```

## Sizes

```tsx
<Switch size="sm" label="Small" />
<Switch size="md" label="Medium" />
<Switch size="lg" label="Large" />
```

## Disabled

```tsx
<Switch label="변경 불가" disabled defaultChecked />
```

## Field 와 함께

라벨을 `Field`가 대신 달아 줍니다. 설명·에러 메시지도 `aria-describedby`로 자동 연결됩니다.

```tsx
<Field label="자동 로그인" description="이 기기에서 30일간 로그인을 유지합니다">
  <Switch />
</Field>
```

<!-- @generated:switch — specs/switch.yaml 에서 생성. 이 영역은 직접 고치지 말 것 -->
## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 스위치 크기 |
| `checked` | `boolean` | - | 켜짐 상태. 주면 제어 모드 |
| `defaultChecked` | `boolean` | `false` | 처음 켜짐 상태 (비제어 모드) |
| `onCheckedChange` | `(checked: boolean) => void` | - | 상태 변경 시 호출 (두 모드 모두) |
| `label` | `React.ReactNode` | - | 스위치 오른쪽에 표시할 라벨 |
| `disabled` | `boolean` | `false` | 비활성화 |
| `id` | `string` | - | 스위치 ID (자동 생성) |
| `name` | `string` | - | 폼 필드 이름 |
| `className` | `string` | `''` | 추가 CSS 클래스 |
<!-- @end:switch -->

Switch는 표준 HTML input 요소의 대부분의 속성을 지원합니다 (type, size, checked, defaultChecked, onChange, role 제외).

## 접근성

- `role="switch"` 를 단 checkbox 라 스크린 리더가 "스위치, 켜짐/꺼짐"으로 읽습니다
- Space(네이티브)와 Enter 로 토글
- 상태는 색뿐 아니라 손잡이 위치로도 구분됩니다
- 키보드 포커스 시 트랙에 포커스 링 표시, `prefers-reduced-motion` 에서는 애니메이션 끔
