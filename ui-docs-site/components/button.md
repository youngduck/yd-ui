# Button

버튼 컴포넌트는 사용자 상호작용을 위한 클릭 가능한 요소입니다.

## 기본 사용법

```tsx
import { Button } from '@youngduck/yd-ui'

function App() {
  return <Button>클릭하세요</Button>
}
```

## Variants

### Fill (기본)

```tsx
<Button variant="fill" color="primary">
  Fill Button
</Button>
```

### Outlined

```tsx
<Button variant="outlined" color="primary">
  Outlined Button
</Button>
```

## Sizes

버튼 크기를 조절할 수 있습니다.

```tsx
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="full">Full Width</Button>
```

## Disabled 상태

```tsx
<Button disabled>Disabled Button</Button>
```

<!-- @generated:button — specs/button.yaml 에서 생성. 이 영역은 직접 고치지 말 것 -->
## 사용 규칙

- 한 화면의 주요 행동은 fill 1개
- 보조 행동은 outlined
- 한 줄에 버튼이 2개 이상이면 같은 size 를 쓴다
- 모바일 하단 고정 버튼은 size full

## 접근성

- aria-label 을 주지 않으면 children 문자열을 쓴다. 아이콘만 있는 버튼은 aria-label 을 꼭 준다
- disabled 이면 tabIndex -1 로 키보드 이동에서 빠지고 opacity .5 · cursor not-allowed
- 네이티브 `<button>` 을 유지해 Enter/Space 가 그대로 동작한다

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | sm: 80px. 표·툴바 안의 보조 동작<br>md: 120px. 기본 크기<br>lg: 160px. 폼 하단의 주 동작<br>full: 부모 너비를 채운다. 모바일 하단 고정 버튼·모달 버튼 줄 |
| `variant` | `'fill' \| 'outlined'` | `'fill'` | fill: 가장 강조할 동작. 한 영역에 하나만 둔다<br>outlined: 보조 동작. fill 옆의 취소·이전 |
| `color` | `'primary'` | `'primary'` | primary: 브랜드 노랑 |
| `disabled` | `boolean` | `false` | 실행할 수 없는 상태. 탭 순서에서도 빠진다 |
| `isActive` | `boolean` | `false` | 활성 상태 |
| `className` | `string` | `''` | 추가 CSS 클래스 |
| `children` | `React.ReactNode` | - | 버튼 내용 |
<!-- @end:button -->

Button은 표준 HTML button 요소의 모든 속성을 지원합니다.

## 타입

```tsx
import type { ButtonSize, ButtonVariant, ButtonColor } from '@youngduck/yd-ui'

const size: ButtonSize = 'md'
const variant: ButtonVariant = 'fill'
const color: ButtonColor = 'primary'
```

