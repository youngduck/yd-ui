# Divider

콘텐츠 영역을 시각적으로 나누는 가로·세로 구분선입니다.
카드·테이블 구분에는 기본 `variant="default"`를, 설정 목록처럼 은은한 구분이 필요할 때는 `variant="subtle"`을 사용합니다.

## 기본 사용법

```tsx
import { Divider } from '@youngduck/yd-ui'

function App() {
  return (
    <>
      <Divider />
      <Divider variant="subtle" />
      <Divider label="또는" />
    </>
  )
}
```

## 세로 구분선

```tsx
<div className="flex items-center gap-3">
  <span>홈</span>
  <Divider orientation="vertical" />
  <span>설정</span>
</div>
```

<!-- @generated:divider — specs/divider.yaml 에서 생성. 이 영역은 직접 고치지 말 것 -->
## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 구분선 방향 |
| `variant` | `'default' \| 'subtle'` | `'default'` | 구분선 대비 (default는 카드·테이블용, subtle은 모바일 설정 목록용) |
| `label` | `React.ReactNode` | - | 가로 구분선 가운데 표시할 라벨 |
| `className` | `string` | `''` | 추가 CSS 클래스 |
<!-- @end:divider -->
