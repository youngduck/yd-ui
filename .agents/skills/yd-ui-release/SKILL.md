---
name: yd-ui-release
description: >-
  YD-UI 릴리즈·배포 자동화 스킬. 사용자가 "배포해줘", "릴리즈해줘", "PR 올려서 머지하고 npm 배포" 등
  배포 워크플로우를 요청할 때 활성화한다.
---

# YD-UI 릴리즈 · 배포 스킬 (`yd-ui-release`)

`@youngduck/yd-ui`의 표준 배포 절차(SOP)입니다. `feature 브랜치 → CHANGELOG/버전업 → 검증 → PR → Squash Merge → main 최신화 → 태그 & npm publish` 순으로 진행합니다.

## 네이밍 컨벤션 (기존 Git 이력 기준)

- **버전 번호**: SemVer 기준. 기능/컴포넌트 추가 시 minor를 올리며 `.1`로 시작하는 관례를 따릅니다 (예: `0.26.1`, `0.27.1`, `0.28.1`). 패치/문서 수정은 patch 증가 (예: `0.27.2`, `0.27.3`).
- **브랜치명**: `ui-v<버전>-<한글요약>` (공백 없이, 예: `ui-v0.28.1-기본컴포넌트4종추가`)
- **PR 제목**: `UI v<버전> <한글요약>` (예: `UI v0.28.1 기본컴포넌트4종추가`)
- **PR 본문**: `CHANGELOG.md`의 이번 버전 섹션 원문(`## [<버전>] - ...` ~ `---` 직전)을 그대로 사용
- **커밋 메시지**: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`)

## 표준 7단계 배포 체크리스트

1. **스펙 & 문서 동기화**
   - `specs/*.yaml` 수정 후 `node scripts/gen-specs.js` 실행
   - 새 컴포넌트 추가 시 `ui-docs-site/components/*.md`, `ui-docs-site/.vitepress/config.ts`, `ui-docs-site/public/llms.txt`, `src/Overview.stories.tsx`가 모두 최신인지 확인
2. **버전 업 & `CHANGELOG.md` 작성**
   - `package.json`의 `version`을 새 버전으로 올림
   - `CHANGELOG.md` 최상단에 아래 형식으로 섹션 추가 (`.husky/pre-push`가 `## [<version>]` 존재 여부를 검증함):
     ```markdown
     ## [x.y.z] - YYYY-MM-DD

     **Branch**: `ui-vx.y.z-<한글요약>`
     ### 추가
     - feat: ...

     ### 변경
     - docs: ...
     - chore: vx.y.z 버전 범프

     ---
     ```
3. **전체 품질 검증**
   - `pnpm type-check` (`tsc --noEmit`)
   - `pnpm test` (`vitest run`)
   - `pnpm check` (`specs:check` + `lint` + `format:check`)
   - `pnpm build` (Rollup CJS/ESM/d.ts + `dist/theme.css`)
   - *(Windows PowerShell 실행 정책 제한 시 `pnpm.cmd` 사용)*
4. **Feature 브랜치 생성 · 커밋 · 푸시**
   - `git checkout -b ui-v<버전>-<한글요약>`
   - 불필요한 파일(로컬 설정, `dist/`, `storybook-static/`)이 staged 되지 않았는지 `git status -s` 확인
   - 커밋 후 `git push -u origin ui-v<버전>-<한글요약>`
   - *(푸시 시 `.husky/pre-push`가 CHANGELOG, 라이브러리 빌드, 스토리북 빌드를 자동 검증함)*
5. **PR 생성 & CI 통과 후 Squash Merge**
   - `gh pr create --base main --head ui-v<버전>-<한글요약> --title "UI v<버전> <한글요약>" --body "<CHANGELOG 이번 버전 섹션 원문>"`
   - `gh pr checks <pr-number> --watch`로 Chromatic 등 CI 통과 확인
   - `gh pr merge <pr-number> --squash --delete-branch`로 Squash Merge
6. **로컬 `main` 최신화**
   - `git checkout main` → `git pull origin main`
   - `git branch -D ui-v<버전>-<한글요약>`
7. **Git 태그 생성 & npm 배포**
   - `git tag v<버전>` → `git push origin v<버전>`
   - `npm publish` (`package.json`의 `scripts/auto-release.js`와 동일한 결과; 이미 CHANGELOG가 커밋된 상태라면 중복 커밋 방지를 위해 태그 + `npm publish` 직접 실행 권장)
   - 배포 완료 후 PR 링크, 배포된 npm 버전(`@youngduck/yd-ui@<버전>`), `git status` 상태를 간결하게 보고
