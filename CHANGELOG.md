## [0.28.1] - 2026-12-30

**Branch**: `ui-v0.28.1-기본컴포넌트4종추가`
### 추가
- feat: CheckBox와 동일한 사각형 디자인 언어의 RadioGroup 컴포넌트 추가 (`shape`, `orientation`, `size`, 제어/비제어 지원)
- feat: 타이포그래피 토큰(`textSize`) line-height와 1:1 매칭되는 Skeleton 컴포넌트 추가
- feat: 골드 20% 트랙·4단계 크기(`sm`~`xl`) 지원 Spinner 컴포넌트 추가
- feat: 가로·세로·라벨·`subtle` 대비 지원 Divider 컴포넌트 추가
- docs: AGENTS.md 및 `.agents/skills/yd-ui-release/SKILL.md` 배포·개발 가이드 추가

### 변경
- docs: 4종 컴포넌트 VitePress 문서, llms.txt, Storybook Overview 및 유닛 테스트 추가
- chore: v0.28.1 버전 범프

---
## [0.27.3] - 2026-12-15

**Branch**: `ui-v0.27.3-스위치추가`
### 추가
- feat: 문서 사이트에 AI 도구용 llms.txt 추가
- feat: 날짜+시·분을 고르는 DateTimePicker 추가
- feat: 토글 Switch 컴포넌트 추가, 새 컴포넌트 문서·llms.txt 등록

### 수정
- fix: 달력 피커 셀·트리거 className 공백 누락 수정

### 변경
- docs: Storybook Overview 에 Switch·DateTimePicker 추가
- chore: v0.27.3 버전 범프

---
## [0.27.2] - 2026-12-14

**Branch**: `ui-v0.27.2-토큰YAML전환`
### 추가
- feat: cva 없는 5개 컴포넌트의 토큰·Props 표도 specs YAML 에서 생성

### 변경
- chore: v0.27.2 버전 범프

---
## [0.27.1] - 2026-12-14

**Branch**: `ui-v0.27.1-YAML단일소스전환`

> **설계 원칙** — 모양을 고를 수 있는 컴포넌트(14개)는 cva 로 변형을 정의하고, 변형·토큰·문서는 YAML 단일 소스(`specs/*.yaml`)에서 생성합니다. 상태에 따른 스타일은 컴포넌트 안에서 처리합니다.
> 변형을 바꿀 때는 `specs/<컴포넌트>.yaml` 을 고치고 `pnpm specs` 를 실행합니다. 생성 파일을 직접 고치면 `pnpm build` 가 실패합니다.

