---
name: 5812-ui-kit
description: 5812 LABS 의 React + Tailwind v4 디자인 키트로 화면을 만들거나 고칠 때 쓴다. 웹·앱 웹뷰 화면, 로그인·가입·결제·검색·알림·표·대시보드·로더·빈 화면·오류·온보딩·설정·랜딩 같은 상황별 화면, 5812 브랜드 색·블록 높이·움직임·3D 를 다룰 때. 5812 브랜드가 아닌 프로젝트, 디자인 시스템 자체(토큰 원본)를 새로 설계하는 일에는 쓰지 않는다.
---

# 5812 UI KIT 로 화면 만들기

**작업 순서와 합격 기준은 [5812 디자인 작업 지침](../../design/WORKFLOW.md)이 정한다.** 이 스킬은 그 순서의 각 단계에서 KIT 을 어떻게 쓰는지만 적는다. 둘이 다르면 지침을 따른다. 지침에 있는 내용(작업 크기, UX 원칙, 글자·색·간격·움직임의 일반 기준, "AI가 만든 티" 목록, 문구 지침, 채점표, 보완 순서)은 여기에 다시 쓰지 않았다. 지침이 이 저장소 밖에 있으면 5812 LABS 스킬 라이브러리의 `design/WORKFLOW.md` 를 연다.

KIT 은 복사형 소스다: `src/kit/` (토큰 · 유틸리티 · 컴포넌트 · 패턴 · 상황별 구성). 새로 그리기 전에 **있는 블록을 조합**한다. KIT 문서: `SYSTEM.md`(규칙) · `CATALOG.md`(무엇이 있고 어디까지 확인했나) · `MOTION.md`(움직임 도구와 등급).

## 0. KIT 준비

1. 프로젝트에 `src/kit/` 가 있나? 없으면 가져온다:
   - 레지스트리: `npx shadcn@latest add <KIT주소>/r/<항목>.json` (예: `checkout`, `work`, `button`). 기초는 `kit-foundation`.
   - 또는 KIT 저장소의 `code/src/kit/` 를 복사.
   - 진입 CSS 순서: `@import "tailwindcss";` → `./kit/tokens/tokens.css` → `./kit/tokens/tailwind-theme.css` → `./kit/styles/kit.css`.
   - 앱 바깥에 `<MotionTierProvider>`, `<TooltipProvider>`, `<Toaster />` 하나씩.
2. Figma 에서 작업한다면 `tokens/dist/figma.variables.json`(변수·스타일), Tailwind v3 프로젝트라면 `tokens/dist/tailwind.v3.preset.cjs`.

## 1. 지침 순서에 KIT 을 끼우는 곳

| 지침 단계 | KIT 에서 할 일 |
|---|---|
| 1단계 기획 | `CATALOG.md` 4장(상황별 구성)에서 같은 상황을 찾는다. **상태 칸**을 본다: "시험으로 확인함"·"코드 있음"은 가져다 쓰고, "설계만 됨"은 그 행의 "구성(블록)"을 설계도로 쓴다 |
| 2단계 구조 | 뼈대는 `AppShell`(top=`TopBar`, bottom=`BottomNav` 또는 `ActionBar`). 결제·가입 같은 집중 흐름은 bottom 에 주요 버튼 하나만 |
| 3단계 방향 | 브랜드 서명은 **블록 높이**(`depth-*`)와 CI 입체 블록. 다른 장식을 더하기 전에 이 둘로 풀리는지 본다 |
| 4단계 제작 | 아래 2장의 KIT 규칙. 상태(불러오는 중·빈·오류·진행 중·완료)는 3장의 부품으로 |
| 5단계 문구 | 지침 6장. KIT 예시 화면은 해요체로 맞춰 두었다 |
| 6~7단계 채점·보완 | 지침 7·8장. KIT 쪽 기계 확인은 4장 |
| 8단계 인계 | 쓴 KIT 항목과 새로 만든 것을 적는다. 새로 만든 부품은 CATALOG 에 행을 더하자고 제안한다 |

## 2. KIT 규칙 (지침에 없는 것만)

**색과 값**
- 색은 의미 토큰 클래스만: `bg-canvas` `bg-surface` `bg-surface-sunken` `text-fg` `text-fg-heading` `text-fg-muted` `text-fg-subtle` `border-border` `border-border-control` `bg-primary` `text-primary-fg` `bg-primary-soft` `text-primary-soft-fg` `bg-danger` `text-danger-text` `bg-success-soft` … (전체: `src/kit/tokens/tailwind-theme.css`).
- Tailwind 기본 팔레트(`blue-500`, `slate-*`)와 기본 글자 크기(`text-sm`)는 꺼져 있다. 쓰면 아무것도 나오지 않는다. 글자는 `text-display-lg … text-caption` 14단계, 굵기는 400·600·700 세 단계뿐이다.
- 모서리 `rounded-sm|md|lg|xl|2xl|full`: 버튼·입력 md, 카드 lg, 대화상자 xl, 시트 위 2xl. 숫자(금액·시간)는 `nums`.

**블록 높이와 그림자**
- `depth-1~4` 는 한 화면 1~2곳: 주요 버튼(`Button variant="primary"` 에 들어 있음), 강조 카드(`Card tone="block"`), 선택된 선택지(`RadioCards` 가 자동), 완료·빈 화면 그림.
- 떠 있는 층(메뉴·팝오버·대화상자·토스트)에는 `shadow-float-*` 만. 블록 카드에는 테두리를 두지 않는다(면이 가장자리를 만든다).

