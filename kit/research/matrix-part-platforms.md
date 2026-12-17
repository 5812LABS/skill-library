# 부품 매트릭스 — 플랫폼 가이드별 컴포넌트 대응표

- 확인한 날짜: 2026-12-16
- 출처 / 라이선스
  - Material 3: https://m3.material.io/components (컴포넌트 목록 36개 + 왼쪽 메뉴의 Scroll fields). Apache 2.0 또는 CC BY 4.0. 상세 `04-material-3.md`
  - Apple HIG: https://developer.apple.com/design/human-interface-guidelines/components (8개 묶음) + 일부 컴포넌트·패턴 본문. © Apple, 이용 약관상 복제 불가 → 이름만 표기. 상세 `05-apple-hig.md`
  - WAI-ARIA APG: https://www.w3.org/WAI/ARIA/apg/patterns/ (30개 패턴) + Button·Combobox·Dialog 패턴 본문의 예제 이름. W3C(permissive license / Document License). 상세 `09-a11y-and-mobile-web.md`
- 셀 표기: 해당 출처 자체 이름 / `—` = 확인한 목록에 없음 / `?` = 확인 못 함. 괄호 안은 조사자 메모(어느 페이지 안의 절인지 등).

| 표준 부품 | Material 3 | Apple HIG | WAI-ARIA APG |
|---|---|---|---|
| Button | Buttons | Buttons | Button |
| IconButton | Icon buttons | ? (Buttons 안 기호 버튼 여부 미확인) | — (Button 패턴으로 처리) |
| ButtonGroup | Button groups | — | — |
| Toggle | — (Icon buttons·Button groups의 토글 동작 여부 미확인) | Toggles (버튼형 토글) | Button (toggle button, `aria-pressed`) |
| ToggleGroup/SegmentedControl | Segmented buttons | Segmented controls | — |
| FAB | Floating action buttons (FABs), Extended FABs | — | — |
| Link | — | — (색 역할 `link`만 있음) | Link |
| TextField/Input | Text fields | Text fields | — |
| Textarea | — (Text fields 여러 줄 여부 미확인) | Text views | — |
| Select | — (Menus로 처리하는지 미확인) | Pop-up buttons, Pickers | Combobox (Select-Only Combobox 예제), Listbox |
| Combobox/Autocomplete | ? (Compose 토큰엔 Autocomplete, 가이드 페이지 미확인) | Combo boxes (macOS) | Combobox |
| Checkbox | Checkbox | Toggles (checkbox 스타일, macOS) | Checkbox |
| RadioGroup | Radio button | Toggles (radio buttons, macOS) | Radio Group |
| Switch | Switch | Toggles (switch 스타일) | Switch |
| Slider | Sliders | Sliders | Slider, Slider (Multi-Thumb) |
| NumberInput(Stepper) | Scroll fields (단위 값 굴려 고르기, Expressive 신규) | Steppers | Spinbutton |
| PinInput/OTP | — | Digit entry views | — |
| DatePicker | Date pickers | Pickers (date picker: compact·inline·wheels) | — (Combobox·Dialog의 Date Picker 예제만 있음) |
| TimePicker | Time pickers | Pickers | — |
| ColorPicker | — | Color wells | — |
| FileUpload | — | — (Image wells는 macOS 이미지 드롭용) | — |
| SearchField | Search | Search fields | — (Landmarks의 search 영역은 있음) |
| Tabs | Tabs | Tab views (macOS), Segmented controls | Tabs |
| Breadcrumb | — | Path controls (macOS) | Breadcrumb |
| Pagination | — | — | — |
| DropdownMenu | Menus | Menus, Pull-down buttons | Menu Button, Menu and Menubar |
| ContextMenu | ? (Menus 안 여부 미확인) | Context menus | — (Menu 패턴으로 처리) |
| Sidebar | Navigation drawer | Sidebars | — (Landmarks의 navigation) |
| BottomNavigation(TabBar) | Navigation bar | Tab bars | — |
| NavigationRail | Navigation rail | — | — |
| Drawer/Sheet | Bottom sheets, Side sheets, Navigation drawer | Sheets, Panels (macOS) | — (Dialog (Modal)로 처리) |
| Steps/Stepper | — | — | — |
| Toolbar/AppBar | App bars, Toolbars | Toolbars, The menu bar (macOS) | Toolbar |
| Dialog/Modal | Dialogs | Sheets (모달 표시), Windows | Dialog (Modal) |
| AlertDialog | Dialogs | Alerts, Action sheets | Alert and Message Dialogs |
| Popover | — | Popovers | — |
| Tooltip | Tooltips (plain / rich) | ? (Offering help 패턴 안 tooltip/help tag, 주로 Mac) | Tooltip |
| Card | Cards | — | — |
| Accordion | ? (Figma 키트에 accordion list item 언급, 가이드 페이지 없음) | Disclosure controls | Accordion, Disclosure (Show/Hide) |
| Separator | Divider | — | — (Window Splitter는 조절형 분할선) |
| Carousel | Carousel | — | Carousel |
| Avatar | — | — | — |
| Badge | Badges | — | — |
| Tag/Chip | Chips | Token fields | — |
| Table | — | Lists and tables | Table, Grid, Treegrid |
| List | Lists | Lists and tables, Collections | Listbox, Feed |
| Progress | Progress indicators (linear) | Progress indicators (bar) | — (Meter는 진행률이 아닌 측정값) |
| ProgressCircle(ActivityIndicator) | Progress indicators (circular), Loading indicator | Progress indicators (spinning) | — |
| Skeleton | — | — | — |
| Toast/Snackbar | Snackbar | — | Alert (역할만) |
| Alert/Banner | ? (고도 표에 Banner 언급, 컴포넌트 페이지 없음) | — (시스템 Notifications는 별개) | Alert |
| PageControl(dots) | — | Page controls | — (Carousel 패턴의 탭형 선택기) |
| Pull-to-refresh | ? | Refresh content controls (Progress indicators 안) | — |
| Swipe actions | — | ? (Gestures 표의 "Swipe: 동작 드러내기"만 확인) | — |
| Share sheet | — | Activity views | — |
| Search scope bar | — | Scope bars (Search fields 안) | — |

