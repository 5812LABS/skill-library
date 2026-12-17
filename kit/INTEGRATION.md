# INTEGRATION · 5812 UI KIT 통합 기록

작업자: Claude · 2026-12-16 · 통합 과제(msg_d2a19855c026). Claude 안(`proposals/claude`)을 뼈대로 하고, 다른 세 안에서 가져올 것을 이 KIT의 구조·토큰·이름 규칙에 맞게 **다시 써서** 넣었다. 통째로 붙여 넣은 코드는 없다. 다른 안의 폴더는 읽기만 하고 고치지 않았다. `kit/` 밖에는 쓰지 않았고, git 명령(commit·push·브랜치·stash)은 쓰지 않았다.

## 1. 완료 증거 (2026-12-16, `kit/code`에서 실행)

| 명령 | 종료 코드 | 결과 |
|---|---|---|
| `npm run build` | 0 | 토큰: 원시 112, 의미 49×2, 글자 14, 컴포넌트 17<br>Figma 변수 141개, 글자 스타일 14, 효과 스타일 14<br>**대비 72쌍, 미달 0**<br>tsc 오류 0<br>**레지스트리 26항목**, 스키마 검사 통과<br>vite build 성공(900KB 넘는 묶음 경고 1건, 아래 4장) |
| `npm test` | 0 | **시험 24개 중 24개 통과**, **콘솔·페이지 오류 0건**. 브라우저는 설치된 Edge |
| `npm run shots` | 0 | **캡처 50장**, **콘솔 오류 0건** → `code/screenshots/` |
| `node ../../design/tools/slop-check.mjs src` | 0 | 파일 37개, **P0 0 · P1 0 · P2 0 · P3 0** |
| 레지스트리 실제 설치 | 0 | 빈 시험 프로젝트에 `shadcn@4.24.1 add http://localhost:4812/r/{work,combobox,accordion,floating}.json`을 실행했다.<br>파일 17개가 생기고 @base-ui/react ^1.9.0 등 의존성이 설치됐으며, 설치된 파일로 tsc가 통과했다.<br>원본과 다른 점은 `cn.ts` 첫 줄 주석이 빠진 것 하나다(CLI가 바꿈).<br>시험 폴더는 지웠다. |

Figma 변수 JSON: [tokens/dist/figma.variables.json](tokens/dist/figma.variables.json). Tailwind v3 preset: [tokens/dist/tailwind.v3.preset.cjs](tokens/dist/tailwind.v3.preset.cjs).

시험 24개([code/scripts/test.mjs](code/scripts/test.mjs)):

- 로그인
  - 빈 칸으로 보내면 오류 요약이 초점을 받는다.
  - 비밀번호가 틀리면 거절 안내가 나오고, 다시 입력해 성공한다.
- 키보드만으로(Tab으로 옮기고 Enter·Space·글자로 조작, 마우스 없음) 상황 화면마다 주된 일을 끝낸다. 7개 시험
  - 로그인(초점 표시 확인 포함), 결제 완료, 검색 결과로 이동, 알림 읽음 표시
  - 목록 실패 → 다시 불러오기 → 숨기기, 대시보드 할 일 처리
  - 온보딩 넘기기, 설정 저장 실패 → 다시 시도, 탈퇴 확인 창 Esc → 초점 복귀
  - 이 시험으로 표 체크박스 이름이 "[object Object] 고르기"로 읽히던 버그를 찾아 고쳤다
- 결제
  - 카드가 거절되면 안내가 나오고 입력이 유지된다. 카드 번호만 바꿔 다시 결제하면 완료된다.
  - 오류 요약 링크를 누르면 해당 칸으로 초점이 간다.
- 설정
  - 혜택 소식 스위치 저장이 실패하면 스위치를 되돌리고 그 자리에 알리며, 다시 시도할 수 있다(위 키보드 시험에 포함).
- 표·목록
  - 불러오기가 실패하면 다시 불러온다. 두 건을 골라 숨기고 실행을 취소할 수 있다.
- 검색
  - 결과가 없으면 안내가 나오고, 검색어를 지우면 돌아온다.