**조합**
- 컴포넌트에 바깥 여백을 주지 말고 부모에서 `gap-*` 로 띄운다. `className` 으로 바꾸는 것은 폭·정렬·여백까지, 색·모서리는 `variant`/`tone` 으로.
- 아이콘만 있는 버튼은 `IconButton label="…"`(이름 필수). 마우스 사용자에게 이름을 보이려면 `<Tooltip label="…">` 로 감싼다(터치에서는 뜨지 않으니 툴팁에만 있는 정보는 금지).
- 콤보박스·메뉴·팝오버·툴팁·아코디언은 KIT 의 Base UI 부품(`Combobox`, `DropdownMenu`, `Popover`, `Tooltip`, `Accordion`)을 쓴다. 직접 짜지 않는다.
- 같은 내용을 넓으면 대화상자, 좁으면 아래 시트로 띄우려면 `ResponsiveSheet`. 표는 `Table`(놓인 자리가 좁으면 알아서 카드 목록).

**폼**
- 모든 입력은 `TextField`/`PasswordField`/`Textarea`/`SearchField`/`Select`/`Combobox`/`Checkbox`/`Switch`/`RadioCards`/`OtpField` 로(이름표·힌트·오류가 자동 연결).
- `name` 을 꼭 준다. `id` 가 `name` 과 같아져 `ErrorSummary` 가 그 칸으로 초점을 옮긴다. 한 화면에 같은 `name` 을 두 번 쓰지 않는다.
- 검증은 제출 때: 위에 `<ErrorSummary errors={[{ field, message }]} />`, 각 칸에 `error="…"`. 서버가 거절한 오류(결제 거절, 로그인 실패)는 폼 위에 `Alert tone="danger"` 를 두고 그 자리로 초점을 옮긴다(`checkout.tsx`, `auth.tsx` 가 예). 입력값은 지우지 않는다(비밀번호만 예외).
- `autoComplete` · `inputMode` · `type`:

| 칸 | autoComplete | inputMode / type |
|---|---|---|
| 로그인 아이디 | `username webauthn` | `email` |
| 비밀번호(로그인 / 가입·변경) | `current-password` / `new-password` | `PasswordField` |
| 인증 코드 | `one-time-code` | `numeric` (`OtpField`) |
| 이름 / 전화 / 이메일 | `name` / `tel` / `email` | `text` / `tel` / `email` |
| 배송 주소 | `shipping postal-code`, `shipping address-line1`, `shipping address-line2` | |
| 카드 | `cc-number` `cc-exp` `cc-csc` `cc-name` | `numeric` |

**모바일·웹뷰**
- 높이는 `min-h-dvh`. 위 막대는 `pt-safe`(`TopBar` 에 있음), 아래 고정 막대는 `pb-safe` 또는 `pb-safe-3`. 작게 보여야 하는 컨트롤은 `hit-area`.
- `hover:` 는 KIT 가 `(hover:hover) and (pointer:fine)` 로 다시 정의해 두었다. 따로 미디어 쿼리를 쓰지 않는다.

**움직임과 3D**
- 숫자 대신 묶음: `transition={t.enter}`, `t.exit`, `t.snappy`, `t.sheet` / CSS 는 `duration-base ease-out`. 차례 등장 간격은 `stagger.word`·`stagger.list`.
- 이동 거리는 `move(tier, 12)`(움직임 줄이기면 0). CSS 애니메이션에는 `calm:animate-none` 같은 대체를 같이 쓴다.
- GSAP 는 `useGSAP` + `scope` + `tier === "full"` 확인. 3D 는 `AdaptiveBlocks` 를 쓴다(full → WebGL, lite·WebGL 없음 → CSS 3D, off → SVG). 하지 않는 움직임은 `MOTION.md` 5장 목록.

## 3. 상태 부품

- 1초 안에 끝날 일은 아무것도 보이지 않는다: `useDelayed(loading)`. 2~10초 `Spinner`/`InlineLoading`, 모양을 알면 `Skeleton`/`ListSkeleton`, 10초 넘으면 `LongTask`(진행률 + 취소). 버튼 안 진행은 `<Button loading>`.
- 빈 화면: `EmptyState`(처음 `EmptyFirstUse`, 검색 결과 없음 `EmptySearch`). 오류: `ErrorScreen kind="404|500|offline|403"`, 연결 끊김 `OfflineBanner`, 목록 불러오기 실패는 그 자리 `Alert` + "다시 불러오기"(`DataListScreen`).
- 지우기는 되돌릴 수 있으면 실행 취소 토스트, 되돌릴 수 없으면 `Dialog role="alertdialog"`. 오류를 토스트로 알리지 않는다.

## 4. KIT 쪽 기계 확인 (지침 7-1 의 G 항목에 더해)

- `node design/tools/slop-check.mjs <소스 폴더>` → P0·P1 0건(지침 G9).
- KIT 저장소에서 바꿨다면 `code/` 에서 `npm run build`(토큰·대비 검사·타입·레지스트리 검사 포함) → `npm test`(실제 브라우저 흐름 시험) → `npm run shots`(360·390·768·1280·1440 캡처). 캡처는 직접 열어 본다.
- KIT 에 있는 부품을 다시 만들지 않았는지, 새로 만든 것이 KIT 규칙(variant/size/tone/className/바깥 여백 없음)을 따르는지.

## 5. KIT 에 없는 것이 필요할 때

- CATALOG 에서 우선순위(P0/P1/P2)와 "조합 규칙" 칸을 먼저 읽는다. "설계만 됨"이면 그 규칙대로 만든다.
- 날짜·색 선택처럼 Base UI 에 없는 위젯은 React Aria 위에 KIT 클래스를 입힌다.
- 새 색이 필요하면 화면에서 만들지 말고 `tokens/source/semantic.*.json` 에 의미 토큰을 더하고 `npm run tokens`(대비 검사 포함)를 돌린다. 브랜드를 바꾸는 일은 `tokens/source/brand.json` 한 곳.
