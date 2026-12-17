# 10. 헤드리스 계층 비교 — Base UI / React Aria Components / Radix Primitives

- 확인한 날짜: 2026-12-16
- 목적: Combobox, Menu, Popover, Dialog 같은 복잡한 위젯의 접근성·상호작용 로직을 맡길 계층 선택

## 출처 URL

| 라이브러리 | URL |
|---|---|
| Base UI | https://base-ui.com/llms.txt , https://base-ui.com/react/overview/about , https://base-ui.com/react/handbook/styling , https://registry.npmjs.org/@base-ui/react |
| React Aria | https://react-aria.adobe.com/ (구 https://react-spectrum.adobe.com/react-aria/ 에서 301 이동), https://react-aria.adobe.com/llms.txt , https://react-aria.adobe.com/styling , https://registry.npmjs.org/react-aria-components |
| Radix | https://github.com/radix-ui/primitives , https://registry.npmjs.org/radix-ui , https://registry.npmjs.org/@radix-ui/react-dialog |
| 참고(Ark UI) | https://registry.npmjs.org/@ark-ui/react |

## 기본 정보

| 항목 | Base UI | React Aria Components | Radix Primitives |
|---|---|---|---|
| 패키지 | `@base-ui/react` (구 `@base-ui-components/react`는 "renamed" deprecated) | `react-aria-components` (+ 훅 계층 `react-aria`, 상태 `react-stately`) | `radix-ui`(통합) 또는 `@radix-ui/react-*` 개별 |
| 최신 버전 | **1.9.0** (2026-10-09) | **1.23.0** (2026-12-02), `react-aria` 3.54.0 | `radix-ui` **1.8.4** (2026-12-07), `react-dialog` 1.3.4 |
| 라이선스 | MIT | **Apache-2.0** | MIT (© WorkOS) |
| 만든 곳 | 7인 팀, "Radix·Material UI·Floating UI 제작자들" (회사 명시 없음) | Adobe (React Spectrum 하위) | WorkOS ("Maintained by @workos") |
| React peer | 17 / 18 / 19 | 16.8 ~ 19 | 16.8 ~ 19 |
| 런타임 의존 수 | 5 (`@base-ui/utils`, `@floating-ui/react-dom`, `@floating-ui/utils`, `@babel/runtime`, `use-sync-external-store`), 선택 peer `date-fns` | 8 (`react-aria`, `react-stately`, `@internationalized/date·string` 등) | 통합 패키지 55개 하위 패키지, Dialog 하나에 14개 |
| 유지보수 신호 | 1.0~1.9 릴리스 노트, 2026-10 릴리스 | 1.0~1.23 릴리스 노트, 2026-12 릴리스 | 2026-12 릴리스, GitHub 19.8k stars, 오픈 이슈 139·PR 111 |
| shadcn/ui 관계 | **2026-07부터 shadcn 기본 베이스** | 2026-07부터 shadcn 1급 베이스(`--base aria`) | 계속 지원, "deprecated 아님" |

## 컴포넌트 커버리지 (공식 목록 기준)

| 라이브러리 | 목록 |
|---|---|
| Base UI (37 + 유틸 4) | Accordion, Alert Dialog, Autocomplete, Avatar, Button, Checkbox, Checkbox Group, Collapsible, Combobox, Context Menu, Dialog, Drawer, Field, Fieldset, Form, Input, Menu, Menubar, Meter, Navigation Menu, Number Field, OTP Field, Popover, Preview Card, Progress, Radio Group(Radio), Scroll Area, Select, Separator, Slider, Switch, Tabs, Toast, Toggle, Toggle Group, Toolbar, Tooltip / 유틸: CSP Provider, Direction Provider, mergeProps, useRender |
| React Aria (llms.txt) | Autocomplete, Breadcrumbs, Button, Calendar, Checkbox, CheckboxGroup, ComboBox, DatePicker, DateRangePicker, DateField, Disclosure, DisclosureGroup, DropZone, FileTrigger, FocusRing, FocusScope, Form, GridList, Group, Link, ListBox, Menu, Meter, Modal, NavigationTree, NumberField, Popover, PortalProvider, PreviewTrigger, ProgressBar, ProgressList, RadioGroup, RangeCalendar, SearchField, Select, Separator, Sheet, Slider, Switch, Table, Tabs, TagGroup, TextField, TimeField, Toast, ToggleButton, ToggleButtonGroup, TokenField, Toolbar, Tooltip, Tree, Virtualizer, VisuallyHidden, Wizard / 색: ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch, ColorSwatchPicker, ColorWheel / I18nProvider, Drag and Drop, 훅 70여 개 |
| Radix (`radix-ui` 하위 패키지) | Accessible Icon, Accordion, Alert Dialog, Aspect Ratio, Avatar, Checkbox, Collapsible, Context Menu, Dialog, Direction, Dropdown Menu, Form, Hover Card, Label, Menubar, Navigation Menu, One-Time Password Field, Password Toggle Field, Popover, Portal, Progress, Radio Group, Scroll Area, Select, Separator, Slider, Slot, Switch, Tabs, Toast, Toggle, Toggle Group, Toolbar, Tooltip, Visually Hidden (+ 내부: focus-scope, dismissable-layer, roving-focus, popper, presence 등) |