## 추가 행 (위 목록에 없는 것)

| 부품 | Material 3 | Apple HIG | WAI-ARIA APG |
|---|---|---|---|
| SplitButton | Split buttons | Pull-down buttons(비슷한 역할, 조사자 판단) | — |
| FAB menu / Speed dial | FAB menu | — | — |
| Action sheet | — (Compact에서 Bottom sheet 권장) | Action sheets | — |
| Disclosure (단일 펼침) | — | Disclosure controls | Disclosure (Show/Hide) |
| TreeView / OutlineView | — | Outline views, Column views (macOS) | Tree View, Treegrid |
| Splitter / SplitView | — | Split views | Window Splitter |
| Meter / Gauge | — | Gauges, Activity rings | Meter |
| Rating | — | Rating indicators | — |
| Label | — | Labels | — |
| Feed (무한 스크롤 목록) | — | — | Feed |
| Landmarks (페이지 영역) | — | — | Landmarks |
| Image / Media view | — | Image views, Web views, Charts | — |
| Edit menu (텍스트 선택 메뉴) | — | Edit menus | — |
| Scroll view | — | Scroll views | — |
| Virtual keyboard | — | Virtual keyboards | — |
| Status bar / Notifications / Widgets | — | Status bars, Notifications, Widgets, Live Activities 등 System experiences 10개 | — |
| Ornament (visionOS) | — | Ornaments | — |
| Lockup / Box | — | Lockups, Boxes | — |

## 확인하지 못한 것

- M3: Select·Combobox·ContextMenu·Toggle을 어느 컴포넌트에서 다루는지(Menus, Text fields, Icon buttons 각 상세 페이지를 열지 않음). Accordion·Banner·Pull-to-refresh 가이드 페이지 존재 여부.
- Apple: 아이콘 전용 버튼 지침 위치, 리스트 스와이프 동작 지침 위치, iOS의 tooltip 대응 여부.
- APG: 각 패턴 예제 목록 전체(Button·Combobox·Dialog·Listbox 페이지만 확인).
- 셀 이름이 같아도 동작 범위(예: Apple Sheets vs M3 Bottom sheets)가 같은지는 비교하지 않음.
