# 03. Astryx 조사

- 확인한 날짜: 2026-12-16
- 정체: **Meta가 공개한 오픈소스 디자인 시스템**. "fully customizable and agent ready", React 19+ 와 **StyleX** 기반. llms.txt에 따르면 Meta 내부에서 8년간 쓰였고 13,000개 이상 앱에 사용 중. 홈페이지에 "Currently in Beta" 표기.
- 라이선스: **MIT** (GitHub `meta/astryx` 저장소 표기, npm `@astryxdesign/core`·`cli`·`theme-neutral` license 필드 모두 MIT). 사이트 이용 약관은 https://opensource.fb.com/legal/terms (사이트 푸터 "©2026 Meta Platforms, Inc.")

## 출처 URL

| 용도 | URL |
|---|---|
| 홈 | https://astryx.atmeta.com/ |
| 에이전트용 안내 | https://astryx.atmeta.com/llms.txt |
| 사이트맵(컴포넌트 312개 URL, docs 37개) | https://astryx.atmeta.com/sitemap.xml |
| 시작하기 | https://astryx.atmeta.com/docs/getting-started |
| 설계 원칙 | https://astryx.atmeta.com/docs/principles |
| 토큰 | https://astryx.atmeta.com/docs/tokens |
| 테마 | https://astryx.atmeta.com/docs/theme |
| 타 스타일 라이브러리 연동 | https://astryx.atmeta.com/docs/styling-libraries |
| 컴포넌트 목록 | https://astryx.atmeta.com/components |
| 변경 이력 | https://astryx.atmeta.com/changelog |
| 저장소 | https://github.com/meta/astryx |
| npm | https://registry.npmjs.org/@astryxdesign/core 등 |

※ robots.txt가 `/shadcn/`와 `/playground/preview`를 크롤링 금지로 지정 → `/shadcn/` 경로는 열지 않음(존재 이유 미확인).

## 버전

| 항목 | 값 | 근거 |
|---|---|---|
| `@astryxdesign/core`, `cli`, `theme-neutral` | **0.7.26** (latest), 0.7.27-canary 존재 | npm dist-tags |
| npm 최초 공개 | 2026-06-24 | npm time.created |
| 최근 수정 | 2026-12-16 | npm time.modified |
| changelog 최신 5건 | 0.7.22 ~ 0.7.26 (날짜 표기 없음) | /changelog |
| 상태 | Beta, 1.0 전 | 홈 |
| GitHub | 36.4k stars, 2.8k forks, Releases 비어 있음 | 저장소 페이지 |

## 패키지 구성

| 패키지 | 역할 |
|---|---|
| `@astryxdesign/core` | 컴포넌트·테마 시스템·유틸. peer: react/react-dom >=19, `@stylexjs/stylex` ^0.19. 런타임 의존은 `intl-messageformat` 하나 → **외부 헤드리스 라이브러리 없이 자체 구현** |
| `@astryxdesign/cli` | 컴포넌트 문서 조회·템플릿·스캐폴딩·테마·코드모드 (`search`, `docs`, `component <Name>`, `component --list`, `init`, `upgrade`, `theme add/use/remove/build/eject`) |
| `@astryxdesign/build` | StyleX 소스 빌드 플러그인 |
| `@astryxdesign/theme-*` | neutral, butter, chocolate, gothic(다크 전용), matcha, stone, y2k (7종). theme-neutral은 `lucide-react` 의존 |
| `@astryxdesign/richtext` | 리치 텍스트 |
| `@astryxdesign/charts`, `@astryxdesign/vega` | canary 태그로만 공개 |

배포 방식: **npm 패키지 import 방식**(shadcn식 복사 아님). 단 테마는 `theme eject`로 소스를 프로젝트에 복사해 독립 포크 가능. 문서 전체를 CLI로 에이전트가 읽게 하는 것이 핵심 차별점.

## 컴포넌트 목록 (/components 페이지 11개 분류, 훅 제외)

