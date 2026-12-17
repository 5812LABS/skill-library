# 부품 매트릭스 — 라이브러리별 컴포넌트 대응표

- 확인한 날짜: 2026-12-16
- 셀 표기: 라이브러리 자체 이름 / `—` = 공식 목록에 없음 / `?` = 확인 못 함
- 근거 목록: shadcn = docs/components 페이지 + llms.txt, Chakra = llms-components.txt 제목 + sitemap + GitHub 소스 디렉터리, Astryx = /components 페이지 + sitemap.xml, Base UI = llms.txt + npm exports, React Aria = llms.txt
- `(훅)` = 컴포넌트 아닌 훅으로만 제공. `(스니펫)` = Chakra CLI 복사형. 괄호 안 설명은 조사자 메모

| 표준 부품 | shadcn/ui | Chakra v3 | Astryx | Base UI | React Aria |
|---|---|---|---|---|---|
| Button | Button | Button | Button | Button | Button |
| IconButton | ? (Button 크기 변형 여부 미확인) | Icon Button | IconButton | — | — |
| ButtonGroup | Button Group | ButtonGroup / Group | ButtonGroup | — | — (Group은 범용) |
| Toggle | Toggle | Toggle (소스에만) | ToggleButton | Toggle | ToggleButton |
| ToggleGroup/SegmentedControl | Toggle Group | Segmented Control | ToggleButtonGroup, SegmentedControl | Toggle Group | ToggleButtonGroup |
| FAB | — | — | — | — | — |
| Link | — | Link, Link Overlay | Link | — | Link |
| CopyButton(Clipboard) | — | Clipboard | useClipboard (훅) | — | useClipboard (훅) |
| TextField/Input | Input, Input Group | Input, InputGroup | TextInput, InputGroup | Input | TextField |
| Textarea | Textarea | Textarea | TextArea | — | TextField (TextArea 요소) |
| Select | Select | Select | Selector | Select | Select |
| NativeSelect | Native Select | Select (Native) | — | — | — |
| Combobox/Autocomplete | Combobox | Combobox | Typeahead, ComplexSelector, MultiSelector | Combobox, Autocomplete | ComboBox, Autocomplete |
| Checkbox | Checkbox | Checkbox, Checkbox Card | CheckboxInput, CheckboxList | Checkbox, Checkbox Group | Checkbox, CheckboxGroup |
| RadioGroup | Radio Group | Radio, Radio Card | RadioList | Radio Group | RadioGroup |
| Switch | Switch | Switch | Switch | Switch | Switch |
| Slider | Slider | Slider | Slider | Slider | Slider |
| NumberInput | — | Number Input | NumberInput | Number Field | NumberField |
| PinInput/OTP | Input OTP | Pin Input | — | OTP Field | — |
| DatePicker | Date Picker | Date Picker, Date Input | DateInput, DateRangeInput, DateTimeInput | — | DatePicker, DateRangePicker, DateField |
| Calendar | Calendar | Calendar | Calendar | — | Calendar, RangeCalendar |
| TimePicker | — | — | TimeInput | — | TimeField |
| ColorPicker | — | Color Picker | — | — | ColorPicker (+ColorArea/Field/Slider/Wheel) |
| FileUpload | — (Attachment 용도 미확인) | File Upload | FileInput | — | DropZone, FileTrigger |
| Rating | — | Rating | — | — | — |
| TagsInput | — | Tags Input | Tokenizer | — | TagGroup, TokenField |
| Field/Label/Form | Field, Label | Field, Fieldset | Field, FieldLabel, FormLayout | Field, Fieldset, Form | Form, TextField 내부 Label |
| PasswordInput | — | Password Input (스니펫) | — | — | — |
| SearchField | — | — | PowerSearch (필터형 검색) | — | SearchField |
| Tabs | Tabs | Tabs | TabList, Tab, TabMenu | Tabs | Tabs |
| Breadcrumb | Breadcrumb | Breadcrumb | Breadcrumbs | — | Breadcrumbs |
| Pagination | Pagination | Pagination | Pagination | — | — |
| NavigationMenu | Navigation Menu | Navigation Menu | TopNav, TopNavMegaMenu | Navigation Menu | — |
| Menubar | Menubar | — | — | Menubar | — |
| DropdownMenu | Dropdown Menu | Menu | DropdownMenu, MoreMenu | Menu | Menu |
| ContextMenu | Context Menu | Menu (ContextTrigger) | ContextMenu | Context Menu | useContextMenu (훅) |
| Sidebar | Sidebar | — | SideNav | — | — |
| BottomNavigation | — | — | ? (MobileNav 형태 미확인) | — | — |
| NavigationRail | — | — | ? (SideNav 접힘 모드 여부 미확인) | — | — |
| Drawer/Sheet | Drawer, Sheet | Drawer | Drawer, BottomSheet | Drawer | Sheet |
| Steps/Stepper | — | Steps | Stepper | — | Wizard (상세 미확인) |
| Command(Palette) | Command | Command | CommandPalette | — | — (Autocomplete 조합 예시만) |
| Toolbar/AppBar | — | Action Bar (떠 있는 액션 바) | Toolbar, AppShell | Toolbar | Toolbar |
| Dialog/Modal | Dialog | Dialog | Dialog | Dialog | Modal (+Dialog) |
| AlertDialog | Alert Dialog | Dialog (role=alertdialog) | AlertDialog | Alert Dialog | ? |
| Popover | Popover | Popover | Popover | Popover | Popover |
| Tooltip | Tooltip | Tooltip, Toggle Tip | Tooltip, InfoTip | Tooltip | Tooltip |
| HoverCard | Hover Card | Hover Card | HoverCard | Preview Card | PreviewTrigger (? 동일 개념 미확인) |
| Card | Card | Card | Card, ClickableCard, SelectableCard | — | — |
| Accordion | Accordion | Accordion | ? (CollapsibleGroup 해당 여부 미확인) | Accordion | DisclosureGroup |
| Collapsible | Collapsible | Collapsible | Collapsible | Collapsible | Disclosure |
| Separator | Separator | Separator | Divider | Separator | Separator |
| ScrollArea | Scroll Area | Scroll Area | ScrollableArea | Scroll Area | — |
| Resizable | Resizable | Splitter | ResizeHandle, useResizable | — | — |
| Carousel | Carousel | Carousel | Carousel | — | — |
| AspectRatio | Aspect Ratio | Aspect Ratio | AspectRatio | — | — |
| Avatar | Avatar | Avatar | Avatar, AvatarGroup | Avatar | — |
| Badge | Badge | Badge | Badge | — | — |
| Tag/Chip | — | Tag | Token | — | TagGroup |
| Table | Table | Table | Table | — | Table |
| DataTable | Data Table | — | Table + useTable* 훅 묶음 | — | Table (+Virtualizer) |
| List | Item | List, Data List | List, ListItem, Item, MetadataList | — | GridList, ListBox |
| Image | — | Image | Thumbnail, Lightbox | — | — |
| Icon | — | Icon | Icon | — | — |
| Kbd | Kbd | Kbd | Kbd | — | — |
| Code | Code Block | Code, Code Block | Code, CodeBlock | — | — |
| Stat | — | Stat | — | — | — |
| Timeline | — | Timeline | — | — | — |
| TreeView | — | Tree View | TreeList | — | Tree |
| Chart | Chart (recharts) | Charts 패키지(Area/Bar/Line/Pie…) | ? (`@astryxdesign/charts` canary만) | — | — |
| QRCode | — | QR Code | — | — | — |
| Marquee | — | Marquee | — | — | — |
| Alert/Banner | Alert | Alert | Banner | — | — |
| Toast/Snackbar | Toast (Sonner) | Toast | Toast | Toast | Toast |
| Progress | Progress | Progress | ProgressBar | Progress | ProgressBar |
| ProgressCircle | — | Progress Circle | — | — | — |
| Spinner | Spinner | Spinner | Spinner | — | — |
| Skeleton | Skeleton | Skeleton | Skeleton | — | — |
| EmptyState | Empty | Empty State | EmptyState | — | — |
| Status | — | Status | StatusDot | — | — |
| Meter | — | — | — | Meter | Meter |
| Box/Stack/Grid/Container | — | Box, Stack, Flex, Grid, SimpleGrid, Container, Center, Wrap | Stack, HStack, VStack, Grid, Center, Layout, Section | — | — |
| Portal | — | Portal | ? (Overlay/LayerProvider 해당 여부 미확인) | 각 컴포넌트의 Portal 부품 | PortalProvider |
| VisuallyHidden | — | Visually Hidden | VisuallyHidden | — | VisuallyHidden |
| FocusTrap | — | Focus Trap (소스) | useFocusTrap (훅) | — | FocusScope |
| ThemeProvider/ColorMode | — (문서 패턴: next-themes ThemeProvider) | Theme, Color Mode (스니펫, next-themes) | Theme | — | — |

