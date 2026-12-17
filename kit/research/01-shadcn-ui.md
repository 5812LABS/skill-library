# 01. shadcn/ui 조사

- 확인한 날짜: 2026-12-16
- 라이선스: **MIT** (GitHub 저장소 LICENSE.md, npm `shadcn` 패키지 license 필드 모두 MIT)

## 출처 URL

| 용도 | URL |
|---|---|
| 컴포넌트 목록 | https://ui.shadcn.com/docs/components |
| 문서 색인 | https://ui.shadcn.com/llms.txt |
| 저장소 | https://github.com/shadcn-ui/ui |
| 변경 이력 | https://ui.shadcn.com/docs/changelog |
| Base UI 기본값 전환 공지 | https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default |
| React Aria 지원 공지 | https://ui.shadcn.com/docs/changelog/2026-07-react-aria |
| CLI v4 공지 | https://ui.shadcn.com/docs/changelog/2026-03-cli-v4 |
| components.json | https://ui.shadcn.com/docs/components-json |
| 레지스트리 시작 | https://ui.shadcn.com/docs/registry/getting-started |
| registry.json | https://ui.shadcn.com/docs/registry/registry-json |
| registry-item.json | https://ui.shadcn.com/docs/registry/registry-item-json |
| 스키마 | https://ui.shadcn.com/schema/registry.json , https://ui.shadcn.com/schema/registry-item.json |
| 테마 | https://ui.shadcn.com/docs/theming |
| 다크 모드(Next.js) | https://ui.shadcn.com/docs/dark-mode/next |
| Tailwind v4 | https://ui.shadcn.com/docs/tailwind-v4 |
| npm 메타데이터 | https://registry.npmjs.org/shadcn/latest |
| 레지스트리 항목 원본 JSON(의존성 확인용) | https://ui.shadcn.com/r/styles/new-york-v4/{name}.json |

## 버전 (페이지에서 확인한 것만)

| 항목 | 값 | 근거 |
|---|---|---|
| CLI 패키지 `shadcn` | **4.24.1** | npm registry `latest` |
| CLI 세대 | "shadcn/cli v4" (2026-03 공지) | changelog |
| 레지스트리 헬퍼 | `@shadcn/registry` 0.3.1 (CLI 의존성) | npm |
| 컴포넌트 자체 버전 | 없음 (복사 배포라 버전 개념 없음) | 컴포넌트 페이지에 버전 표기 없음 |
| GitHub | 약 130.7k stars, 2,713 commits, Releases 탭에 태그 표시 없음 | 저장소 페이지 |

## 기반 헤드리스 라이브러리 (2026-12 현재)

| 시점 | 변화 |
|---|---|
| 2025-06 | `radix-ui` 단일 패키지로 이전 |
| 2026-01~02 | Base UI 문서, Radix/Base UI 양쪽 블록 제공 |
| **2026-07 "Base UI as the Default"** | `shadcn init`의 기본값이 **Base UI**. Radix는 "deprecated 아님", 신규 컴포넌트도 양쪽으로 계속 배포(Base UI 전용 컴포넌트 제외). Radix를 쓰려면 `init --base radix` |
| **2026-07 "React Aria"** | React Aria가 세 번째 1급 베이스. `init --base aria`. Aria 관련 의존성은 Aria 레지스트리에만 한정 |
| 2026-08, 2026-10 | 새 컴포넌트가 "Base UI, React Aria, Radix 전부, 여덟 가지 스타일 전부"로 배포된다고 명시 |

- 스타일 8종(React Aria 공지 기준): Vega, Nova, Maia, Lyra, Mira, Luma, Rhea, Sera
- 컴포넌트 문서 URL이 `/docs/components/base/...`, `/docs/components/aria/...`처럼 베이스별로 갈라짐
- 참고: `new-york-v4` 레지스트리 JSON에서 dialog·select는 `radix-ui`, combobox는 `@base-ui/react`에 의존(같은 스타일 안에서도 베이스 혼용 사례)

## 컴포넌트 전체 목록 (docs/components 페이지, 66개)

| 분류(llms.txt 기준) | 컴포넌트 |
|---|---|
| 폼·입력 | Field, Button, Button Group, Input, Input Group, Input OTP, Textarea, Checkbox, Radio Group, Select, Native Select, Switch, Slider, Calendar, Date Picker, Combobox, Label |
| 레이아웃·내비 | Accordion, Breadcrumb, Navigation Menu, Sidebar, Tabs, Separator, Scroll Area, Resizable |
| 오버레이 | Dialog, Alert Dialog, Sheet, Drawer, Popover, Tooltip, Hover Card, Context Menu, Dropdown Menu, Menubar, Command |
| 피드백·상태 | Alert, Toast, (Sonner — llms.txt에만 남아 있음), Progress, Spinner, Skeleton, Badge, Empty |
| 표시·미디어 | Avatar, Card, Table, Data Table, Chart, Carousel, Aspect Ratio, Typography, Item, Kbd |
| 기타 | Collapsible, Toggle, Toggle Group, Pagination, Direction |
| 2026 신규(채팅/AI 계열, llms.txt 분류 없음) | Attachment, Bubble, Code Block(New), Marker, Message, Message Scroller, Questionnaire, Trace(New) |

