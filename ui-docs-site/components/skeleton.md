# Skeleton

콘텐츠 로딩 중 레이아웃 형태를 미리 보여주는 플레이스홀더입니다.
`variant="text"`에 `textSize`를 지정하면 `yd-ui` 타이포그래피 토큰의 `line-height`와 1:1로 높이가 일치해 로딩 완료 시 레이아웃 점프(CLS)를 방지할 수 있습니다.

## 기본 사용법

```tsx
import { Skeleton } from '@youngduck/yd-ui'

function ProfileSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton variant="circle" width={48} height={48} />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton variant="text" textSize="b1" width={120} />
        <Skeleton variant="text" textSize="c1r" width={180} />
      </div>
    </div>
  )
}
```

<!-- @generated:skeleton — specs/skeleton.yaml 에서 생성. 이 영역은 직접 고치지 말 것 -->
## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'text' \| 'rect' \| 'circle'` | `'rect'` | 스켈레톤 모양 |
| `textSize` | `'h1' \| 'h2' \| 's1' \| 's2' \| 'b1' \| 'b2' \| 'c1m' \| 'c1r' \| 'c2r'` | - | variant="text" 일 때 yd-ui 타이포그래피 line-height와 1:1 매칭 |
| `animated` | `boolean` | `false` | 맥동(pulse) 애니메이션 활성화 |
| `width` | `number \| string` | - | 너비 (숫자면 px) |
| `height` | `number \| string` | - | 높이 (숫자면 px) |
| `className` | `string` | `''` | 추가 CSS 클래스 |
<!-- @end:skeleton -->
