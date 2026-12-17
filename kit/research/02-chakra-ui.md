# 02. Chakra UI v3 조사

- 확인한 날짜: 2026-12-16
- 라이선스: **MIT** ("MIT © Segun Adebayo", GitHub 저장소 / npm license 필드)

## 출처 URL

| 용도 | URL |
|---|---|
| 문서 색인 | https://chakra-ui.com/llms.txt |
| 컴포넌트 문서 전체(텍스트) | https://chakra-ui.com/llms-components.txt , https://chakra-ui.com/llms-full.txt |
| 테마 문서 | https://chakra-ui.com/llms-theming.txt |
| 차트 문서 | https://chakra-ui.com/llms-charts.txt |
| 사이트맵 | https://chakra-ui.com/sitemap.xml |
| 저장소 | https://github.com/chakra-ui/chakra-ui |
| 컴포넌트 소스 디렉터리 | https://github.com/chakra-ui/chakra-ui/tree/main/packages/react/src/components |
| npm | https://registry.npmjs.org/@chakra-ui/react/latest |

※ https://chakra-ui.com/docs/components 는 **404** 반환(개별 페이지는 `/docs/components/<이름>`).

## 버전

| 항목 | 값 | 근거 |
|---|---|---|
| `@chakra-ui/react` | **3.38.0** | npm `latest` |
| 헤드리스 의존 | `@ark-ui/react` **5.40.0** 고정 (Ark 최신은 5.40.3) | npm dependencies |
| 스타일 런타임 | Emotion (`@emotion/react` >=11 peer) | npm, 문서 "Styling roadmap" |
| React | >=18 | peerDependencies |
| Node | 20.x 이상 | 문서 |
| GitHub | 40.8k stars, 11,656 commits, 오픈 이슈 1·PR 11, Releases 탭 비어 있음 | 저장소 페이지 |

## 기반 구조

| 계층 | 역할 |
|---|---|
| **Zag.js** | 프레임워크 무관 상태 머신(로직·접근성) |
| **Ark UI** | Zag 머신을 React 헤드리스 컴포넌트로 감싼 것 |
| **Chakra UI** | Ark 위에 스타일 시스템(토큰·레시피)을 입힘. "Chakra에는 최소 코드만, 무거운 일은 Ark/Zag로" |
| 스타일 엔진 | 현재 Emotion 런타임. 장기 방향은 **Panda CSS식 제로 런타임**으로 단계적 전환(문서 명시) |
| CSP | Emotion이 `<style>`을 주입하므로 strict CSP면 nonce 필요(문서 명시) |
| 로직/접근성 버그 | Zag 저장소로 보내라고 안내 |

## 컴포넌트 전체 목록 (llms-components.txt 제목 + sitemap 교차 확인)

| 분류(조사자 분류) | 컴포넌트 |
|---|---|
| 레이아웃 | AbsoluteCenter, Bleed, Box, Center, Container, Flex, Float, Grid, Group, SimpleGrid, Stack, Wrap, Separator, Aspect Ratio, Splitter, Scroll Area |
| 타이포·콘텐츠 | Text, Heading, Blockquote, Code, Code Block, Em, Highlight, Mark, Kbd, Link, Link Overlay, List, Prose, Rich Text Editor(Tiptap 기반 스니펫) |
| 버튼·액션 | Button(ButtonGroup 포함), Icon Button, Close Button, Clipboard, Download Trigger, Action Bar, Segmented Control, (Toggle — 소스 디렉터리에만 존재) |
| 폼 | Field, Fieldset, Input(Input Group/Addon/Element), Textarea, Password Input, Pin Input, Number Input, Checkbox, Checkbox Card, Checkmark, Radio, Radio Card, Radiomark, Switch, Slider, Select, Select (Native), Combobox, Listbox, Tags Input, Editable, Rating, File Upload, Color Picker, Color Swatch, Date Picker, Date Input, Calendar |
| 내비게이션 | Breadcrumb, Pagination, Tabs, Steps, Navigation Menu, Menu(ContextTrigger로 컨텍스트 메뉴), Skip Nav, Tour |
| 오버레이 | Dialog(alertdialog는 `role` 지정), Drawer, Popover, Hover Card, Tooltip, Toggle Tip, Floating Panel, Overlay Manager, Command, Toast |
| 데이터 표시 | Avatar, Badge, Tag, Card, Carousel, Data List, Stat, Table, Timeline, Tree View, Image, Icon, QR Code, Marquee, Accordion, Collapsible |
| 피드백 | Alert, Progress, Progress Circle, Spinner(+Loader), Skeleton, Empty State, Status |
| 유틸리티 | Portal, Presence, Show, For, Client Only, Visually Hidden, Focus Trap(소스), Format Byte, Format Number, Locale Provider, Environment Provider, Theme |
| 차트(`@chakra-ui/charts`, recharts 기반) | Area/Bar/Donut/Line/Pie/Radar/Scatter Chart, Bar List, Bar Segment, Sparkline, Legend, Axis, Cartesian Grid, Tooltip, `useChart` |
| 개념 문서 | Animation, Color Mode, Composition, Server Components, Testing |

## 토큰·레시피·테마 구조