외부 의존(레지스트리 JSON에서 확인): Drawer→`vaul`, Command→`cmdk`, Chart→`recharts@3.8.0`, Carousel→`embla-carousel-react`, Calendar→`react-day-picker`+`date-fns`, Resizable→`react-resizable-panels@^4`, Input OTP→`input-otp`, Sonner→`sonner`+`next-themes`.

## 배포 방식

### CLI (shadcn/cli v4)
| 명령/플래그 | 역할 |
|---|---|
| `init` | 프로젝트 초기화. `--base radix|aria`(기본 Base UI), `--preset <code>`(색·폰트·아이콘·radius 묶음), `--template/-t`(Next, Vite, TanStack Start, React Router, Astro, Laravel), `--monorepo` |
| `add <이름|URL|@ns/이름>` | 소스 파일을 프로젝트에 복사. `--dry-run`, `--diff`(업스트림 변경 병합 보조), `--view` |
| `build` | `registry.json` → 항목별 JSON, 기본 출력 `public/r` (`--output`으로 변경) |
| `info`, `docs <컴포넌트>` | 프로젝트 정보, 컴포넌트 문서를 터미널로 |
| `registry add @ns=<url템플릿>` | 네임스페이스 등록 |
| `eject` (2026-05) | 공지 제목만 확인, 내용 미확인 |
| MCP Server / skills | `shadcn` CLI에 MCP 서버 내장, `skills add shadcn/ui`로 에이전트용 지식 설치 |

### components.json 필드
| 필드 | 내용 |
|---|---|
| `$schema` | https://ui.shadcn.com/schema.json |
| `style` | 문서상 `new-york`(구 `default`는 deprecated). 초기화 후 변경 불가 |
| `rsc` | true면 클라이언트 컴포넌트에 `"use client"` 삽입 |
| `tsx` | false면 `.jsx`로 생성 |
| `tailwind.config` | v4에서는 비움 |
| `tailwind.css` | Tailwind를 import하는 CSS 경로 |
| `tailwind.baseColor` | neutral, stone, zinc, mauve, olive, mist, taupe (변경 불가) |
| `tailwind.cssVariables` | true=시맨틱 토큰(background 등), false=인라인 유틸 색 (변경 불가) |
| `tailwind.prefix` | 유틸 클래스 접두사 |
| `aliases.components/ui/lib/hooks/utils` | 설치 경로·import 재작성용. tsconfig paths 또는 `package.json#imports`(`#components/*`) |
| `registries` | `@ns` → URL 템플릿(`{name}` 치환) 또는 `{url, headers, params}` 객체. `${ENV}` 치환 지원(인증 헤더용) |

※ components.json 문서에는 베이스(radix/base/aria)를 고르는 필드가 보이지 않음 → CLI 플래그와 `registry:base` 항목으로 결정.

### 레지스트리 스키마
**registry.json** (루트 카탈로그)
| 속성 | 설명 |
|---|---|
| `$schema` | https://ui.shadcn.com/schema/registry.json |
| `name`, `homepage` | 루트 파일에서만 필수 |
| `items` | registry-item 배열 |
| `include` | 하위 registry.json 상대경로 배열(2026-05 추가). `build` 시 평탄화 |

**registry-item.json** (항목 하나)
| 속성 | 설명 |
|---|---|
| `name`, `title`, `description`, `author` | 식별·표시 |
| `type` | `registry:ui`, `registry:component`, `registry:block`, `registry:lib`, `registry:hook`, `registry:page`, `registry:file`, `registry:style`, `registry:theme`, `registry:font`, `registry:base`, `registry:item` |
| `dependencies`, `devDependencies` | npm 패키지(`@버전` 가능) |
| `registryDependencies` | 다른 항목: 이름, `@ns/item`, GitHub `owner/repo/item`, URL, 로컬 경로 |
| `files[]` | `path`, `type`, `target`(page/file 타입은 필수, `@components/ @ui/ @lib/ @hooks/ ~` 치환) |
| `cssVars` | `theme` / `light` / `dark` 키로 CSS 변수 주입 |
| `css` | `@layer base`, `@utility`, `@keyframes`, `@plugin` 등 규칙 주입 |
| `envVars` | `.env.local`/`.env`에 추가 |
| `font` | `registry:font` 전용(family, provider, import, variable 등) |
| `docs` | 설치 중 CLI에 보일 메시지 |
| `categories`, `meta` | 분류·임의 메타 |
| `tailwind` | deprecated (v4는 `cssVars.theme` 사용) |

