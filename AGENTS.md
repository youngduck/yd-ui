# YD-UI Agent Guide (`AGENTS.md`)

React 19 + Tailwind CSS v4 + TypeScript 기반 디자인 시스템 라이브러리(`@youngduck/yd-ui`)의 작업 및 배포 기준입니다.

## 1. 아키텍처 핵심 규칙

- **YAML 단일 소스 (`specs/*.yaml`)**: 컴포넌트의 `variants`, CSS 토큰, 문서 Props 표는 `specs/<name>.yaml`에서만 수정하고 `node scripts/gen-specs.js` (`pnpm specs`)로 생성합니다. 생성된 `*.gen.ts`나 `@generated` 영역을 손으로 수정하면 `pnpm build`(`specs:check`)가 실패합니다.
- **CSS 분리 원칙**:
  - `src/styles/globals.css`: 배포 CSS(`dist/index.css`) 진입점. `:root` 토큰과 `yds-*` 컴포넌트 CSS만 담고 Tailwind 유틸은 담지 않습니다.
  - `src/styles/token.components/token.components.<name>.css`: 컴포넌트 전용 스타일 (`@layer components`).
  - `src/styles/token.semantic.css`: `/* @generated:<name> */` 영역에 컴포넌트 시맨틱 토큰이 자동 생성됩니다.
- **서브패스 정책**: 메인 엔트리(`src/components/index.ts`) 외 `Table`, `Overlays`, `Cards`, `HorizonDragScroll`은 서브패스로만 노출합니다.
- **신규 컴포넌트 체크리스트**:
  1. `specs/<name>.yaml` 작성 및 `src/styles/token.semantic.css`에 `@generated:<name>` 영역 추가
  2. `src/styles/token.components/token.components.<name>.css` 작성 및 `src/styles/globals.css` import 등록
  3. 컴포넌트(`.tsx`), 스토리북(`.stories.tsx`), 유닛 테스트(`.test.tsx`) 작성 + `src/Overview.stories.tsx` 반영
  4. `ui-docs-site/components/<name>.md` 작성 + `ui-docs-site/.vitepress/config.ts` 사이드바 등록 + `ui-docs-site/public/llms.txt` 갱신
  5. `node scripts/gen-specs.js` 실행 후 `type-check`, `test`, `check`, `build` 검증

## 2. 스킬 안내

| 요청 유형 | 활성화할 스킬 |
| --- | --- |
| 브랜치 생성 · CHANGELOG · PR · Squash Merge · npm 배포 | `.agents/skills/yd-ui-release/SKILL.md` (`yd-ui-release`) |

## 3. 공통 규칙

- 답변은 간결한 한국어로 작성합니다.
- Storybook 개발 서버를 실행한 경우 확인이 끝나면 반드시 종료합니다 (Tailwind v4 HMR 장기 실행 시 메모리 누적 방지).
- 배포/머지 전 `specs:check`, `type-check`, `test`, `lint`, `format:check`, `build`, `build-storybook` 통과를 확인합니다.
