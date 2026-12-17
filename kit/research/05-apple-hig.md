# 05. Apple Human Interface Guidelines (HIG) 조사

- 확인한 날짜: 2026-12-16
- 라이선스/이용 조건: 모든 페이지 데이터에 "Copyright © 2026 Apple Inc. All rights reserved." 표기. 이용 약관은 https://www.apple.com/legal/internet-services/terms/site.html — Apple 서면 동의 없이 사이트 콘텐츠를 복사·재게시·배포할 수 없고, 다운로드 자료는 개인·비상업 정보 목적으로만 쓸 수 있다는 취지. **→ 문장·그림을 옮기지 말고, 원칙과 숫자만 참고하고 출처 링크를 다는 방식이 안전함.**
- 확인 방법: HIG 웹 페이지는 JavaScript로 그려지므로 Apple의 DocC JSON 엔드포인트 `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<주제>.json`을 직접 받아 읽음.

## 출처 URL

| 용도 | URL (사람이 보는 주소 / JSON은 위 규칙) |
|---|---|
| HIG 첫 페이지 | https://developer.apple.com/design/human-interface-guidelines |
| Components 목차 | https://developer.apple.com/design/human-interface-guidelines/components |
| Patterns 목차 | https://developer.apple.com/design/human-interface-guidelines/patterns |
| Layout | https://developer.apple.com/design/human-interface-guidelines/layout |
| Accessibility | https://developer.apple.com/design/human-interface-guidelines/accessibility |
| Typography | https://developer.apple.com/design/human-interface-guidelines/typography |
| Color | https://developer.apple.com/design/human-interface-guidelines/color |
| Materials | https://developer.apple.com/design/human-interface-guidelines/materials |
| Motion | https://developer.apple.com/design/human-interface-guidelines/motion |
| Gestures | https://developer.apple.com/design/human-interface-guidelines/gestures |
| Buttons | https://developer.apple.com/design/human-interface-guidelines/buttons |
| 그 밖에 읽은 컴포넌트 | toggles, pickers, sheets, search-fields, progress-indicators, offering-help, lists-and-tables, page-controls, alerts, text-fields, scroll-views, loading |

---

## 1. 컴포넌트 목록 (Components 8개 묶음)

| 묶음 | 컴포넌트 |
|---|---|
| Content | Charts, Image views, Text views, Web views |
| Layout and organization | Boxes, Collections, Column views, Disclosure controls, Labels, Lists and tables, Lockups, Outline views, Split views, Tab views |
| Menus and actions | Activity views, Buttons, Context menus, Dock menus, Edit menus, Home Screen quick actions, Menus, Ornaments, Pop-up buttons, Pull-down buttons, The menu bar, Toolbars |
| Navigation and search | Path controls, Search fields, Sidebars, Tab bars, Token fields |
| Presentation | Action sheets, Alerts, Page controls, Panels, Popovers, Scroll views, Sheets, Windows |
| Selection and input | Color wells, Combo boxes, Digit entry views, Image wells, Pickers, Segmented controls, Sliders, Steppers, Text fields, Toggles, Virtual keyboards |
| Status | Activity rings, Gauges, Progress indicators, Rating indicators |
| System experiences | App Shortcuts, Complications, Controls, Live Activities, Notifications, Snippets, Status bars, Top Shelf, Watch faces, Widgets |

웹 키트와 대응시킬 때 알아둘 점:
- **Toggles** 한 페이지에 스위치·체크박스 스타일이 같이 있음. iOS는 스위치를 **리스트 행 안에서만** 쓰고, 리스트 밖에서는 토글처럼 동작하는 버튼을 쓰라고 함. 체크박스·라디오 버튼은 macOS 쪽 설명.
- **Pickers** 안에 날짜 선택기가 있음. 스타일: Compact(버튼 → 모달), Inline(달력 또는 휠), Wheels.
- **Sheets**: iPhone에서 medium/large **detent**(멈춤 높이)와 **grabber**(위쪽 손잡이)를 권장. 공유 시트가 medium detent의 예.
- **Progress indicators** 안에 **Refresh content controls**(당겨서 새로고침, UIRefreshControl)가 있음.
- **Search fields** 안에 **Scope bars and tokens**(검색 범위 막대·토큰) 절이 있음.
- **Offering help**(패턴) 안에 **tooltip(help tag)** 설명. 60~75자 이내 권장. 주로 Mac.
- **Activity views** = 공유 시트.
- Toast/Snackbar, Card, Avatar, Badge, Skeleton, Breadcrumb(웹식), Pagination, Stepper(단계 표시) 같은 전용 페이지는 없음.