## 핵심 위젯 4종 대응

| 위젯 | Base UI | React Aria | Radix |
|---|---|---|---|
| Combobox | Combobox, Autocomplete | ComboBox, Autocomplete | **없음** (shadcn은 cmdk/Base UI로 우회) |
| Menu | Menu, Context Menu, Menubar | Menu(MenuTrigger, 서브메뉴), `useContextMenu` 훅 | Dropdown Menu, Context Menu, Menubar |
| Popover | Popover, Preview Card | Popover, PreviewTrigger | Popover, Hover Card |
| Dialog | Dialog, Alert Dialog, Drawer | Modal/Dialog, Sheet | Dialog, Alert Dialog |
| 날짜·시간 | 없음(내부 temporal 어댑터만 존재) | Calendar, RangeCalendar, DatePicker, DateRangePicker, DateField, TimeField | 없음 |
| 색 선택 | 없음 | ColorPicker 외 6종 | 없음 |
| 트리·그리드·가상화·DnD | 없음 | Tree, GridList, Table, Virtualizer, Drag and Drop | 없음 |

## 비교 축

| 축 | Base UI | React Aria | Radix |
|---|---|---|---|
| 접근성 범위 | WAI-ARIA 패턴 준수, 여러 스크린리더·기기 테스트를 "최우선"으로 명시 | 가장 넓음: 30개 이상 언어 번역, 국제화 날짜·숫자, 컬렉션·DnD 접근성, 컴포넌트별 테스트 가이드 | WAI-ARIA 패턴 기반 저수준 프리미티브 |
| 의존성 스타일 | 단일 패키지, 하위 경로 import(`@base-ui/react/dialog`), 의존 5개 | 3계층(hooks/stately/components), 국제화 패키지 동반 | 컴포넌트마다 별도 패키지(또는 통합 패키지), 의존 그래프 깊음 |
| Tailwind 친화도 | `className`에 문자열 또는 **상태 함수**, `data-*` 상태 속성(`data-checked`, `data-highlighted`…), 위치용 CSS 변수(`--anchor-width`, `--available-height`), Tailwind v4 예제 | 상태 `data-*` 속성 + `className`/`style`/children 렌더 함수, 기본 클래스 `react-aria-이름`, 공식 플러그인 `tailwindcss-react-aria-components`(v4 지원, `selected:` 같은 변형) | `data-state` 속성, `asChild` 합성 — shadcn 생태계로 검증됨 |
| 합성 방식 | `render` prop, `useRender`, `mergeProps` | 컨텍스트·슬롯(`slot="..."`), 훅으로 내려가기 가능 | `asChild` + `Slot` |
| 번들 체감 | 작음(공통 Floating UI만) | 큼(국제화·컬렉션 엔진 포함) | 중간(컴포넌트별 분리) |
| 라이선스 부담 | MIT | Apache-2.0(고지 의무 — NOTICE 포함 필요) | MIT |

## 권장안

**1차 헤드리스 계층: Base UI (`@base-ui/react`)**
- 이유: 핵심 4종(Combobox/Menu/Popover/Dialog)을 모두 갖추고, 단일 패키지·의존 5개·MIT, `className` 상태 함수와 `data-*`로 Tailwind에 가장 자연스럽게 붙으며, shadcn 기본 베이스라 레지스트리 호환 생태계와 같은 줄에 선다.

**보조 계층(선택): React Aria — 날짜·색·트리 전용**
- Base UI에 없는 DatePicker/Calendar/TimeField/ColorPicker/Tree/DnD가 필요할 때만 해당 컴포넌트 파일에 한정해 사용. Apache-2.0 고지 처리 필요.

**Radix는 신규 채택 비권장**
- 활발히 유지되지만 Combobox가 없고, shadcn이 기본값을 Base UI로 옮겼음. 기존 Radix 기반 shadcn 코드를 흡수할 때만 참고.

## 5812 UI KIT이 배울 점 / 피할 점

| 배울 점 | 피할 점 |
|---|---|
| 상태를 `data-*` 속성으로 노출 → Tailwind 변형으로 스타일 | 헤드리스 계층을 여러 개 섞어 같은 위젯을 두 방식으로 제공 |
| 위치 계산은 CSS 변수로 노출(Base UI 방식) | 헤드리스 버전을 정확 고정해 패치가 늦게 반영(Chakra 사례) |
| React Aria의 국제화 날짜 모델을 날짜 컴포넌트 기준으로 | Radix 개별 패키지 다수 의존 그래프 |

## 확인하지 못한 것

- 각 라이브러리의 실제 번들 크기(KB) — 측정하지 않음(설치 금지)
- Base UI의 Calendar/DatePicker 공개 계획(peer `date-fns`와 내부 temporal 어댑터만 확인)
- React Aria `Sheet`, `Wizard`, `TokenField`, `NavigationTree`, `ProgressList`, `PreviewTrigger`의 안정성 등급(신규로 보이나 미확인)
- React Aria에 AlertDialog 전용 컴포넌트가 있는지(목록엔 없음, Dialog role 지정 방식인지 미확인)
- Radix GitHub 최근 커밋 날짜(페이지에 표시 없음, npm 배포는 2026-12-07)