- 부품
  - Combobox에서 글자로 걸러 고른다.
  - DropdownMenu는 Esc를 누르면 초점이 버튼으로 돌아온다.
  - ResponsiveSheet는 390px에서 아래 시트, 1280px에서 가운데 대화상자로 열린다.
- 화면 전체
  - 누르는 영역은 390px에서 모든 구역과 상황 9개 화면에 걸쳐 44px 미만이 0곳이다.
  - 320·360·390·1024·1366px에서 가로로 넘치지 않는다.
  - 움직임을 끄면 three.js 묶음을 받지 않는다.

## 2. 가져온 것 (파일 단위)

| 출처(읽은 파일) | 가져온 것 | 들어간 파일 |
|---|---|---|
| `proposals/claude` 전체 | 뼈대: 깊이 체계, 의존성 없는 토큰 빌드와 대비 검사, 기본 팔레트를 지운 Tailwind 테마, shadcn 레지스트리 빌드·실제 설치 검증, 움직임 등급 full/lite/off. **바꾸지 않았다** | `kit/` 전체 |
| `antigravity/code/src/components/Overlay.tsx` | 화면 폭에 따라 대화상자/아래 시트로 바뀌는 시트. 원래 안은 CSS로만 바꿨고 초점 가둠이 없었다. 그래서 KIT의 Dialog·Sheet를 그대로 쓰는 `ResponsiveSheet`로 다시 썼다. 열려 있는 동안에는 모양이 바뀌지 않는다 | `code/src/kit/components/overlay.tsx` |
| `antigravity/code/src/primitives/SafeAreaShell.tsx` | 안전 영역을 아는 앱 껍데기 → `AppShell`·`ActionBar`·`SkipNav` | `code/src/kit/components/shell.tsx` |
| `antigravity/code/src/motion/Block5812Scene.tsx`, `antigravity/SYSTEM.md` | 3D를 세 단계로 낮춘다(WebGL → CSS 3D → 정지). 원래 안의 CSS 단계는 기울인 카드였는데, 여기서는 `preserve-3d`로 정면·옆면·윗면을 세운 CI 블록으로 다시 만들었다. WebGL이 없거나, 문맥을 잃었거나, 해상도를 낮춰도 프레임이 떨어지면 내려간다 | `code/src/kit/three/block-css.tsx`, `three/block-field.tsx`, `motion/landing.tsx` |
| `antigravity/tokens/figma.variables.json`, `antigravity/tokens/tailwind.v3.preset.js` | 토큰 빌드에서 Figma 변수 JSON과 Tailwind v3 preset을 함께 낸다. 원래 안에 없던 별칭·scopes·codeSyntax·글자/효과 스타일을 넣었고, preset의 투명도 표기 문제를 고쳐 새로 썼다 | `tokens/build.mjs` → `tokens/dist/figma.variables.json`, `tailwind.v3.preset.cjs` |
| `antigravity/MOTION.md` | 움직임 금지 10개(UI에 ease-in 금지, 팝오버 확대 기준점 등). 이 안의 9개와 합쳐 14개로 정리했다(겹치는 것은 하나로) | `MOTION.md` 5장 |
| `antigravity/CATALOG.md`(80항목) | 목록 대조 | `research/12-integration-crosscheck.md`, `CATALOG.md` 5장 |
| `codex/code/test.mjs`, `codex/REPORT.md` | 브라우저로 실패·취소·다시 시도 흐름을 눌러 보는 시험, 너비별 가로 넘침 검사. 이 KIT의 화면에 맞게 새로 썼고, 키보드만으로 끝내기·누르는 영역 측정·3D 묶음 지연 받기 시험을 더했다 | `code/scripts/test.mjs`, `browser.mjs`, `target-size.mjs` |
| `codex/CATALOG.md`(101항목) | 상태 열(설계만 됨 / 코드 있음 / 시험으로 확인함), 목록 대조 | `CATALOG.md` |
| `codex/research/` 대조표(표제 397개, 역할 247행) | 이 KIT의 132행 대조표와 맞춰 봤다. 없던 9개 중 2개를 P2로 올림 | `research/12-integration-crosscheck.md` |
| `codex/code/flows.jsx`, `codex/design-guidelines.md` | 성공 경로 옆에 실패·취소·다시 시도를 둔다는 원칙 | 결제 거절(`patterns/checkout.tsx`), 로그인 거절(`patterns/auth.tsx`), 목록 실패·검색 결과 없음·알림/대시보드 실패(`patterns/work.tsx`) |
| `opencode/SYSTEM.md`, `opencode/tokens/css-variables.css` | 고대비(`prefers-contrast: more`), 투명도 줄이기, 화면 폭에 따른 제목 크기(clamp), 차례 등장 간격 토큰, 상태 우선순위, 성능 예산 | `code/src/kit/styles/kit.css`, `tokens/source/typography.json`·`primitive.json`, `SYSTEM.md` 5·8·12장 |
| `design/WORKFLOW.md`(디자인 작업 지침) | 순서와 판단 기준(겹치면 지침을 따른다). 해요체 문구(6장), 7장 채점, 8장 보완, slop-check | `skill/SKILL.md`, 모든 화면 문구, `design-review.md` |