## 2. Patterns 목록 (25개)

Charting data, Collaboration and sharing, Drag and drop, Entering data, Feedback, File management, Going full screen, Launching, Live-viewing apps, Loading, Managing accounts, Managing notifications, Modality, Multitasking, Offering help, Onboarding, Playing audio, Playing haptics, Playing video, Printing, Ratings and reviews, Searching, Settings, Undo and redo, Workouts

(HIG 첫 페이지 "New and updated"에 Designing for macOS, Gestures, Pointing devices, Designing for iPhone Duo, Layout, Widgets가 올라와 있음. Layout 페이지 변경 기록 최신 항목은 2026-09-09 "현재 모범 사례 반영".)

## 3. 레이아웃·안전 영역

- **크기 등급(size classes)**: 가로·세로 각각 compact / regular 두 값. 기기 종류나 방향이 아니라 **실제 남은 공간**으로 레이아웃을 정하라고 함. 창 크기가 바뀌어도 기능은 그대로 두고, 보이는 양만 조절(예: 넓어지면 Tab bar → Sidebar).
- **안전 영역(safe area)**: 하드웨어(다이내믹 아일랜드 등)나 툴바·탭바·상태 막대가 덮지 않는 영역. 지키는 것이 "필수"라고 표현. 시스템이 레이아웃 가이드로 표준 여백과 읽기 좋은 텍스트 폭을 제공.
- tvOS는 위·아래 60pt, 좌우 80pt 안쪽에 주요 콘텐츠를 두라는 수치가 있음(웹 앱에는 해당 없음).
- macOS: 창 아래쪽에 중요한 컨트롤을 두지 말 것, 카메라 부분 뒤에 콘텐츠를 두지 말 것.
- 이번 시점의 Layout 페이지에서는 iPhone 기기별 화면 크기 표를 찾지 못함(변경 기록에는 2025-09 iPhone 17 계열 스펙 추가 기록이 있음).

## 4. 최소 터치(히트) 영역

| 플랫폼 | 기본 컨트롤 크기 | 최소 컨트롤 크기 |
|---|---|---|
| iOS, iPadOS | **44×44 pt** | **28×28 pt** |
| macOS | 28×28 pt | 20×20 pt |
| tvOS | 66×66 pt | 56×56 pt |
| visionOS | 60×60 pt | 28×28 pt |
| watchOS | 44×44 pt | 28×28 pt |

- Buttons 페이지: 버튼 히트 영역은 **최소 44×44pt**(visionOS 60×60pt).
- 간격: 테두리(bezel) 있는 요소는 주변 약 12pt, 테두리 없는 요소는 보이는 가장자리 주변 약 24pt 여백 권장.
- visionOS 버튼 크기 단계: Mini 28 / Small 32 / Regular 44 / Large 52 / Extra large 64 pt. 버튼 중심 간격 60pt 이상.

## 5. 타이포그래피

- 시스템 글꼴: **SF Pro**(iOS·iPadOS 시스템 글꼴), SF Compact, SF Mono, 지역 문자용 SF(Arabic·Armenian·Georgian·Hebrew), 둥근 변형. 세리프 **New York**.
- 플랫폼별 기본/최소 글자 크기: iOS·iPadOS 17pt / 11pt, macOS 13 / 10, tvOS 29 / 23, visionOS 17 / 12, watchOS 16 / 12.
- 글자를 최소 **200%까지 키울 수 있게** 하라(watchOS는 140%).

### iOS Dynamic Type — 기본 크기(Large) 표