| 개념 | 요약 |
|---|---|
| 시스템 생성 | `defineConfig`로 설정 → `createSystem(defaultConfig, config)` → `ChakraProvider value={system}` |
| 설정 옵션 | `cssVarsRoot`, `cssVarsPrefix`, `globalCss`, `preflight`, `conditions`, `strictTokens`, `theme` |
| theme 하위 | `breakpoints`, `keyframes`, `tokens`, `semanticTokens`, `textStyles`, `layerStyles`, `animationStyles`, `recipes`, `slotRecipes` |
| 시작점 | `defaultBaseConfig`(토큰·레시피 없음) / `defaultConfig`(전체) |
| **tokens** | `{ value, description }` 객체. 카테고리: colors, gradients, sizes, spacing, fonts, fontSizes, fontWeights, lineHeights, radii, borders, shadows, easings, durations, animations, aspectRatios, zIndex 등. 팔레트 gray~pink, 50~950 단계. 참조는 `{colors.red.300}`, 기본값은 `DEFAULT` 키 |
| **semanticTokens** | 항상 CSS 변수로 해석. 기본 그룹: `bg`(subtle/muted/emphasized/inverted/panel + error/warning/success/info), `fg`(muted/subtle/inverted + 상태), `border`(muted/subtle/emphasized/inverted + 상태), shadows xs~2xl/inner/inset |
| **팔레트 시맨틱(colorPalette)** | 사용자 팔레트마다 `solid`, `contrast`, `fg`, `muted`, `subtle`, `emphasized`, `focusRing` 7개 정의 → `colorPalette="brand"` 한 prop으로 컴포넌트 색 일괄 교체 |
| 조건값 | `{ base: ..., _dark: ... }` |
| **recipe** | `defineRecipe({ base, variants, compoundVariants, defaultVariants })`. `useRecipe`/`chakra()` 팩토리로 사용. compoundVariants는 반응형 값 미지원 |
| **slot recipe** | `defineSlotRecipe({ slots, className, base, variants... })` → 여러 부품(root/label/control…)을 한 레시피로. `${className}__${slot}` 클래스. `createSlotRecipeContext`의 `withProvider`/`withContext`로 복합 컴포넌트 제작. `unstyled` prop으로 스타일 제거 |
| 기타 | layerStyles, textStyles, animationStyles, 기본 duration fastest(50ms)~slowest(500ms), breakpoints sm/md/lg/xl/2xl |
| CLI | `@chakra-ui/cli`: `typegen`(테마 타입 생성), `eject`(기본 토큰·레시피를 폴더로 꺼냄), `snippet add [이름|--all]` |

## 컬러 모드

| 항목 | 내용 |
|---|---|
| 구현 | **next-themes** 사용. v2의 `ColorModeProvider`/`useColorMode`/`useColorModeValue`는 코어에서 제거 → 스니펫 `components/ui/color-mode`가 next-themes를 감싼 동명 API 제공 |
| Provider | 스니펫 `components/ui/provider` = `ChakraProvider` + next-themes `ThemeProvider`(`attribute="class"`) |
| 토큰 전환 | 시맨틱 토큰의 `_dark` 조건으로 값 교체 |

## 배포 방식

| 방식 | 내용 |
|---|---|
| npm 패키지 | `@chakra-ui/react` + `@emotion/react` (코어 컴포넌트·스타일 시스템) |
| **스니펫(복사형)** | `npx @chakra-ui/cli snippet add <이름>` → `components/ui/`에 조합 컴포넌트 소스 복사(provider, color-mode, toaster, password-input, rich-text-editor 등). shadcn식 복사 배포를 부분 도입 |
| 차트 | 별도 패키지 `@chakra-ui/charts` (recharts) |

## 5812 UI KIT이 배울 점

| 배울 점 | 이유 |
|---|---|
| **colorPalette 7-토큰 규약**(solid/contrast/fg/muted/subtle/emphasized/focusRing) | 브랜드색 1개만 정의하면 모든 컴포넌트가 따라옴. Tailwind CSS 변수로도 그대로 구현 가능 |
| 시맨틱 토큰 그룹 `bg/fg/border` + 상태 4종 | 이름이 짧고 예측 가능 |
| slot recipe 개념 | 다부품 컴포넌트 변형을 한 곳에 정의 → Tailwind에선 `tailwind-variants`의 slots 또는 cva 객체로 대응 가능 |
| 접근성 로직을 상태 머신 계층(Zag)으로 분리 | 스타일 계층과 로직 계층의 책임 분리가 명확 |
| 코어 npm + 조합 컴포넌트 스니펫 복사의 혼합 | "자주 고치는 것은 복사, 안 고치는 로직은 패키지"라는 구분 |
| 레이아웃 프리미티브 풍부(Stack, Grid, Center, Float, Bleed) | 페이지 조립 속도 |

## 피할 점

| 피할 점 | 이유 |
|---|---|
| 런타임 CSS-in-JS(Emotion) | RSC·CSP·성능 부담. Chakra 스스로 제로 런타임으로 이동 중 |
| 스타일 props 중심 API(`<Box p={4} bg="...">`) | Tailwind 클래스 방식과 충돌, 학습 이중화 |
| `@ark-ui/react` 정확 버전 고정 | 헤드리스 패치가 Chakra 릴리스에 묶임 |
| 120개 가까운 표면적 | 유지 범위가 과도. 5812는 핵심 세트부터 |

## 확인하지 못한 것

- Chakra 공식 컴포넌트 분류(카테고리명) — 위 분류는 조사자 임의 분류
- Toggle의 공개 문서 여부(소스 디렉터리에만 있고 docs 제목엔 없음), Calendar는 반대로 docs에만 있고 소스 디렉터리명엔 없음(다른 경로일 수 있음)
- v4 계획·제로 런타임 전환 일정
- GitHub 최신 릴리스 태그·날짜