| 분류 | 컴포넌트 |
|---|---|
| Action | Button, Button Group, Dropdown Menu, Icon Button, Link, More Menu, Segmented Control, Toggle Button, Toggle Button Group, Toolbar |
| Chat | Chat Composer, Chat Layout, Chat Message, Chat Message Metadata, Chat System Message, Chat Tool Calls, Comment Pin |
| Container | Card, Carousel, Clickable Card, Collapsible, Selectable Card |
| Content | Avatar, Avatar Group, Blockquote, Citation, Code, Code Block, Empty State, Heading, Icon, Kbd, Markdown, Markdown Plugin Node Renderer, Text, Thumbnail, Timer, Timestamp, Token, Rich Text View |
| Feedback & Status | Badge, Banner, Info Tip, Progress Bar, Skeleton, Spinner, Status Dot |
| Form Controls | Calendar, Checkbox Input, Complex Selector, Date Input, Date Range Input, Date Time Input, Field, File Input, Input Clear Button, List Input, Multi Selector, Number Input, Power Search(+Filter Editor, Token), Radio List, Selectable Card Group, Selector, Slider, Switch, Text Area, Text Input, Time Input, Tokenizer, Transfer List(+Selector), Typeahead(+Item), Rich Text Editor(+Auto-Link Plugin, Toolbar) |
| Layout | App Shell, Aspect Ratio, Divider, Form Layout, Grid, Layout, Resize Handle, Scrollable Area, Section, Stack |
| Navigation | Breadcrumbs, Outline, Pagination, Side Nav, Stepper, Tab List, Top Nav, Top Nav Mega Menu(+Featured Card), Top Nav Menu |
| Overlay | Bottom Sheet, Bottom Sheet Switcher(Deprecated), Command Palette, Dialog, Drawer, Hover Card, Lightbox, Overlay, Popover, Toast, Tooltip |
| Table & List | List, Metadata List, Overflow List, Table, Table Selection Toolbar, Tree List |
| Utility | VisuallyHidden |

사이트맵에만 보이는 추가 항목: AlertDialog, ContextMenu(+Item), MobileNav(+Toggle), HStack/VStack/Center/GridSpan/StackItem, Layout Header/Content/Footer/Panel, Item, InputGroup, FieldLabel/FieldStatus, CheckboxList, CollapsibleGroup, 각종 Indicator, Theme/MediaTheme/SyntaxTheme, InternationalizationProvider/LayerProvider/LinkProvider 등.
훅·유틸 다수: useFocusTrap, useClipboard, useHotkeys, useAnnounce, useScrollLock, useListFocus/useGridFocus/useTreeFocus, useTypeahead, useCombobox, useLongPress, useMediaQuery, useTheme, Table용 useTable*(정렬·필터·가상화·트리·고정열·열 크기 조절 등 20여 개), 애니메이션 `createAnimator`/`createSwipe`/`createDragToSnapPoints` 등.

## 설계 원칙 (/docs/principles 요약)

| 구분 | 내용 |
|---|---|
| 철학 | 프리미티브보다 컴포넌트 우선 / 하드코딩 값보다 시맨틱 토큰 / 테마에 무관한 앱 코드 / 내부 프리미티브까지 전부 공개(open internals) |
| 규칙 1 | 컴포넌트가 커버하면 무조건 컴포넌트 사용 |
| 규칙 2 | 페이지는 **프레임 먼저**: 셸을 고르고 영역 예산을 잡은 뒤 내용 작성 |
| 규칙 3 | 밀도 높은 데이터는 행(Table/List/Item)으로, Card는 위젯·개별 항목에만, 설정 묶음은 Section |
| 규칙 4 | 커스텀 스타일은 StyleX 또는 Tailwind |
| 규칙 5·6 | 시맨틱 토큰, 색은 CSS 커스텀 프로퍼티로 |
| 규칙 7 | 폼 입력은 controlled(value+onChange) |
| 규칙 8 | 링크는 `useLinkComponent` + `LinkProvider`로 라우터 교체 가능하게 |
| 안티패턴 | 원시 요소 인라인 스타일, 하드코딩 색·간격, 하드코딩 `<a>`, 모든 걸 Card로 감싸기, **Badge를 장식으로 쓰기**(개수·열거 상태 전용, 상태 표시는 StatusDot/Token), 문서에 없는 prop 지어내기 |

## 토큰·테마

