# 00 · 컴포넌트 전체 대조표 (합본)

생성: `research/tools/merge-matrix.mjs` 가 `matrix-part-libraries.md`(shadcn·Chakra·Astryx·Base UI·React Aria)와 `matrix-part-platforms.md`(Material 3·Apple HIG·WAI-ARIA APG)를 합쳤다. 확인 날짜 2026-12-16.

- 셀: 그 출처의 자체 이름 / `—` 없음 / `?` 확인 못 함 / 빈칸 = 그 표에서 다루지 않은 행
- **5812 KIT** 열: `✅ 이름` = 1차 코드에 있음 · `P0` 다음 차례(앱 출시에 필요) · `P1` 그다음 · `P2` 필요할 때 · `✕` 넣지 않음(이유)

| 표준 부품 | shadcn/ui | Chakra v3 | Astryx | Base UI | React Aria | Material 3 | Apple HIG | WAI-ARIA APG | **5812 KIT** |
|---|---|---|---|---|---|---|---|---|---|
| Button | Button | Button | Button | Button | Button | Buttons | Buttons | Button | ✅ Button |
| IconButton | ? (Button 크기 변형 여부 미확인) | Icon Button | IconButton | — | — | Icon buttons | ? (Buttons 안 기호 버튼 여부 미확인) | — (Button 패턴으로 처리) | ✅ IconButton |
| ButtonGroup | Button Group | ButtonGroup / Group | ButtonGroup | — | — (Group은 범용) | Button groups | — | — | P1 |
| Toggle | Toggle | Toggle (소스에만) | ToggleButton | Toggle | ToggleButton | — (Icon buttons·Button groups의 토글 동작 여부 미확인) | Toggles (버튼형 토글) | Button (toggle button, `aria-pressed`) | P1 |
| ToggleGroup/SegmentedControl | Toggle Group | Segmented Control | ToggleButtonGroup, SegmentedControl | Toggle Group | ToggleButtonGroup | Segmented buttons | Segmented controls | — | ✅ SegmentedControl |
| FAB | — | — | — | — | — | Floating action buttons (FABs), Extended FABs | — | — | ✕ (웹뷰 앱은 BottomNav·고정 CTA로) |
| Link | — | Link, Link Overlay | Link | — | Link | — | — (색 역할 `link`만 있음) | Link | P0 (Link) |
| CopyButton(Clipboard) | — | Clipboard | useClipboard (훅) | — | useClipboard (훅) |  |  |  | P2 |
| TextField/Input | Input, Input Group | Input, InputGroup | TextInput, InputGroup | Input | TextField | Text fields | Text fields | — | ✅ TextField |
| Textarea | Textarea | Textarea | TextArea | — | TextField (TextArea 요소) | — (Text fields 여러 줄 여부 미확인) | Text views | — | P0 |
| Select | Select | Select | Selector | Select | Select | — (Menus로 처리하는지 미확인) | Pop-up buttons, Pickers | Combobox (Select-Only Combobox 예제), Listbox | ✅ Select(기본 선택 상자) |
| NativeSelect | Native Select | Select (Native) | — | — | — |  |  |  | ✅ Select |
| Combobox/Autocomplete | Combobox | Combobox | Typeahead, ComplexSelector, MultiSelector | Combobox, Autocomplete | ComboBox, Autocomplete | ? (Compose 토큰엔 Autocomplete, 가이드 페이지 미확인) | Combo boxes (macOS) | Combobox | P0 (헤드리스 층) |
| Checkbox | Checkbox | Checkbox, Checkbox Card | CheckboxInput, CheckboxList | Checkbox, Checkbox Group | Checkbox, CheckboxGroup | Checkbox | Toggles (checkbox 스타일, macOS) | Checkbox | ✅ Checkbox |
| RadioGroup | Radio Group | Radio, Radio Card | RadioList | Radio Group | RadioGroup | Radio button | Toggles (radio buttons, macOS) | Radio Group | ✅ RadioCards |
| Switch | Switch | Switch | Switch | Switch | Switch | Switch | Toggles (switch 스타일) | Switch | ✅ Switch |
| Slider | Slider | Slider | Slider | Slider | Slider | Sliders | Sliders | Slider, Slider (Multi-Thumb) | P1 |
| NumberInput | — | Number Input | NumberInput | Number Field | NumberField | Scroll fields (단위 값 굴려 고르기, Expressive 신규) | Steppers | Spinbutton | P1 (Stepper) |
| PinInput/OTP | Input OTP | Pin Input | — | OTP Field | — | — | Digit entry views | — | ✅ OtpField |
| DatePicker | Date Picker | Date Picker, Date Input | DateInput, DateRangeInput, DateTimeInput | — | DatePicker, DateRangePicker, DateField | Date pickers | Pickers (date picker: compact·inline·wheels) | — (Combobox·Dialog의 Date Picker 예제만 있음) | P1 (헤드리스 층) |
| Calendar | Calendar | Calendar | Calendar | — | Calendar, RangeCalendar |  |  |  | P1 |
| TimePicker | — | — | TimeInput | — | TimeField | Time pickers | Pickers | — | P2 |
| ColorPicker | — | Color Picker | — | — | ColorPicker (+ColorArea/Field/Slider/Wheel) | — | Color wells | — | ✕ (필요 시 React Aria) |
| FileUpload | — (Attachment 용도 미확인) | File Upload | FileInput | — | DropZone, FileTrigger | — | — (Image wells는 macOS 이미지 드롭용) | — | P1 |
| Rating | — | Rating | — | — | — | — | Rating indicators | — | P2 |
| TagsInput | — | Tags Input | Tokenizer | — | TagGroup, TokenField |  |  |  | P2 |
| Field/Label/Form | Field, Label | Field, Fieldset | Field, FieldLabel, FormLayout | Field, Fieldset, Form | Form, TextField 내부 Label |  |  |  | ✅ Field |
| PasswordInput | — | Password Input (스니펫) | — | — | — |  |  |  | ✅ PasswordField |
| SearchField | — | — | PowerSearch (필터형 검색) | — | SearchField | Search | Search fields | — (Landmarks의 search 영역은 있음) | P0 |
| Tabs | Tabs | Tabs | TabList, Tab, TabMenu | Tabs | Tabs | Tabs | Tab views (macOS), Segmented controls | Tabs | ✅ Tabs |
| Breadcrumb | Breadcrumb | Breadcrumb | Breadcrumbs | — | Breadcrumbs | — | Path controls (macOS) | Breadcrumb | P1 |
| Pagination | Pagination | Pagination | Pagination | — | — | — | — | — | P1 |
| NavigationMenu | Navigation Menu | Navigation Menu | TopNav, TopNavMegaMenu | Navigation Menu | — |  |  |  | P2 |
| Menubar | Menubar | — | — | Menubar | — |  |  |  | ✕ |
| DropdownMenu | Dropdown Menu | Menu | DropdownMenu, MoreMenu | Menu | Menu | Menus | Menus, Pull-down buttons | Menu Button, Menu and Menubar | P0 (헤드리스 층) |
| ContextMenu | Context Menu | Menu (ContextTrigger) | ContextMenu | Context Menu | useContextMenu (훅) | ? (Menus 안 여부 미확인) | Context menus | — (Menu 패턴으로 처리) | P2 |
| Sidebar | Sidebar | — | SideNav | — | — | Navigation drawer | Sidebars | — (Landmarks의 navigation) | P1 |
| BottomNavigation | — | — | ? (MobileNav 형태 미확인) | — | — | Navigation bar | Tab bars | — | ✅ BottomNav |
| NavigationRail | — | — | ? (SideNav 접힘 모드 여부 미확인) | — | — | Navigation rail | — | — | P2 |
| Drawer/Sheet | Drawer, Sheet | Drawer | Drawer, BottomSheet | Drawer | Sheet | Bottom sheets, Side sheets, Navigation drawer | Sheets, Panels (macOS) | — (Dialog (Modal)로 처리) | ✅ Sheet |
| Steps/Stepper | — | Steps | Stepper | — | Wizard (상세 미확인) | — | — | — | P1 |
| Command(Palette) | Command | Command | CommandPalette | — | — (Autocomplete 조합 예시만) |  |  |  | P2 |
| Toolbar/AppBar | — | Action Bar (떠 있는 액션 바) | Toolbar, AppShell | Toolbar | Toolbar | App bars, Toolbars | Toolbars, The menu bar (macOS) | Toolbar | ✅ TopBar |
| Dialog/Modal | Dialog | Dialog | Dialog | Dialog | Modal (+Dialog) | Dialogs | Sheets (모달 표시), Windows | Dialog (Modal) | ✅ Dialog |
| AlertDialog | Alert Dialog | Dialog (role=alertdialog) | AlertDialog | Alert Dialog | ? | Dialogs | Alerts, Action sheets | Alert and Message Dialogs | ✅ Dialog role=alertdialog |
| Popover | Popover | Popover | Popover | Popover | Popover | — | Popovers | — | P0 (헤드리스 층) |
| Tooltip | Tooltip | Tooltip, Toggle Tip | Tooltip, InfoTip | Tooltip | Tooltip | Tooltips (plain / rich) | ? (Offering help 패턴 안 tooltip/help tag, 주로 Mac) | Tooltip | P0 |
| HoverCard | Hover Card | Hover Card | HoverCard | Preview Card | PreviewTrigger (? 동일 개념 미확인) |  |  |  | ✕ |
| Card | Card | Card | Card, ClickableCard, SelectableCard | — | — | Cards | — | — | ✅ Card |
| Accordion | Accordion | Accordion | ? (CollapsibleGroup 해당 여부 미확인) | Accordion | DisclosureGroup | ? (Figma 키트에 accordion list item 언급, 가이드 페이지 없음) | Disclosure controls | Accordion, Disclosure (Show/Hide) | P0 |
| Collapsible | Collapsible | Collapsible | Collapsible | Collapsible | Disclosure |  |  |  | P0 (Accordion 과 같이) |
| Separator | Separator | Separator | Divider | Separator | Separator | Divider | — | — (Window Splitter는 조절형 분할선) | ✅ Divider |
| ScrollArea | Scroll Area | Scroll Area | ScrollableArea | Scroll Area | — |  |  |  | ✕ (기본 스크롤) |
| Resizable | Resizable | Splitter | ResizeHandle, useResizable | — | — |  |  |  | ✕ |
| Carousel | Carousel | Carousel | Carousel | — | — | Carousel | — | Carousel | P1 (Onboarding 에서 추출) |
| AspectRatio | Aspect Ratio | Aspect Ratio | AspectRatio | — | — |  |  |  | ✕ (CSS aspect-ratio) |
| Avatar | Avatar | Avatar | Avatar, AvatarGroup | Avatar | — | — | — | — | ✅ Avatar |
| Badge | Badge | Badge | Badge | — | — | Badges | — | — | ✅ Badge |
| Tag/Chip | — | Tag | Token | — | TagGroup | Chips | Token fields | — | P0 |
| Table | Table | Table | Table | — | Table | — | Lists and tables | Table, Grid, Treegrid | P0 |
| DataTable | Data Table | — | Table + useTable* 훅 묶음 | — | Table (+Virtualizer) |  |  |  | P1 |
| List | Item | List, Data List | List, ListItem, Item, MetadataList | — | GridList, ListBox | Lists | Lists and tables, Collections | Listbox, Feed | ✅ ListGroup·ListItem |
| Image | — | Image | Thumbnail, Lightbox | — | — |  |  |  | P2 |
| Icon | — | Icon | Icon | — | — |  |  |  | lucide-react 사용 |
| Kbd | Kbd | Kbd | Kbd | — | — |  |  |  | P2 |
| Code | Code Block | Code, Code Block | Code, CodeBlock | — | — |  |  |  | P2 |
| Stat | — | Stat | — | — | — |  |  |  | ✅ Stat |
| Timeline | — | Timeline | — | — | — |  |  |  | P2 |
| TreeView | — | Tree View | TreeList | — | Tree |  |  |  | P2 |
| Chart | Chart (recharts) | Charts 패키지(Area/Bar/Line/Pie…) | ? (`@astryxdesign/charts` canary만) | — | — |  |  |  | P2 (dataviz 규칙 별도) |
| QRCode | — | QR Code | — | — | — |  |  |  | ✕ |
| Marquee | — | Marquee | — | — | — |  |  |  | ✕ (장식) |
| Alert/Banner | Alert | Alert | Banner | — | — | ? (고도 표에 Banner 언급, 컴포넌트 페이지 없음) | — (시스템 Notifications는 별개) | Alert | ✅ Alert |
| Toast/Snackbar | Toast (Sonner) | Toast | Toast | Toast | Toast | Snackbar | — | Alert (역할만) | ✅ Toaster·toast() |
| Progress | Progress | Progress | ProgressBar | Progress | ProgressBar | Progress indicators (linear) | Progress indicators (bar) | — (Meter는 진행률이 아닌 측정값) | ✅ Progress |
| ProgressCircle | — | Progress Circle | — | — | — | Progress indicators (circular), Loading indicator | Progress indicators (spinning) | — | ✅ Spinner |
| Spinner | Spinner | Spinner | Spinner | — | — |  |  |  | ✅ Spinner |
| Skeleton | Skeleton | Skeleton | Skeleton | — | — | — | — | — | ✅ Skeleton |
| EmptyState | Empty | Empty State | EmptyState | — | — |  |  |  | ✅ EmptyState |
| Status | — | Status | StatusDot | — | — |  |  |  | ✅ Badge dot |
| Meter | — | — | — | Meter | Meter |  |  |  | P2 |
| Box/Stack/Grid/Container | — | Box, Stack, Flex, Grid, SimpleGrid, Container, Center, Wrap | Stack, HStack, VStack, Grid, Center, Layout, Section | — | — |  |  |  | ✕ (Tailwind 유틸로) |
| Portal | — | Portal | ? (Overlay/LayerProvider 해당 여부 미확인) | 각 컴포넌트의 Portal 부품 | PortalProvider |  |  |  | ✕ (<dialog> top layer) |
| VisuallyHidden | — | Visually Hidden | VisuallyHidden | — | VisuallyHidden |  |  |  | Tailwind sr-only |
| FocusTrap | — | Focus Trap (소스) | useFocusTrap (훅) | — | FocusScope |  |  |  | ✕ (<dialog> 기본) |
| ThemeProvider/ColorMode | — (문서 패턴: next-themes ThemeProvider) | Theme, Color Mode (스니펫, next-themes) | Theme | — | — |  |  |  | ✅ useTheme·setTheme |
| 채팅/AI UI | Attachment, Bubble, Message, Message Scroller, Marker, Trace, Questionnaire | — | ChatComposer, ChatLayout, ChatMessage, ChatToolCalls, ChatSystemMessage, Citation, CommentPin | — | — |  |  |  | P2 (채팅 패턴) |
| Typography/Text | Typography | Text, Heading, Em, Mark, Highlight, Blockquote, Prose | Text, Heading, Blockquote, Markdown | — | — |  |  |  | ✕ (text-* 토큰 클래스) |
| RichTextEditor | — | Rich Text Editor (Tiptap 스니펫) | RichTextEditor, RichTextView | — | — |  |  |  | ✕ |
| Listbox | — | Listbox | — | — | ListBox |  |  |  | P0 (Combobox 와 같이) |
| Editable(인라인 편집) | — | Editable | — | — | — |  |  |  | P2 |
| Tour(온보딩) | — | Tour | — | — | — |  |  |  | P2 |
| FloatingPanel | — | Floating Panel | — | — | — |  |  |  | ✕ |
| ColorSwatch | — | Color Swatch | — | — | ColorSwatch, ColorSwatchPicker |  |  |  | ✕ |
| TransferList | — | — | TransferList | — | — |  |  |  | ✕ |
| Outline(목차) | — | — | Outline | — | — |  |  |  | P2 |
| Timer/Timestamp | — | — | Timer, Timestamp | — | — |  |  |  | P1 (Intl 포맷) |
| Direction(RTL) | Direction | Locale Provider | InternationalizationProvider | Direction Provider | I18nProvider |  |  |  | ✕ (RTL 미대상) |
| 포맷터 | — | Format Byte, Format Number | — | — | NumberFormatter, DateFormatter (국제화 패키지) |  |  |  | P1 (원·날짜 포맷) |
| 조건부 렌더 유틸 | — | Show, For, Presence, Client Only | — | — | — |  |  |  | ✕ |
| SkipNav | — | Skip Nav | — | — | — |  |  |  | P0 (본문 바로가기) |
| CloseButton | — | Close Button | InputClearButton | — | — |  |  |  | ✅ IconButton |
| DownloadTrigger | — | Download Trigger | — | — | — |  |  |  | ✕ |
| Virtualizer | — | — | useTable*Virtualization (훅) | — | Virtualizer |  |  |  | P2 |
| Drag and Drop | — | — | createReorderable, createDragToSnapPoints | — | Drag and Drop |  |  |  | P2 |
| ProgressList | — | — | — | — | ProgressList |  |  |  | P2 |
| NavigationTree | — | — | — | — | NavigationTree |  |  |  | ✕ |
| CSP Provider | — | Environment Provider (용도 다름) | — | CSP Provider | — |  |  |  | ✕ |
| Overlay Manager | — | Overlay Manager | useImperativeDialog (훅) | — | — |  |  |  | ✕ (<dialog>) |
| Lightbox | — | — | Lightbox | — | — |  |  |  | P2 |
| PageControl(dots) |  |  |  |  |  | — | Page controls | — (Carousel 패턴의 탭형 선택기) | ✅ Onboarding 안 쪽 표시 |
| Pull-to-refresh |  |  |  |  |  | ? | Refresh content controls (Progress indicators 안) | — | P2 |
| Swipe actions |  |  |  |  |  | — | ? (Gestures 표의 "Swipe: 동작 드러내기"만 확인) | — | P2 |
| Share sheet |  |  |  |  |  | — | Activity views | — | P2 (navigator.share) |
| Search scope bar |  |  |  |  |  | — | Scope bars (Search fields 안) | — | P2 |
| SplitButton |  |  |  |  |  | Split buttons | Pull-down buttons(비슷한 역할, 조사자 판단) | — | P2 |
| FAB menu / Speed dial |  |  |  |  |  | FAB menu | — | — | ✕ |
| Action sheet |  |  |  |  |  | — (Compact에서 Bottom sheet 권장) | Action sheets | — | ✅ Sheet(행동 목록) |
| Disclosure (단일 펼침) |  |  |  |  |  | — | Disclosure controls | Disclosure (Show/Hide) | P0 (Accordion) |
| TreeView / OutlineView |  |  |  |  |  | — | Outline views, Column views (macOS) | Tree View, Treegrid | P2 |
| Splitter / SplitView |  |  |  |  |  | — | Split views | Window Splitter | ✕ |
| Meter / Gauge |  |  |  |  |  | — | Gauges, Activity rings | Meter | P2 |
| Label |  |  |  |  |  | — | Labels | — | ✅ Field |
| Feed (무한 스크롤 목록) |  |  |  |  |  | — | — | Feed | P1 (무한 스크롤 목록) |
| Landmarks (페이지 영역) |  |  |  |  |  | — | — | Landmarks | ✅ 패턴의 header·main·nav |
| Image / Media view |  |  |  |  |  | — | Image views, Web views, Charts | — | P2 |
| Edit menu (텍스트 선택 메뉴) |  |  |  |  |  | — | Edit menus | — | ✕ (OS 기본) |
| Scroll view |  |  |  |  |  | — | Scroll views | — | ✕ |
| Virtual keyboard |  |  |  |  |  | — | Virtual keyboards | — | ✅ interactive-widget·inputmode |
| Status bar / Notifications / Widgets |  |  |  |  |  | — | Status bars, Notifications, Widgets, Live Activities 등 System experiences 10개 | — | ✕ (네이티브) |
| Ornament (visionOS) |  |  |  |  |  | — | Ornaments | — | ✕ |
| Lockup / Box |  |  |  |  |  | — | Lockups, Boxes | — | ✕ |

합계: 행 132개 · KIT 1차 구현 39행 · P0 14행