## 표준 목록 밖 추가 부품

| 부품 | shadcn/ui | Chakra v3 | Astryx | Base UI | React Aria |
|---|---|---|---|---|---|
| 채팅/AI UI | Attachment, Bubble, Message, Message Scroller, Marker, Trace, Questionnaire | — | ChatComposer, ChatLayout, ChatMessage, ChatToolCalls, ChatSystemMessage, Citation, CommentPin | — | — |
| Typography/Text | Typography | Text, Heading, Em, Mark, Highlight, Blockquote, Prose | Text, Heading, Blockquote, Markdown | — | — |
| RichTextEditor | — | Rich Text Editor (Tiptap 스니펫) | RichTextEditor, RichTextView | — | — |
| Listbox | — | Listbox | — | — | ListBox |
| Editable(인라인 편집) | — | Editable | — | — | — |
| Tour(온보딩) | — | Tour | — | — | — |
| FloatingPanel | — | Floating Panel | — | — | — |
| ColorSwatch | — | Color Swatch | — | — | ColorSwatch, ColorSwatchPicker |
| TransferList | — | — | TransferList | — | — |
| Outline(목차) | — | — | Outline | — | — |
| Timer/Timestamp | — | — | Timer, Timestamp | — | — |
| Direction(RTL) | Direction | Locale Provider | InternationalizationProvider | Direction Provider | I18nProvider |
| 포맷터 | — | Format Byte, Format Number | — | — | NumberFormatter, DateFormatter (국제화 패키지) |
| 조건부 렌더 유틸 | — | Show, For, Presence, Client Only | — | — | — |
| SkipNav | — | Skip Nav | — | — | — |
| CloseButton | — | Close Button | InputClearButton | — | — |
| DownloadTrigger | — | Download Trigger | — | — | — |
| Virtualizer | — | — | useTable*Virtualization (훅) | — | Virtualizer |
| Drag and Drop | — | — | createReorderable, createDragToSnapPoints | — | Drag and Drop |
| ProgressList | — | — | — | — | ProgressList |
| NavigationTree | — | — | — | — | NavigationTree |
| CSP Provider | — | Environment Provider (용도 다름) | — | CSP Provider | — |
| Overlay Manager | — | Overlay Manager | useImperativeDialog (훅) | — | — |
| Lightbox | — | — | Lightbox | — | — |