### 추가
- feat: 컴포넌트 변형·토큰·Props 표를 specs/*.yaml 단일 소스에서 생성

### 변경
- chore: v0.27.1 버전 범프

---
## [0.26.1] - 2026-12-07

**Branch**: `ui-v0.26.1-모달슬롯컴포넌트추가`
### 추가
- feat: ModalHeader / ModalFooter 컨텍스트 포털 슬롯 컴포넌트 추가

### 변경
- docs: Modal 슬롯 컴포넌트 스토리북 예시 및 VitePress 가이드 추가
- chore: Prettier endOfLine auto 설정 및 v0.26.1 버전 범프

---
## [0.25.3] - 2026-11-17

**Branch**: `ui-v0.25.3-README설치가이드보강`
### 변경
- docs: README에 theme.css 포함 CSS 설정과 가이드 링크 추가
- chore: v0.25.3 버전 범프

---
## [0.25.2] - 2026-11-17

**Branch**: `ui-v0.25.2-라이브러리CSS스토리유틸제외`
### 수정
- fix: 라이브러리 CSS에서 스토리·테스트 전용 Tailwind 유틸 제외
- fix: globals.css의 @source를 모든 @import 뒤로 이동 (스토리북 스타일 유실 수정)
- fix: Tailwind 유틸을 배포 CSS에서 빼고 theme.css로 분리

### 변경
- docs: globals.css에 Tailwind 전체 파일 스캔으로 스토리 유틸이 배포 CSS에 섞이는 경위 주석 보강
- chore: v0.25.2 버전 범프
- docs: v0.25.2 CHANGELOG 갱신
- docs: 설치 가이드에 theme.css 설정과 Next.js 가이드 추가
- docs: 테스트·컴포넌트 CSS 주석 문구 다듬기

---
## [0.25.1] - 2026-11-10

**Branch**: `ui-v0.25.1-Tabs언더라인variant추가`
### 추가
- feat: Tabs underline variant 추가 (하단 구분선 위 노란 표시선, size는 글자 크기만 변경)

### 변경
- docs: Tabs underline variant 문서화 (Storybook Underline 스토리·variant 컨트롤, VitePress Variants 섹션·토큰)
- chore: v0.25.1 버전 범프
- docs: v0.25.1 CHANGELOG 갱신
- docs: Tabs 스토리 전반에 underline variant 반영 (Variants 비교 스토리, AllSizes·WithDisabledTab·Examples variant별 병렬 표시, Overview 카드 추가)
- docs: v0.25.1 CHANGELOG 갱신
- docs: Overview Tabs 카드에 default·underline 모두 Large~Small 표시
- style: Tabs·Accordion 활성 색상을 primary-400에서 연노랑 primary-200으로 변경 (hover는 primary-50)
- docs: v0.25.1 CHANGELOG 갱신
- refactor: Tabs 기본 variant 이름을 default에서 segmented로 변경 (Segmented Control 관례 명칭, 미배포 prop이라 호환 영향 없음)
- docs: Overview 레이아웃 정리 (Tabs 2칸 차지·segmented/underline 가로 배치, Accordion 맨 아래 행으로 이동)

---
## [0.24.1] - 2026-10-23

**Branch**: `ui-v0.24.1-Accordion컴포넌트추가`
### 추가
- feat: Accordion 컴포넌트 추가 (outlined/filled variant, single/multiple, 비제어 기본, lazy, WAI-ARIA 키보드 탐색)

### 변경
- test: vitest·Testing Library 테스트 환경 추가
- refactor: Tabs 비제어 모드 지원 (defaultValue 추가, value/onValueChange 선택화) 및 테스트 추가
- refactor: NumberInput className 조합을 clsx로 정리
- docs: Accordion 문서화 (VitePress 페이지·사이드바, Overview 스토리 반영)
- chore: v0.24.1 버전 범프
- docs: v0.24.1 CHANGELOG 갱신

---
## [0.23.3] - 2026-09-11

**Branch**: `ui-v0.23.3-팝오버위치FloatingUI전환`
### 추가
- feat: 트리거 기준 팝오버 위치 계산 공통 훅 useAnchoredFloating 추가 (Floating UI 기반 flip/shift/폭맞춤)

### 변경
- refactor: 달력 피커 패널 위치를 useAnchoredFloating으로 전환 (고정 top 토큰 제거, 뷰포트 경계 자동 보정)
- refactor: SelectBox 드롭다운 위치를 useAnchoredFloating으로 전환 (트리거 폭 매칭, 절대좌표 하드코딩 제거)
- docs: useLayoutEffect·isomorphic layout effect 학습 노트 추가
- chore: v0.23.3 버전 범프

---
## [0.23.2] - 2026-08-26

**Branch**: `ui-v0.23.2-릴리스검증및훅정비`
### 변경
- build: husky pre-push의 deprecated 라인 제거 및 릴리스(버전 범프) 시 CHANGELOG 섹션 존재 검증 추가
- build: husky pre-commit 훅 추가 (lint-staged, type-check)
- chore: lint-staged 도입 및 type-check(tsc --noEmit) 스크립트 추가
- docs: 누락된 0.23.1 CHANGELOG 섹션 백필
- chore: v0.23.2 버전 범프

---
## [0.23.1] - 2026-08-26

**Branch**: `ui-v0.23.1-Table컬럼정렬추가`
### 추가
- feat: Table 컬럼 정렬 기능 추가 (Th에 sortable prop만 선언, 헤더 클릭 3단계 토글 asc→desc→해제, 값 타입 런타임 자동 판별)

### 변경
- style: 정렬 헤더 및 화살표 아이콘 스타일 추가 (lucide MoveUp/MoveDown 좌우 배치)
- docs: 정렬 기능 문서화 (Storybook Sortable 스토리, VitePress 정렬 섹션·Th Props)

---
## [0.22.1] - 2026-08-21

**Branch**: `ui-v0.22.1-PagedCard컴포넌트개발`
### 수정

### 변경
- feat: PagedCard 컴포넌트 추가 (dot 페이저 + 좌우 슬라이드 compound, outlined/filled variant)
- refactor: Card·PagedCard를 components/Cards 그룹 폴더로 재편 (메인 barrel 제외, 서브패스 노출)
- chore: Cards 서브패스(@youngduck/yd-ui/Cards) 배포 엔트리 추가

---
## [0.21.1] - 2026-07-21

**Branch**: `ui-v0.21.1-Tabs디자인개편`
### 변경
- refactor: Tabs컨트롤높이통일및배경·보더토큰정비
- chore: v0.21.1버전범프

---
## [0.21.2] - 2026-07-21

**Branch**: `ui-v0.21.2-모달제목타이포적용`
### 수정
- fix: 모달제목타이포토큰누락보완

### 변경
- chore: v0.21.2버전범프

---
## [0.21.1] - 2026-07-21

**Branch**: `ui-v0.21.1-Tabs디자인개편`
### 변경
- refactor: Tabs컨트롤높이통일및배경·보더토큰정비
- chore: v0.21.1버전범프

---
## [0.20.1] - 2026-07-21

**Branch**: `ui-v0.20.1-모달고정헤더푸터및배경스크롤잠금`
### 추가
- feat: 모달고정헤더푸터추가및본문스크롤분리
- feat: 오버레이배경스크롤잠금추가

### 변경
- chore: v0.20.1버전범프

---
## [0.19.2] - 2026-07-14

**Branch**: `ui-v0.19.2-Field접근성개선`
### 수정
- fix: Field라벨htmlFor분리및aria속성자동주입으로접근성보강

### 변경
- chore: v0.19.2버전범프

---
## [0.19.1] - 2026-07-14

**Branch**: `ui-v0.19.1-레이아웃및토큰체계정비`
### 추가
- feat: 기능색상램프토큰추가
- feat: spacing토큰및레이아웃컴포넌트추가
- feat: Card컴포넌트variant추가

### 변경
- refactor: Tabs디자인개편및구분선토큰계층정비
- refactor: Overview쇼케이스및파운데이션타이포토큰정비
- chore: v0.19.1버전범프

---
## [0.18.1] - 2026-07-13

**Branch**: `ui-v0.18.1-달력및숫자입력컴포넌트추가`
### 추가
- feat: Tabs컴포넌트추가
- feat: 달력피커컴포넌트3종추가
- feat: NumberInput컴포넌트추가

### 수정
- fix: 형식외커밋만있을때체인지로그빈섹션덮어쓰기방지
- fix: Tabs SSR경고방지및ResizeObserver미지원환경가드추가
- fix: 달력피커범위밖비활성셀키보드포커스유실방지
- fix: NumberInput빈값방향키증감동작자연스럽게개선
- fix: Input비활성화시검색아이콘투명도동기화
- fix: NumberInput콤마뒤Backspace미동작수정

### 변경
- refactor: Input컴포넌트토큰화및Inputs폴더재편
- chore: 체인지로그릴리스시점생성전환및v0.18.1버전범프
- docs: v0.18.1 CHANGELOG 갱신
- docs: v0.18.1 CHANGELOG 갱신
- refactor: Input클래스네임을래퍼에적용해타컴포넌트와일관성확보
- chore: 체인지로그빈섹션생략으로가독성개선

---
## [0.17.1] - 2026-04-29

**Branch**: `ui-v0.17.1-컴포넌트키보드접근성추가`
### 추가

### 수정

### 변경
- refactor: 토스트컴포넌트스크린리더알림제공
- refactor: 체크박스키보드접근성개선및엔터시체크기능추가
- refactor: 가로스크롤키보드이동지원및as를통한시맨틱태그커스텀가능하도록제공
- refactor: overlay컨텐츠들들Tab키가overlay내부에서순환되도록개선
- refactor: 드롭다운방향키이동지원및접근성개선
- docs: 작업내용문서화사이트에내용갱신

### 제거
- revert: 불필요한변경로그제거

---
## [0.16.1] - 2026-04-03

**Branch**: `ui-v0.16.1-드래그스크롤컴포넌트기능추가`
> react-indiana-drag-scrol 오픈소스를 참고하여 나만의 드래그스크롤컴포넌트제작
### 추가
- feat: DragScroll컴포넌트 export 경로세팅
- feat: HorizonDragScroll컴포넌트기능구현

### 수정

### 변경
- refactor: HorizonDragScroll로 컴포넌트이름변경
- docs: HorizonDragScroll문서추가

### 제거

---
## [0.15.1] - 2026-03-30

**Branch**: `ui-v0.15.1-라이브러리외관수정`

### 추가
- feat: 스토리북에 yds로고추가
- feat: viterpess에 yds로고추가
- feat: storybook overview화면 추가

### 수정

### 변경
- build: storybook branding커스텀제공 라이브러리 설치
- refactor: primitive토큰값 rgb로 획일화

### 제거

---

## [0.14.1] - 2026-03-20

**Branch**: `ui-v0.14.1-overlay오류수정및기능추가`

### 추가
- feat: Toast 컴포넌트 추가 및 useOverlay toast 함수 구현
- feat: ConfirmDialog컴포넌트추가

### 수정
- fix: Modal 접근성 속성(role, aria-modal) 누락 수정

### 변경
- style: Toast 디자인토큰 및 컴포넌트 스타일 추가
- test: Modal, Toast 스토리북 추가
- refactor: z-index 유틸리티 클래스를 컴포넌트 CSS 토큰 변수로 이관
- style: toast 스타일 조정
- test: modal, toast storybook 추가 및 수정
- docs: overlay컴포넌트들 사용방법문서화
- docs: vitepress 오버레이컴포넌트들경로추가
- refactor: 모달,컨펌 컴포넌트 키보드 접근성 추가 ESC, TAB포커스

### 제거

---

## [0.13.2] - 2026-03-17

**Branch**: `ui-v0.13.2-문서재정비`

### 추가

### 수정
- fix: 코드리뷰반영-forth오타 fourth로 수정

### 변경
- docs: 문서화사이트 디자인토큰섹션추가
- refactor: 코드리뷰반영-overview로이동통일

### 제거

---

---

## [0.13.1] - 2026-03-17

**Branch**: `ui-v0.13.1-컴포넌트재정비`

### 추가
- feat: Table컴포넌트col,colgroup태그추가

### 수정
- fix: export소스코드에 type export 누락 추가
- fix: Tr태그 미사용 props제거
- fix: overlay 영문명오타 수정

### 변경
- docs: README 컴포넌트현황 최신화
- test: Table컴포넌트col,colgroup문서정리

### 제거

---

## [0.12.2] - 2026-02-02

**Branch**: `ui-v0.12.2-Chips컴포넌트추가`

### 추가
- feat: Chips컴포넌트 추가


### 변경
- chore: Chips컴포넌트문서화및스토리북등록

### 수정

### 제거

---

## [0.12.1] - 2026-01-30

**Branch**: `ui-v0.12.1-Card컴포넌트추가`

### 추가
- feat: 커밋시 changelog 자동 등록기능 추가
- feat: Card컴포넌트개발


### 변경
- chore: Card컴포넌트문서화및스토리북정리

### 수정

### 제거

---

## [0.11.1] - 2026-01-08

**Branch**: `ui-v0.11.1-Overlay컴포넌트들추가`

### 추가
- feat: overlay용 훅과프로바이더 context API패턴으로 추가
- chore: overlay명칭으로 import, export 경로세팅
- style: modal컴포넌트 디자인토큰추가
- feat: modal컴포넌트 추가

### 변경

### 수정

### 제거

---

## [0.10.2] - 2026-01-02

**Branch**: `ui-v0.10.2-가이드문서Vercel배포`

### 추가
- chore: vercel.json을 만들어 배포옵션 설정

### 변경
- docs: vitepress 메인화면 워딩수정

### 수정

### 제거

---

## [0.10.1] - 2025-12-31

**Branch**: `ui-v0.10.1-가이드문서추가`

### 추가
- chore: vitepress 설치 및 gitignore추가
- docs: 컴포넌트들 문서화 작업
- docs: v0.10.1작업내용문서

### 변경

### 수정

### 제거

---

## [0.9.1] - 2025-12-19

**Branch**: `ui-v0.9.1-토큰재개편잔여컴포넌트일괄적용`

### 추가

- docs: v0.9.1작업내용문서

### 변경
- refactor: button, checkbox, input컴포넌트 모두 시맨틱토큰 사용하게끔 변경

### 수정
- fix: 버튼 컴포넌트 disabled일때 css indicator loading -> not-alowed로 수정
- fix: Table import경로 yd-ui, yd-ui/Table 두곳에서 둘다 되는 상황 yd-ui/Table에서만 되도록 수정
### 제거

---

**Branch**: `ui-v0.8.1-테이블컴포넌트추가`

### 추가
- feat: 테이블 컴포넌트 개발
    - 스크롤 옵셔널
- feat: Storybook 공통 유틸리티 함수(예시코드 복사기능) 추가 (`src/storybook/utils.ts`)
- docs: v0.8.1작업내용문서

### 변경

### 수정

### 제거

---

## [0.7.1] - 2025-12-10

**Branch**: `ui-v0.7.1-릴리스자동화스크립트추가`

### 추가

- feat: 릴리스 자동화 스크립트 추가 (`scripts/auto-release.js`)
  - 빌드 → 태그 생성 → 태그 푸시 → npm publish 자동화
- docs: v0.7.1작업내용문서
### 변경


### 수정

### 제거

---

## [0.6.1] - 2025-12-10

**Branch**: `ui-v0.6.1-토큰구조재설계`

### 추가

- feat: Checkbox컴포넌트 초안설계
- feat: Checkbox컴포넌트 제작
- docs: v0.6.1작업내용문서

### 변경

- refactor: 토큰재정의

### 수정
## [0.5.2] - 2025-11-19

**Branch**: `ui-v0.5.2-전버전dist미반영이슈`

### 추가

### 변경

### 수정
- 0.5.1버전의 dist폴더의 빌드된 css파일에 yds-button-typography가 그대로 남아있고 yds-button은 없는 현상발견.
- 0.5.2버전으로 올려서 dist폴더가 함께 잘 수정되는지(README수정까지 테스트용으로) 배포를 통한 테스트 진행


### 제거

---
## [0.5.1] - 2025-11-18

**Branch**: `ui-v0.5.1-토큰구조재설계`

### 추가

### 변경
- refactor: 디자인토큰 primitive, semantic, components 재건축
- refactor: button components 토큰명 수정

### 수정

### 제거

---

## [0.4.5] - 2025-11-04

### 추가
- Storybook 크로마틱 자동 배포 세팅
- `env`에 크로마틱 토큰값 추가 
### 수정

## [0.4.4] - 2025-11-04

### 추가
- Storybook Foundation 섹션 추가
  - Colors 페이지: Yellow(primary-50~400), Navy(navy-50~300) 팔레트 및 hex/rgb 값 표시
  - Typography 페이지: Heading, Subtitle, Body, Caption 타이포그래피 토큰 시각화
  - Storybook 섹션 순서 제어 (Foundation → Components)

### 수정
- `.storybook/preview.ts`에 `storySort` 설정 추가로 Foundation 우선 순위 지정


## [0.4.2] - 2025-10-02

### 추가
- husky 설치, 빌드전 검증 추가
- Button 컴포넌트 disabled 상황시 디자인 추가
### 수정
- SelectBox컴포넌트 미사용코드제거

## [0.4.1] - 2025-09-25

### 변경
- 토큰 색상 정의 변경
  - 디자인 시스템 토큰 값 재정의 및 최적화
  - 색상 일관성 개선 및 사용성 향상
- Navy 색상 값 재지정 및 border 모듈화
  - Navy 색상 팔레트 재정의
  - Border 관련 스타일 모듈화로 재사용성 향상

## [0.3.5] - 2025-09-22

### 추가
- SelectBox 선언적 리팩토링 관련 유틸/전략 추가
  - `useDismiss` 훅: 외부 클릭/ESC 닫기 전용 훅 분리
  - `filterFn`, `itemToString`, `getValue` 전략 주입 지원

### 변경
- `useSelectBox` 리팩토링 (선언적/확장성 강화)
  - 파생값을 선언형으로 계산: `filteredOptions`, `selectedText`
  - 컨트롤드/언컨트롤드 동시 지원 (`value`, `onChange` + `defaultValue`는 언컨트롤드 전용)
  - UI 상태를 리듀서로 통합: `isOpen`, `searchValue` + 액션(`OPEN/CLOSE/TOGGLE/SEARCH/RESET_SEARCH`)
  - 닫기 로직 단일화 `handleClose` 사용 및 사이드이펙트 분리(`useDismiss`)
- SelectBox 옵션 리스트 기본 스크롤 제공 (`max-height` 적용)

### 문서
- Devlog 글(`yds-3.md`)에 선언적 리팩토링 기록 추가
  - 파생값 이전, 외부 클릭 훅 분리, 컨트롤드/언컨트롤드 지원, 리듀서 전이 테이블화 정리


## [0.3.4] - 2025-09-18

### 추가
- SelectBox 컴포넌트 추가
  - 기본 드롭다운 선택 기능
  - 검색 기능 지원 (옵션별 활성화/비활성화)
  - 선택된 항목 표시 및 체크 아이콘


### 변경
  - `.text-yds-c1m` (Caption 1 Medium) 폰트크기 변경. 피그마 동기화완료

### 고도화 예정
- Compound Component패턴 + TypeGuard 패턴 활용해서 고도화 해볼예정
- 외부 클릭 시 자동 닫기 방식 검토
- 다양한 사이즈 지원 (sm, md, lg, full)
- 키보드 내비게이션 지원 (Enter, Space, Arrow keys)

## [0.3.2] - 2025-08-29

### 추가
- Input 컴포넌트 추가

## [0.3.1] - 2025-08-28

### 추가
- Input 컴포넌트(초안) 추가
- 투명 레이어용 유틸리티 CSS 추가

### 변경
- React peerDependencies를 19로 상향 (`react`, `react-dom` → ^19.0.0)
- 라이브러리 CSS 전파 방식 정리: Tailwind v4 대응 유틸리티 제공
  - 색상: `.text-primary-50~400`, `.bg-primary-50~400`, `.border-primary-50~400`
  - 타이포그래피: `.text-yds-h1/h2/s1/s2/b1/b2/c1m/c1r/c2r`, `.font-yds-wanted`
- 컴포넌트 베이스 타이포그래피 클래스 정리 (`.yds-button-typography`, `.yds-input-typography`)

## [0.2.1] - 2025-08-27

### 변경

- **패키지 매니저 마이그레이션**: npm에서 pnpm으로 전환
- **개발 환경 개선**: pnpm 기반 의존성 관리로 성능 및 안정성 향상
- **빌드 시스템 최적화**: pnpm의 효율적인 패키지 관리로 빌드 속도 개선

### 개선

- `package-lock.json` 제거 및 `pnpm-lock.yaml` 적용
- pnpm의 심볼릭 링크 시스템으로 디스크 공간 절약
- 의존성 중복 설치 방지로 번들 크기 최적화
- 일관된 패키지 관리 환경 제공 (사이드프로젝트 pnpm 사용중)

## [0.1.4] - 2025-08-05

### 수정

- yd-ui라이브러리 실행시 로컬에서는 적용, 실서버에서는 미적용 현상 최종 해결
  - `rollup-plugin-postcss` 설정에서 `inject: true`와 `extract: 'index.css'` 동시 적용
  - CSS 파일이 JS에 주입되면서 동시에 별도 파일로도 추출되도록 수정
  - `package.json`의 `exports` 필드에 `"./styles": "./dist/index.css"` 추가로 import 경로 커스텀 제공
- 사이드 프로젝트에서 `@import "@youngduck/yd-ui/styles";` 형태로 CSS 간편 import 가능

### 버그 수정

- 개발 환경과 프로덕션 환경 모두에서 YD-UI 적용

## [0.1.3] - 2025-08-04

### 버그 수정

- yd-ui라이브러리 실행시 로컬에서는 적용, 실서버에서는 미적용 현상 발견
    - PostCSS 설정에서 CSS 파일 추출 기능 추가 (`extract: 'index.css'`)
    - `package.json`에서 CSS 파일 배포 설정 추가
    - 빌드 결과물에 CSS 파일이 포함되지 않던 문제 해결
<!-- - 개발 환경과 빌드 환경 간 스타일 적용 불일치 문제 해결 -->

## [0.1.2] - 2025-01-27

<!-- Tailwind v4버전 업에 따른 마이너버전 업 -->

### 추가

- TailwindCSS v4 완전 호환 지원
- `@tailwindcss/postcss` 플러그인 통합으로 라이브러리 빌드 최적화
- CSS 파일 기반 설정 시스템 (`@theme`, `@import "tailwindcss"`)
- PostCSS 기반 스타일 주입 시스템으로 `inject: true` 설정

### 변경

- TailwindCSS v3.4.1에서 v4.1.11로 메이저 업그레이드
- `tailwind.config.js` 제거 및 CSS 파일 기반 설정으로 마이그레이션
- `@tailwindcss/vite` 의존성 제거 (PostCSS 방식으로 통합)
- Rollup 설정에서 PostCSS 플러그인 설정
- Storybook 설정에서 TailwindCSS v4 호환 적용

### 개선

- CSS 변수 시스템 v4양식에 맞게끔 재구성 (`--color-primary-*`, `--font-size-yds-*`)

### 수정

- ESLint 설정에서 빌드 결과물 및 타입 정의 파일 제외
- Button 컴포넌트의 CSS 변수 참조 오류 수정
- Storybook 무한 로딩 문제 해결
- PostCSS 설정 충돌 문제 해결

### 삭제

- 불필요한 `@tailwindcss/vite` 의존성 제거
- 기존 styled-components 관련 캐싱 파일 제거
- 중복된 TailwindCSS 설정 파일 정리

## [0.0.15] - 2025-01-27

### 추가

- ESLint 및 Prettier 설정 추가
- `lint`, `lint:fix`, `format`, `format:check`, `check` 스크립트 추가
- CSS 모듈 시스템 도입으로 스타일 충돌 방지
- 독립적인 스타일 시스템으로 YD-UI 컴포넌트 스코핑 구현

### 변경

- ESLint flat config 시스템으로 마이그레이션
- 롤업 PostCSS 자동주입설정
- 패키지 이름을 `@yds/yd-ui`에서 `@youngduck/yd-ui`로 복원
- 버전을 0.0.15로 업데이트


## [0.0.10] - 2025-07-31

### 추가

- Tokens Studio for Figma 연동을 위한 자동 토큰 동기화 스크립트 추가
- `auto-token-sync.js` 스크립트로 `tokens.json` → CSS/Tailwind 설정 자동 변환
- `tokens:test` 스크립트로 테스트 파일 생성 기능 추가
- Wanted Sans Variable 폰트 통합 및 YDS 디자인 시스템 타이포그래피 적용
- Toss 패턴 기반 버튼 타이포그래피 시스템 구현

### 변경

- 패키지 이름을 `@youngduck/yd-ui`에서 `@yds/yd-ui`로 변경
- 디자인 토큰 기반 색상 시스템 (Primary 50-400) 적용
- YDS 타이포그래피 토큰 (H1, H2, S1, S2, B1, B2, C1, C2, C3) 적용
- 버튼 컴포넌트에 인라인 CSS 변수를 통한 동적 타이포그래피 적용

### 개선

- 디자인 토큰과 컴포넌트 간 일관성 향상
- Figma Variables와 코드 간 자동 동기화 워크플로우 구축

## [0.0.8] - 2025-06-08

### 추가

- Storybook에 Tailwind CSS 스타일 적용
- Storybook preview에 전역 CSS 불러오기 설정 추가

### 수정

- Storybook에서 컴포넌트 스타일이 보이지 않는 문제 해결

### 삭제

- 테스트로 만든 Input 컴포넌트 제거

## [0.0.7] - 2025-06-08

### 추가

- Tailwind CSS 기반으로 Button 컴포넌트 재구현
- class-variance-authority(cva)를 사용한 variant 시스템 추가
- 시그니처 노란색을 primary 색상으로 추가
- cn() 유틸리티 함수 추가

### 변경

- styled-components에서 Tailwind CSS로 스타일링 방식 변경
- Button 컴포넌트 API 개선 (variant, size, fullWidth 속성 추가)
- 접근성 향상을 위한 aria-label 및 tabIndex 속성 추가

### 삭제

- ButtonStyle.ts 파일 및 styled-components 종속성 제거

## [0.0.6] - 이전 버전

초기 릴리스