| 스타일 | 굵기 | 크기(pt) | 행간(pt) | 강조 굵기 |
|---|---|---|---|---|
| Large Title | Regular | 34 | 41 | Bold |
| Title 1 | Regular | 28 | 34 | Bold |
| Title 2 | Regular | 22 | 28 | Bold |
| Title 3 | Regular | 20 | 25 | Semibold |
| Headline | Semibold | 17 | 22 | Semibold |
| Body | Regular | 17 | 22 | Semibold |
| Callout | Regular | 16 | 21 | Semibold |
| Subhead | Regular | 15 | 20 | Semibold |
| Footnote | Regular | 13 | 18 | Semibold |
| Caption 1 | Regular | 12 | 16 | Semibold |
| Caption 2 | Regular | 11 | 13 | Semibold |

### 크기 단계별 Body 값 (전체 12단계 중 대표)

| 단계 | xSmall | Small | Medium | **Large(기본)** | xLarge | xxLarge | xxxLarge | AX1 | AX2 | AX3 | AX4 | AX5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Body 크기/행간 | 14/19 | 15/20 | 16/21 | **17/22** | 19/24 | 21/26 | 23/29 | 28/34 | 33/40 | 40/48 | 47/56 | 53/62 |
| Large Title 크기 | 31 | 32 | 33 | 34 | 36 | 38 | 40 | 44 | 48 | 52 | 56 | 60 |
| Caption 2 크기 | 11 | 11 | 11 | 11 | 13 | 15 | 17 | 20 | 24 | 29 | 34 | 40 |

- 큰 글자에서는 줄임표(truncation)를 최소화하고, 가로로 붙은 요소를 세로로 쌓고, 다단 열 수를 줄이라고 함. 탭 제목처럼 덜 중요한 글자는 같이 키울 필요 없음.

## 6. 색·재질

### 색
- 시스템 색 12개: Red, Orange, Yellow, Green, Mint, Teal, Cyan, Blue, Indigo, Purple, Pink, Brown. 각각 라이트/다크/고대비 라이트/고대비 다크 4가지 값. 회색은 systemGray ~ systemGray6.
- 값을 코드에 박아 넣지 말라고 함(배포판마다 바뀔 수 있음). 2025-06-09 시스템 색 값 갱신 기록 있음.
- **의미 기반(dynamic) 색**: 배경은 system / grouped 두 세트 × primary·secondary·tertiary. 전경은 label, secondaryLabel, tertiaryLabel, quaternaryLabel, placeholderText, separator, opaqueSeparator, link. 의미를 바꿔 쓰지 말 것(구분선 색을 글자색으로 쓰는 식 금지).
- 라이트·다크·고대비(Increase Contrast) 모두에서 확인하라고 함.

### Liquid Glass — **현재 유효함(확인됨)**
- 2025-06-09 도입, 2025-12-16 지침 갱신 기록.
- 컨트롤·내비게이션(탭 바, 사이드바 등)을 위한 **떠 있는 기능 층**. 콘텐츠 층에는 쓰지 말고, 콘텐츠 층에는 표준 재질(standard materials)을 씀.
- 변형 2개: **regular**(뒤를 흐리고 밝기를 조정, 대부분 시스템 컴포넌트) / **clear**(매우 투명, 사진·영상 위). clear 아래 콘텐츠가 밝으면 **35% 어두운 디밍 층**을 고려.
- 색은 기본적으로 없고 뒤 콘텐츠 색을 받음. 색을 입힐 땐 주요 동작·상태 표시처럼 꼭 필요한 곳에만.
- iOS 표준 재질 4단계: ultra-thin, thin, regular(기본), thick. 재질 위 글자용 vibrancy 단계가 따로 있음.

## 7. 모션

- 목적 있는 모션만. 모션을 **선택 사항**으로 만들고, 중요한 정보를 모션만으로 전달하지 말 것(햅틱·소리로 보완).
- 피드백 모션은 짧고 정확하게. 자주 일어나는 상호작용에는 모션을 덧붙이지 말 것. **애니메이션이 끝날 때까지 기다리게 하지 말 것**(취소 가능).
- 구체적인 지속시간·이징 숫자는 HIG에 없음(watchOS는 시작·끝 이징이 자동이고 끌 수 없다는 언급만).
- Liquid Glass 움직임은 직접 터치에는 강하게, 다른 입력에는 약하게 반응한다는 설명.

