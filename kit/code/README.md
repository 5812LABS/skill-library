# 5812 UI KIT · 코드

React 19 + Tailwind v4 + Vite로 만든 **KIT 소스(`src/kit/`)와 미리보기 앱(`src/preview/`)**.
KIT은 복사해서 쓰는 소스이고, 미리보기 앱은 토큰·컴포넌트·상황별 화면·움직임을 한 페이지에서 보여 준다.

## 실행

확인 환경: Windows 10, Node 26.13, npm 11.20, Edge(설치된 것). 다른 Node 버전은 시험하지 않았다.

```bash
cd kit/code
npm install            # 이 폴더에만 설치(전역 설치 없음)
npm run dev            # http://localhost:4812  개발 서버
npm run dev -- --host  # 같은 와이파이의 휴대폰으로 볼 때(안전 영역·키보드 확인용)
npm run build          # 토큰 → 대비 검사 → 타입 검사 → 레지스트리 → vite build (하나라도 실패하면 멈춤)
npm test               # 브라우저 흐름 시험 24개 (build 뒤에. 미리보기 서버를 스스로 켜고 끈다)
npm run shots          # 화면 캡처 50장 → screenshots/ (build 뒤에. 서버를 스스로 켜고 끈다)
```

| 명령 | 하는 일 |
|---|---|
| `npm run tokens` | `../tokens/build.mjs`: JSON 토큰 → `../tokens/dist/*`(CSS·Tailwind v4 테마·Tailwind v3 preset·Figma 변수 JSON·TS) + `src/kit/tokens/*`, 이어서 `../tokens/check-contrast.mjs`: 72쌍 대비 검사(실패 시 종료 코드 1) |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run registry` | `scripts/build-registry.mjs` → `public/r/*.json` (shadcn 레지스트리 26항목) + `scripts/check-registry.mjs`(공식 스키마 규칙 검사) |
| `npm test` | `scripts/test.mjs`: 설치된 Edge/Chrome을 playwright-core로 띄워 실패·취소·다시 시도 흐름, 키보드만으로 끝내기, 누르는 영역 44px, 가로 넘침(320/360/390/1024/1366), 움직임 끔에서 3D 묶음을 받지 않는지 시험한다. 콘솔 오류가 하나라도 있으면 실패 |
| `npm run shots` | `scripts/screenshots.mjs`: 같은 방식으로 캡처한다(브라우저 내려받기 없음) |

공통: `scripts/browser.mjs`가 설치된 브라우저를 찾고, `BASE_URL`이 없으면 vite preview를 127.0.0.1:4813에 직접 띄운다. 브라우저 경로는 `BROWSER=<실행 파일>`로 바꿀 수 있다. `scripts/target-size.mjs`는 누르는 영역 측정 함수(보이는 상자와 넓힌 영역 `::before` 중 큰 쪽, 문단 안 글 속 링크는 제외)다.

미리보기 주소 속성: `?theme=light|dark&motion=full|lite|off&view=all|tokens|components|scenes|motion&scene=auth|checkout|search|notifications|list|dashboard|states|onboarding|settings`

## 확인 결과 (2026-12-16)

| 확인 | 결과 |
|---|---|
| `npm run build` | 종료 코드 0. 토큰 112(원시)·49×2(의미)·14(글자)·17(컴포넌트), Figma 변수 141개·글자 스타일 14·효과 스타일 14, 대비 72쌍 미달 0, tsc 오류 0, 레지스트리 26항목 검사 통과, vite build 성공 |
| 묶음 크기 | 첫 화면 JS 750KB(gzip 248KB) · CSS 77KB(gzip 14KB) · 3D 묶음 920KB(gzip 243KB, 움직임 기본 등급에서 3D를 그릴 때만 받음. 900KB 넘는다는 경고 1건). 첫 화면 JS는 SYSTEM.md 12장의 예산(gzip 170KB)을 넘는다. 미리보기 앱이 모든 컴포넌트를 한 번에 싣기 때문이며, 나누지 않았다 |
| `npm test` | 종료 코드 0. 24개 중 24개 통과, 콘솔·페이지 오류 0건 |
| `npm run shots` | 종료 코드 0. 50장, 콘솔 오류 0건 → [screenshots/README.md](screenshots/README.md) |
| 레지스트리 실제 설치 | 빈 시험 프로젝트에서 `shadcn@4.24.1 add http://localhost:4812/r/{work,combobox,accordion,floating}.json` → 17개 파일 생성, npm 의존성(@base-ui/react ^1.9.0 등) 설치, 설치된 파일로 `tsc` 통과. 원본과 다른 점: `cn.ts` 첫 줄 주석이 빠짐(CLI가 바꿈). 1안 때는 `checkout.json`으로 같은 시험을 했다. 시험 폴더는 확인 뒤 지움 |
| 디자인 채점 | 독립 검토자가 캡처로 채점했다. [../design-review.md](../design-review.md) |

확인하지 **못한** 것: 실제 휴대폰·iOS WKWebView·Android WebView(안전 영역 값, 화면 키보드 동작), 스크린 리더 낭독, 저사양 실기기 프레임 수, Safari·Firefox. 자세한 것은 [../INTEGRATION.md](../INTEGRATION.md).

## 폴더

```
code/
├─ index.html                  viewport(안전 영역·키보드, 확대 허용), theme-color 두 벌, 첫 그림 전 테마·움직임 적용 스크립트
├─ vite.config.ts              @kit 별칭, 포트 4812
├─ public/r/                   npm run registry 결과(shadcn 레지스트리). 정적 호스팅에 그대로 올린다
├─ scripts/
│  ├─ browser.mjs              설치된 브라우저 찾기 + preview 서버 띄우기
│  ├─ test.mjs                 브라우저 흐름 시험 24개
│  ├─ target-size.mjs          누르는 영역 측정
│  ├─ screenshots.mjs          캡처 50장
│  ├─ build-registry.mjs       src/kit → public/r/*.json (import를 읽어 의존성 자동 채움)
│  └─ check-registry.mjs       registry-item 스키마 규칙 검사
├─ screenshots/                캡처 + README(목록·주소·콘솔 오류)
└─ src/
   ├─ main.tsx                 MotionTierProvider · TooltipProvider · App · Toaster
   ├─ styles.css               tailwind → 토큰 → kit.css, 동적 클래스 safelist
   ├─ kit/                     ★ 복사해 가는 부분
   │  ├─ tokens/               (생성물, 고치지 않음) tokens.css · tailwind-theme.css · tokens.ts
   │  ├─ styles/kit.css        dark/calm 변형, 기본 층, depth·safe·hit-area·state-layer, 고대비·투명도 줄이기, 키프레임
   │  ├─ lib/                  cn · motion(등급·묶음) · theme
   │  ├─ components/           button · form · combobox · error-summary · feedback · overlay · floating · navigation · display · accordion · table · shell
   │  ├─ patterns/             auth · checkout · work(검색·알림·표·대시보드) · states · onboarding · settings
   │  ├─ motion/landing.tsx    히어로(SplitText는 움직임 기본 등급에서만)
   │  ├─ three/                block-field(R3F) · block-css(CSS 3D) · static-blocks(SVG)
   │  └─ index.ts              모아 내보내기
   └─ preview/                 미리보기 앱(App · Tokens · Components · Scenes · Motion 구역)
```

## 다른 프로젝트로 가져가기

[../SYSTEM.md 10장](../SYSTEM.md#10-프로젝트에-가져다-쓰는-법): 폴더 복사, 또는 `npx shadcn@latest add <레지스트리 주소>/r/<항목>.json`. 공개 주소는 아직 없다.

## 의존성 (npm에서 2026-12-16 확인한 고정 버전)

react·react-dom 19.3.1 · @base-ui/react 1.9.0 · motion 15.0.3 · gsap 3.15.1 · @gsap/react 2.1.2 · three 0.187.0 · @react-three/fiber 9.8.2 · @react-three/drei 10.7.9 · lucide-react 1.93.0 / 개발: vite 8.4.4 · @vitejs/plugin-react 6.3.1 · tailwindcss·@tailwindcss/vite 4.3.5 · typescript 7.0.2 · playwright-core 1.66.0