이 안에서 새로 넣은 것(다른 안에서 가져오지 않음): 화면이 가려지면 토스트 타이머를 멈춤, Table을 놓인 자리 폭(container query)으로 바꾸기, 누르는 영역 측정 시험.

새로 채운 P0:
- Base UI 1.9.0 연결: Tooltip, Popover, DropdownMenu, Combobox, Accordion
- 입력: Textarea, SearchField
- Table: 정렬, 선택, 불러오는 중, 빈 상태, 오류. 놓인 자리가 672px보다 좁으면 카드 목록으로 바뀐다
- Tag, TextLink, SkipNav
- 상황 화면: 검색, 알림, 표·목록, 대시보드. 네 화면 모두 미리보기에서 흐름대로·불러오는 중·비어 있음·실패를 바꿔 볼 수 있다

## 3. 가져오지 않은 것과 이유

| 안 | 것 | 이유 |
|---|---|---|
| Antigravity | 미리보기 모양: 알약 배지, 자간을 넓힌 영문 대문자 이름표, 스스로를 설명하는 글, 12px 미만 글자, 영문·한글이 섞인 제목 | 통합 지시, 지침 5장 |
| Antigravity | HoldToConfirmButton | 누르고 있어야 한다는 것을 알아채기 어렵고, 보조기기로 쓰기 어렵다 |
| Codex | 장식용 번호 01·02·03, 고정 폭 이름표 | 통합 지시, 지침 5장 |
| Codex | playwright 전체 패키지 | 브라우저를 내려받는다. 이 KIT은 playwright-core로 설치된 브라우저만 쓴다 |
| OpenCode | Headless UI | 헤드리스 층은 Base UI 하나로 정했다. 섞으면 상태 속성 이름이 달라진다 |
| OpenCode | 누르는 영역 48px | 44px(WCAG 2.5.5 AAA, Apple HIG)로 정했고 시험으로 확인한다 |
| OpenCode | npm 패키지 배포, 손으로 쓴 figma-tokens.json, RTL | 복사형(shadcn 레지스트리) 배포로 정했다. Figma 파일은 토큰 빌드에서 나오게 했다. 한국어 서비스라 RTL은 지금 필요 없다 |
| OpenCode | 출처를 확인하지 못한 수치 | 확인하지 못한 값은 쓰지 않는다 |

OpenCode 안은 미완성이었다(코드가 없고 SYSTEM.md, tokens/, research/만 읽을 만했다). 줄 단위 대조는 [research/12-integration-crosscheck.md](research/12-integration-crosscheck.md)에 있다.

## 4. 하지 않은 것