설치 방법: `npx shadcn@latest add https://도메인/r/button.json` 또는 네임스페이스 등록 후 `add @acme/button`. 정적 JSON 호스팅이면 충분(동적 라우트도 가능). 공개 GitHub 저장소 루트에 registry.json을 두면 레지스트리로 동작(2026-06), 비공개 GitHub 레지스트리(2026-08)도 지원.

## 설계 원칙·토큰·테마

| 항목 | 내용 |
|---|---|
| 철학 | "컴포넌트 라이브러리가 아니라 내 라이브러리를 만드는 출발점" — 소스를 복사해 소유 |
| CSS 변수 | `--background`, `--foreground`, `--card(-foreground)`, `--popover(-foreground)`, `--primary(-foreground)`, `--secondary(-foreground)`, `--muted(-foreground)`, `--accent(-foreground)`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1~5`, `--sidebar`, `--sidebar-foreground/primary/primary-foreground/accent/accent-foreground/border/ring`, `--radius` |
| 색 형식 | OKLCH (2025-03 HSL→OKLCH 전환) |
| Tailwind v4 연결 | `@theme inline`에서 `--color-background: var(--background)` 식으로 매핑. radius는 `--radius` 기준 `calc()` 배수로 `--radius-sm~4xl` 생성 |
| 다크 모드 | `:root`와 `.dark`에 같은 토큰 재정의. `@custom-variant dark (&:is(.dark *))`. Next.js는 `next-themes`의 ThemeProvider(`attribute="class"`)로 `.dark` 클래스 토글, `<html suppressHydrationWarning>` |
| Tailwind v4 변경점 | forwardRef 제거→`React.ComponentProps`, 모든 프리미티브에 `data-slot` 속성, `tailwindcss-animate`→`tw-animate-css`, `w-* h-*`→`size-*`, React 19 지원 |
| 기타 | RTL 가이드, Typeset(타이포 도구), Figma·v0 연동 문서 |

## 5812 UI KIT이 배울 점

| 배울 점 | 이유 |
|---|---|
| 레지스트리 스키마를 **그대로 호환**해서 배포 | `npx shadcn add https://5812.../r/x.json` 한 줄로 설치 가능. 자체 CLI 없이 시작 가능 |
| 시맨틱 토큰 이름을 shadcn 변수와 맞추거나 매핑표 제공 | 기존 shadcn 프로젝트에 섞어 쓰기 쉬움 |
| `data-slot` 속성으로 부품 식별 | 외부에서 스타일 덮어쓰기 쉬움 |
| `cssVars`의 light/dark 분리 + `.dark` 클래스 전략 | Tailwind `dark:`와 자연스럽게 맞물림 |
| 베이스 교체 가능 구조(Base UI/Radix/Aria) | 헤드리스 계층을 추상화하지 않고 "베이스별 소스 파일"을 따로 배포하는 방식 |
| `registry:base`, `registry:theme`, `registry:font` | 디자인 시스템 전체(토큰+폰트+컴포넌트)를 한 번에 설치시키는 단위 |

## 피할 점

| 피할 점 | 이유 |
|---|---|
| 베이스 3종 × 스타일 8종 동시 유지 | 소규모 팀에겐 조합 폭발. 5812는 베이스 1개로 시작 |
| 초기화 후 변경 불가 필드(baseColor, cssVariables, style) | 사용자가 나중에 바꾸기 어려움 — 토큰 계층으로 해결 |
| 복사 후 업데이트 추적 부재 | `--diff`가 생겼지만 사용자 수정과 충돌. 5812는 컴포넌트 파일 머리에 버전 주석·변경 로그 권장 |
| 같은 스타일 안에서 베이스 혼용(combobox만 Base UI) | 의존성 두 벌. 한 헤드리스 계층으로 통일 |
| 외부 의존이 컴포넌트마다 다름(vaul, cmdk, embla…) | 각 라이브러리의 유지보수 리스크를 그대로 떠안음 |

## 확인하지 못한 것

- 8개 스타일 각각의 시각 차이(공지에 이름만 있음)
- `shadcn eject` 명령의 정확한 동작
- Toast(2026-07 신규)와 Sonner의 관계(Tailwind v4 문서는 "Toast deprecated → Sonner", 2026-07 changelog에 "Toast" 재등장 — 상세 미확인)
- 신규 채팅 컴포넌트(Attachment, Bubble, Marker, Questionnaire, Trace 등)의 세부 기능
- components.json에 `iconLibrary` 필드 존재 여부(문서에 없음)
- GitHub 최신 릴리스 태그·날짜(Releases 탭에 표시 없음)