| 항목 | 내용 |
|---|---|
| 카테고리 | Color, Data Visualization, Syntax, Spacing, Size, Border, Focus, Radius, Shadow, Duration, Easing, Font Family, Font Size, Font Weight, Type Scale |
| 명명 | `--{카테고리}-{역할}-{변형/단계}`: `--color-background-surface`, `--color-text-secondary`, `--color-accent`, `--color-on-accent`, `--color-success-muted`, `--color-data-categorical-blue`, `--color-data-blue-5`, `--spacing-4`, `--spacing-0-5`, `--size-element-md`, `--radius-container`, `--radius-full`, `--shadow-low/med`, `--duration-fast`, `--ease-standard`, `--font-size-base`, `--text-heading-1-size` |
| 스케일 | spacing 0~12(반·사분 단계), font-size 4xs~5xl(base 14px), 데이터 램프 1~5 |
| 라이트/다크 | 색 토큰이 CSS `light-dark()`로 자동 전환. 비색상 토큰은 단일값 |
| 테마 적용 | `<Theme theme mode>` — mode는 `'system'`(기본)/`'light'`/`'dark'`. SSR 첫 페인트용 `<html data-theme="dark">` |
| 테마 제작 | `defineTheme({ extends: base, ... })`로 일부만 덮어쓰기, 결과는 평탄화되어 base CSS에 비의존. `theme eject`로 소스 포크 |
| Tailwind 연동 | `@astryxdesign/core/tailwind-theme.css` 브리지 → `bg-surface`, `text-primary` 같은 클래스가 테마를 따름(단 `rounded-lg`, `shadow-md` 등 기본값도 덮어씀). cascade layer 순서 `reset, theme, base, astryx-base, astryx-theme, components, utilities`를 `@import "tailwindcss"` 위에 선언해야 함 |
| 스타일 덮어쓰기 | StyleX는 `xstyle`, 그 외는 `className` |

## 5812 UI KIT이 배울 점

| 배울 점 | 이유 |
|---|---|
| **에이전트 우선 문서**(llms.txt + CLI `component <Name>`로 props·변형·예시 조회) | 5812는 AI 작업 비중이 큼. 컴포넌트마다 기계가 읽는 사양 파일을 두는 근거 |
| 원칙을 "규칙 + 안티패턴" 목록으로 명문화 | 사람·에이전트 모두 검수 기준으로 사용 가능 |
| "밀도 높은 데이터는 행으로, Card 남용 금지", "Badge는 장식 금지" | 구체적이고 검증 가능한 UI 규칙 |
| `--color-on-accent` 같은 on-색 토큰, 데이터 시각화 전용 램프 | 차트·대비 관리 |
| `light-dark()` CSS 함수로 다크 모드 | 토큰 한 줄에 두 값, `.dark` 재정의 블록 불필요 |
| `LinkProvider`로 라우터 주입 | Next/React Router 어디서나 동작 |
| 테이블 기능을 훅 묶음으로 분리 | DataTable을 거대 컴포넌트 하나로 만들지 않는 구조 |
| cascade layer 순서 명시 | Tailwind와 공존할 때 우선순위 사고 방지 |

## 피할 점

| 피할 점 | 이유 |
|---|---|
| StyleX 필수 + 빌드 플러그인 | 5812는 Tailwind 단일 스택 목표. 툴체인 추가 부담 |
| React 19 이상만 지원 | 5812도 19를 기준으로 하되 18 호환 여부는 별도 판단 |
| npm 패키지 배포(소스 미소유) | 5812의 복사 배포 원칙과 다름 |
| Tailwind 브리지가 기본 유틸(`rounded-lg` 등)을 덮어씀 | 기존 앱 파손 위험 — 5812는 새 이름 공간 사용 권장 |
| 0.x 베타, 300여 개 표면적 | API 변동 가능성 높음. 참고용으로만 |

## 확인한 것 / 확인하지 못한 것

| 확인함 | 확인하지 못함 |
|---|---|
| 제작사(Meta), 라이선스(MIT), npm 버전, 패키지 구성, 컴포넌트·훅 목록(사이트맵·목록 페이지), 원칙, 토큰 명명, 테마·다크 모드 방식, Tailwind 연동 방식 | 내부 접근성 구현 방식(자체 구현이라는 것은 의존성으로 추정, 문서 근거 미확인) |
| changelog 최근 5건 내용 | 각 changelog 날짜, GitHub 저장소 생성일 |
| | robots 금지 경로 `/shadcn/`의 용도(열지 않음) |
| | Accordion 전용 컴포넌트 존재 여부(CollapsibleGroup이 해당하는지 미확인), MobileNav가 하단 탭바인지 여부 |
| | 차트 패키지(canary)의 컴포넌트 목록 |