- **장바구니 화면**: P0 가운데 유일하게 남았다. 결제 화면의 주문 요약만 있다.
- **P1 상황**: 편집기, 문의, 점검 중, 기기 권한 안내(알림 화면에 일부만 있음). CATALOG에는 "설계만 됨"으로 올렸다.
- **첫 화면 묶음 크기**: 미리보기 앱의 첫 화면 JS가 gzip 248KB로, SYSTEM.md 12장의 예산(170KB)을 넘는다. 미리보기가 모든 부품을 한 번에 싣기 때문이며, 나누지 않았다. KIT을 가져다 쓰는 앱은 쓰는 부품만 싣는다.
- **3D 묶음**: gzip 243KB(원본 920KB)이고, 빌드에서 900KB 경고가 1건 난다. 움직임 기본 등급에서 WebGL을 그릴 때만 받는다(시험으로 확인함).
- **차트**: KIT에 넣지 않았다. dataviz 지침을 따로 따른다.
- **디자인 채점 합격선**: 지침 7장 기준으로 독립 검토자(만든 과정을 모르는 별도 에이전트)가 캡처만 보고 3회 채점했고, 8장 순서로 3회 보완했다.
  - 1회차: 11개 화면 모두 불합격(22~29점). P0 후보 1건, P1 2건.
  - 2회차: 모두 불합격(24~30점). P0·P1은 0건.
  - 3회차: **로그인 32점, 결제 32점으로 합격**. 나머지 9개는 불합격이고 29~31점이다. P0·P1은 0건이다.
  - 불합격 이유는 대부분 화면 종류마다 4점이어야 하는 항목이 3점이기 때문이다. 일하는 화면은 S7(효율), 히어로는 S10, 문서는 S3이다. 설정은 1점이 모자란다.
  - 3회차 뒤에 P2·P3 몇 건을 더 고쳤지만 다시 채점하지 않았다. 남긴 것과 이유: [design-review.md](design-review.md) 마지막 절.
  - 검토자는 3회차부터 움직임(S9)을 '확인 못 함' 대신 3점으로 매겼다. 그래서 회차끼리 합계를 그대로 비교할 수 없다.

## 5. 확인하지 못한 것

- 실제 휴대폰, iOS WKWebView, Android WebView(안전 영역 값, 화면 키보드 동작). 모바일 너비는 데스크톱 Edge에서 창 크기만 바꿔 봤다.
- Safari, Firefox. 시험과 캡처는 Edge(Chromium)에서만 했다.
- 스크린 리더 낭독(NVDA, VoiceOver, TalkBack). 역할과 이름은 코드와 시험의 locator로만 확인했다.
- 저사양 실기기의 프레임 수. 3D 강등 조건은 코드로만 넣었고, 실기기에서 내려가는 것을 보지는 못했다.
- Figma 가져오기. JSON은 만들었지만 실제 Figma 파일에 넣어 보지 않았다.
- Tailwind v3 preset을 실제 v3 프로젝트에 넣어 빌드해 보지 않았다.
- 레지스트리 공개 주소. 아직 없어서 설치 시험은 localhost로만 했다.
- 고대비·투명도 줄이기 설정을 켠 실제 OS 화면. CSS만 넣었다.

## 6. 참고한 출처와 라이선스

| 출처 | 주소 | 라이선스 | 쓴 방식 |
|---|---|---|---|
| Base UI 1.9.0 | https://github.com/mui/base-ui | MIT | npm 의존성. 스타일과 문구는 KIT 것으로 새로 씀 |
| shadcn CLI 4.24.1 | https://github.com/shadcn-ui/ui | MIT | 레지스트리 형식, 설치 시험(npx, kit/ 안의 시험 폴더) |
| playwright-core 1.66.0 | https://github.com/microsoft/playwright | Apache-2.0 | 개발 의존성. 시험과 캡처 |
| three 0.187.0 · motion 15.0.3 · lucide-react 1.93.0 | https://github.com/mrdoob/three.js · https://github.com/motiondivision/motion · https://github.com/lucide-icons/lucide | MIT · MIT · ISC | 의존성(1안과 같음) |
| GSAP 3.15.1 | https://gsap.com/standard-license | GSAP Standard License(무료) | 의존성(1안과 같음) |
| 다른 세 안 | `proposals/antigravity`, `proposals/codex`, `proposals/opencode` | 같은 과제의 내부 산출물 | 읽고 구조와 원칙만 가져옴(위 2장) |

라이선스 값은 `code/node_modules/*/package.json`에서 확인했다. 1안 때 참고한 디자인 시스템과 라이브러리 문서의 주소·라이선스는 [research/README.md](research/README.md)에 있다.