## 8. 접근성

- 대비 표(HIG Accessibility):

| 글자 크기 | 굵기 | 최소 대비 |
|---|---|---|
| 17pt 이하 | 모두 | 4.5:1 |
| 18pt 이상 | 모두 | 3:1 |
| 모두 | Bold | 3:1 |

  WCAG와 APCA 둘 다 기준으로 언급. 기본 대비가 부족하면 최소한 Increase Contrast 켰을 때라도 높은 대비를 제공.
- **Reduce Motion**: 켜져 있으면 자동·반복 애니메이션(확대·축소·주변부 움직임)을 줄이라. 방법 예: 스프링을 단단하게 해서 반동 줄이기, 제스처에 직접 따라가게 하기, z축 깊이 변화 애니메이션 피하기, x·y·z 이동 전환을 페이드로 바꾸기, 흐림 효과 안팎으로 애니메이션 피하기.
- **VoiceOver**: 인터페이스와 콘텐츠를 설명하는 레이블 제공(전용 VoiceOver 페이지 있음).
- 그 밖: Dim Flashing Lights 설정 존중, 자동 재생 영상·소리 멈춤 제공, AssistiveTouch·Full Keyboard Access·Switch Control 지원, Assistive Access(인지 장애용 단순 모드).

## 9. 제스처 (표준 제스처 표)

| 제스처 | 흔한 동작 |
|---|---|
| Tap | 컨트롤 실행, 항목 선택 |
| Swipe | 동작·컨트롤 드러내기, 화면 닫기, 스크롤 |
| Drag | UI 요소 옮기기 |
| Touch(or pinch) and hold | 추가 컨트롤·기능 드러내기 |
| Double tap | 확대/축소 등 |
| Zoom | 보기 확대 |
| Rotate | 선택 항목 회전 |

- iOS 시스템 제스처: 세 손가락 스와이프(실행 취소/다시 실행), 세 손가락 핀치(복사/붙여넣기), 흔들기(실행 취소), 네 손가락 스와이프(iPadOS 앱 전환). 웹뷰 안의 커스텀 제스처가 이와 겹치지 않게 주의.
- 스와이프 동작(리스트 행을 밀어 동작 노출)은 Gestures 표의 "Swipe: 동작 드러내기"로만 확인. Lists and tables 페이지에서 별도 절은 찾지 못함.

## 5812 UI KIT에 주는 시사점 (조사자 메모)

- iOS 웹뷰에서 viewport `width=device-width`일 때 1 CSS px ≈ 1pt로 보는 것이 일반적(조사자 판단, 이번에 출처로 확인하지는 않음)이므로, 터치 타깃 기본값 44px, 절대 최소 28px로 두면 HIG와 WCAG 2.5.8(24px)을 함께 만족.
- 본문 17pt 기준 iOS와 16px 기준 웹(M3 body-large 16) 사이에서 기본 본문 크기를 정해야 함. 입력창은 16px 이상이어야 iOS 확대가 안 일어남(09 문서 참고).
- Liquid Glass는 웹 CSS(backdrop-filter)로 흉내만 가능하며, Apple 브랜드 요소를 모방하는 것으로 보이지 않게 주의.

## 확인하지 못한 것

- 시스템 색의 실제 값(HEX/RGB): JSON 표에서 값 칸이 그림으로만 되어 있어 숫자를 읽지 못함.
- iPhone 기기별 화면 크기·안전 영역 수치 표(현재 Layout 페이지에서 찾지 못함).
- Dynamic Type 12단계 × 11스타일 전체 값(대표 행만 옮김. 원본 JSON에는 전부 있음).
- 리스트 스와이프 동작에 대한 별도 지침 위치.
- HIG의 모션 지속시간·이징 수치(HIG 자체에 없는 것으로 보임).
- "Designing for iPhone Duo" 페이지 내용(목록에서 제목만 봄).
- Badge 관련 지침 위치(전용 컴포넌트 페이지 없음).
