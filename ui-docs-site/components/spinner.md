# Spinner

비동기 작업이나 페이지 로딩이 진행 중임을 알리는 회전 로딩 인디케이터입니다.

## 기본 사용법

```tsx
import { Spinner } from '@youngduck/yd-ui'

function App() {
  return <Spinner size="md" color="primary" />
}
```

## Sizes

```tsx
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
<Spinner size="xl" />
```

<!-- @generated:spinner — specs/spinner.yaml 에서 생성. 이 영역은 직접 고치지 말 것 -->
## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 스피너 크기 |
| `color` | `'primary' \| 'white' \| 'current'` | `'primary'` | 스피너 색상 |
| `label` | `string` | `'로딩 중'` | 스크린 리더용 상태 라벨 |
| `className` | `string` | `''` | 추가 CSS 클래스 |
<!-- @end:spinner -->
