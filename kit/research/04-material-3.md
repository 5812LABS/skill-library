# 04. Material Design 3 (M3) 조사

- 확인한 날짜: 2026-12-16
- 라이선스/이용 조건
  - **가이드라인**: m3.material.io/get-started 페이지에 "모든 M3 콘텐츠·가이드라인·이미지·리소스는 Apache 2.0 또는 CC BY 4.0"이라고 적혀 있음. 사이트 하단은 Google 개인정보처리방침·서비스 약관 링크. Google 상표·브랜드 요소는 라이선스 범위 밖으로 보는 것이 안전함(별도 확인은 안 함).
  - **material-web 코드**(`@material/web`): Apache-2.0 (저장소 LICENSE 파일). README 맨 위에 "새 관리자를 기다리는 **유지보수 모드**"라고 적혀 있음. 마지막 push는 2026-12-16(GitHub API).
  - **Figma "Material 3 Design Kit"**: 공개 설명에 "파일을 내려받으면 Google 서비스 약관에 동의하는 것"이라고 적혀 있음. CC 라이선스 표기는 페이지에서 찾지 못함.
- 확인 방법: m3.material.io는 JavaScript로만 그려지는 페이지라 WebFetch로는 제목만 나옴. 그래서 공개 렌더링 프록시(r.jina.ai)로 본문을 읽고, 숫자는 GitHub 원본 토큰 파일로 한 번 더 맞춰 봄.

## 출처 URL

| 용도 | URL |
|---|---|
| 컴포넌트 목록 | https://m3.material.io/components |
| 라이선스 문구 | https://m3.material.io/get-started |
| 타입 스케일 | https://m3.material.io/styles/typography/type-scale-tokens |
| 모양(코너) | https://m3.material.io/styles/shape/corner-radius-scale |
| 고도 | https://m3.material.io/styles/elevation/tokens , https://m3.material.io/styles/elevation/applying-elevation |
| 상태 레이어 | https://m3.material.io/foundations/interaction/states/state-layers |
| 모션(이징·지속시간) | https://m3.material.io/styles/motion/easing-and-duration/tokens-specs |
| 모션(스프링·물리) | https://m3.material.io/styles/motion/overview/how-it-works |
| 브레이크포인트 | https://m3.material.io/foundations/layout/breakpoints/overview (옛 주소 …/applying-layout/window-size-classes 에서 넘어감) |
| 간격 | https://m3.material.io/m3/pages/spacing/overview , https://m3.material.io/foundations/layout/grids-spacing/spacing |
| 터치 타깃 | https://m3.material.io/foundations/designing/structure |
| 색 역할 | https://m3.material.io/styles/color/roles |
| 새 컴포넌트(Scroll fields) | https://m3.material.io/components/scroll-fields/overview |
| 웹 토큰 원본 | https://github.com/material-components/material-web/tree/main/tokens (versions/v0_192/_md-sys-*.scss) |
| Compose 토큰 원본 | https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens |
| 창 크기 상수 | androidx `window/window-core/.../layout/WindowSizeClass.kt` |
| Figma 키트 | https://www.figma.com/community/file/1035203688168086460/material-3-design-kit |

---

## 1. 컴포넌트 목록 (m3.material.io/components 기준, 36개)

사이트는 6개 묶음으로 나눔.

| 묶음 | 컴포넌트 |
|---|---|
| Buttons | Button groups, Buttons, Extended FABs, FAB menu, Floating action buttons (FABs), Icon buttons, Segmented buttons, Split buttons |
| Date & time pickers | Date pickers, Time pickers |
| Loading & progress | Loading indicator, Progress indicators |
| Navigation | Navigation bar, Navigation drawer, Navigation rail |
| Sheets | Bottom sheets, Side sheets |
| All other components | App bars, Badges, Cards, Carousel, Checkbox, Chips, Dialogs, Divider, Lists, Menus, Radio button, Search, Sliders, Snackbar, Switch, Tabs, Text fields, Toolbars, Tooltips |

- 왼쪽 메뉴에는 위 목록 외에 **Scroll fields**(단위가 있는 숫자를 굴려서 고르는 필드, 소·중·대 3크기, 무한 반복 가능)가 있음. M3 Expressive 업데이트로 추가됐고 지금은 Jetpack Compose에만 구현됨.
- 고도 표(Elevation tokens)에는 **Banner**가 레벨 1 컴포넌트로 나오지만 현재 컴포넌트 목록에는 Banner 페이지가 없음.
- Compose 토큰 폴더에는 사이트 목록에 없는 이름도 있음: Autocomplete(Filled/Outlined), DragHandle, ExpandedList, ReorderList, RevealList, SearchView, SegmentedMenu, FloatingToolbar, DockedToolbar 등. 공식 가이드 페이지가 있는지는 확인하지 못함.
- Figma 키트 변경 기록(2026-12-14, V1.26)에 Expressive Chips·Text Fields·Scroll Field·Time Picker와 레이아웃 그리드가 추가됨. V1.25(2026-05-19)에 "Material Android는 Compose 우선, MDC-Android(Views)는 유지보수 모드"라는 안내가 있음. 키트 기본 컴포넌트는 Expressive 버전이고, 옛 버전은 "(baseline)"이라는 이름으로 남아 있다고 제작자가 댓글로 답함.

## 2. 타입 스케일

- 구조: 역할 5개(Display·Headline·Title·Body·Label) × 크기 3개(Large·Medium·Small) = **기본(baseline) 15개**. Expressive 업데이트로 굵기를 올린 **강조(emphasized) 15개**가 더해져 모두 30개 스타일.
- 기본 글꼴: Roboto(brand·plain 둘 다). 굵기 토큰: regular 400, medium 500, bold 700.
- 웹 단위: 사이트에 "sp → rem 변환 비율 0.0625"(16sp = 1rem)로 적혀 있음.

아래 숫자는 material-web `_md-sys-typescale.scss`(v0_192)의 rem 값을 px로 바꾼 것(1rem=16px).

| 토큰 | 크기 | 줄 높이 | 굵기 | 자간(rem) |
|---|---|---|---|---|
| display-large | 57 | 64 | 400 | -0.015625 |
| display-medium | 45 | 52 | 400 | 0 |
| display-small | 36 | 44 | 400 | 0 |
| headline-large | 32 | 40 | 400 | 0 |
| headline-medium | 28 | 36 | 400 | 0 |
| headline-small | 24 | 32 | 400 | 0 |
| title-large | 22 | 28 | 400 | 0 |
| title-medium | 16 | 24 | 500 | 0.009375 |
| title-small | 14 | 20 | 500 | 0.00625 |
| body-large | 16 | 24 | 400 | 0.03125 |
| body-medium | 14 | 20 | 400 | 0.015625 |
| body-small | 12 | 16 | 400 | 0.025 |
| label-large | 14 | 20 | 500 | 0.00625 |
| label-medium | 12 | 16 | 500 | 0.03125 |
| label-small | 11 | 16 | 500 | 0.03125 |

- 강조 스타일(Compose `TypeScaleTokens.kt`에서 몇 개만 확인): 크기는 기본과 같고 굵기만 오름. 예: BodyLargeEmphasized 16sp/Medium, DisplayLargeEmphasized Medium, TitleLargeEmphasized Medium, LabelLargeEmphasized Bold. 15개 전체 값은 옮기지 않음.
- material-web에는 Label의 "prominent" 변형(굵기 bold)이 따로 있음.
- 토큰 이름 예: `md.sys.typescale.body-large.size`, `…line-height`, `…tracking`, `…weight`, `…font`.

## 3. 모양(코너) 스케일

사이트 기준으로 **10단계**(M2는 3단계였음). 값은 material-web·Compose 토큰과 같음.

| 이름 | 값 |
|---|---|
| None | 0dp |
| Extra small | 4dp |
| Small | 8dp |
| Medium | 12dp |
| Large | 16dp |
| Large increased | 20dp (Expressive 추가) |
| Extra large | 28dp |
| Extra large increased | 32dp (Expressive 추가) |
| Extra extra large | 48dp (Expressive 추가) |
| Full | 완전히 둥글게 (웹 토큰은 9999px) |

- 한쪽만 둥근 변형: extra-small-top, large-top, large-start, large-end, extra-large-top.
- 메뉴·스플릿 버튼처럼 붙어 있는 요소는 **안쪽 코너(inner corners)**를 비대칭으로 둠.
- material-web(v0_192)에는 increased·extra-extra-large 3단계가 아직 없음. 웹 라이브러리가 Expressive 이전 상태라는 뜻.

## 4. 고도(Elevation)

- 레벨 0~5, 6단계.

| 레벨 | dp | 이 레벨에 쉬는 컴포넌트(사이트 표 요약) |
|---|---|---|
| 0 | 0 | 스크롤 전 App bar, filled/tonal/outlined 버튼, filled·outlined 카드, 리스트, 내비게이션 레일, 탭 등 |
| 1 | 1 | Banner, 모달 Bottom sheet, Elevated 버튼·카드, 모달 내비게이션 드로어·사이드 시트 |
| 2 | 3 | 스크롤된 App bar, Menu, Navigation bar, Rich tooltip, Toolbar |
| 3 | 6 | Date/Time picker, 모달 Dialog, FAB, Extended FAB, Search |
| 4 | 8 | 쉬는 레벨로는 안 씀(호버 등 상호작용 때만) |
| 5 | 12 | 쉬는 레벨로는 안 씀 |

- 쉬는 상태는 0~+3까지, +4·+5는 호버·드래그 같은 상호작용용.
- 호버·포커스 때 보통 한 단계 올림.
- 그림자 말고도 **표면 톤 차이**나 스크림으로 고도를 표현할 수 있다고 함. "Surface tint 색은 폐기, 레벨 토큰(0~5)을 쓰라"고 적혀 있음.

## 5. 상태 레이어(State layer)

- 상태 레이어 = 콘텐츠 색(보통 on-색)을 정해진 투명도로 덮는 반투명 층. 한 번에 하나만 씀. 컨테이너와 콘텐츠 사이에 놓임.
- 크기: 상태 레이어 40dp, 상호작용 영역 48dp.

| 상태 | m3.material.io (현재) | Compose `StateLayerTokens` | material-web v0_192 `_md-sys-state` |
|---|---|---|---|
| Hover | 8% | 0.08 | 0.08 |
| Focus | **10%** | 0.10 | **0.12** |
| Pressed | **10%** | 0.10 | **0.12** |
| Dragged | 16% | 0.16 | 0.16 |
| Disabled | (페이지에 없음) | 0.38 | 컴포넌트 토큰: 라벨 0.38, 컨테이너 0.12 (예: filled button) |

- **주의**: 웹 라이브러리는 옛 값(12%)을 그대로 두고 있음. 지금 가이드와 Compose는 10%.

## 6. 모션

### 6-1. 이징·지속시간 (옛 방식, 토큰은 아직 남아 있음)

| 이징 토큰 | CSS 값 |
|---|---|
| `md.sys.motion.easing.emphasized` | CSS로는 한 줄로 못 씀(Android는 두 구간 path). 웹은 standard로 대체하라고 함. material-web은 `cubic-bezier(0.2, 0, 0, 1)`로 넣어 둠 |
| `…emphasized.decelerate` | cubic-bezier(0.05, 0.7, 0.1, 1) |
| `…emphasized.accelerate` | cubic-bezier(0.3, 0, 0.8, 0.15) |
| `…standard` | cubic-bezier(0.2, 0, 0, 1) |
| `…standard.decelerate` | cubic-bezier(0, 0, 0, 1) |
| `…standard.accelerate` | cubic-bezier(0.3, 0, 1, 1) |
| (웹 전용) legacy / legacy-decelerate / legacy-accelerate / linear | (0.4,0,0.2,1) / (0,0,0.2,1) / (0.4,0,1,1) / (0,0,1,1) |

| 지속시간 토큰 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| short | 50ms | 100ms | 150ms | 200ms |
| medium | 250ms | 300ms | 350ms | 400ms |
| long | 450ms | 500ms | 550ms | 600ms |
| extra-long | 700ms | 800ms | 900ms | 1000ms |

- 사이트 예시: 선택 컨트롤 200ms+standard, FAB→시트 400ms+emphasized, 카드→전체 화면 500ms+emphasized, 자동 넘김 캐러셀 1000ms.

### 6-2. 모션 물리 시스템 (M3 Expressive, 2025년 5월) — **확인됨**

- 사이트 문구: 스프링 기반 "motion physics system"이 **이징·지속시간 방식을 대체하는 중**.
- 미리 정의된 스킴 2개: **expressive**(기본 추천, 목표값을 살짝 넘었다 돌아오는 반동 있음) / **standard**(반동이 거의 없는 실용형). 직접 만든 스킴도 허용.
- 스프링 속성: 강성(stiffness), 감쇠(damping, 1이면 반동 없음), 초기 속도.
- 토큰 = 종류 2개 × 속도 3개: **spatial**(위치·크기·회전·코너, 반동 있음) / **effects**(색·투명도, 반동 없음) × fast / default / slow. 예: `md.sys.motion.spring.fast.spatial`. 스킴 이름은 토큰에 안 들어가고 제품 단위로 바꿔 끼움.
- 기기(워치·폰·태블릿)마다 실제 값이 다를 수 있다고 적혀 있음.
- 구현 현황(사이트 표): Compose 사용 가능(컴포넌트 21개 기본 적용), MDC-Android 토큰만, Flutter 없음, **웹은 "Compose 스프링과 호환, 스펙 참조"**. 즉 웹용 공식 라이브러리 구현은 없음.

Compose 토큰 값(androidx `ExpressiveMotionTokens.kt`, `StandardMotionTokens.kt`):

| 토큰 | Expressive 감쇠 / 강성 | Standard 감쇠 / 강성 |
|---|---|---|
| fast spatial | 0.6 / 800 | 0.9 / 1400 |
| default spatial | 0.8 / 380 | 0.9 / 700 |
| slow spatial | 0.8 / 200 | 0.9 / 300 |
| fast effects | 1.0 / 3800 | 1.0 / 3800 |
| default effects | 1.0 / 1600 | 1.0 / 1600 |
| slow effects | 1.0 / 800 | 1.0 / 800 |

## 7. 브레이크포인트 (옛 이름: window size classes)

사이트가 "window size classes"를 **"breakpoints"로 이름을 바꿈**. Android와 웹 모두에 적용.

| 이름 | 너비 | 대표 기기 | 권장 판(pane) 수 | 권장 내비게이션 |
|---|---|---|---|---|
| Compact | 600dp 미만 | 세로 폰 | 1 | Navigation bar, 모달 확장 레일 |
| Medium | 600–839dp | 세로 태블릿, 펼친 폴더블 | 1(권장) 또는 2 | Navigation bar, 모달 확장 레일 |
| Expanded | 840–1199dp | 가로 폰·태블릿, 데스크톱 | 1 또는 2(권장) | 모달/고정 확장 레일 |
| Large | 1200–1599dp | 데스크톱 | 1 또는 2(권장) | 모달/고정 확장 레일 |
| Extra-large | 1600dp 이상 | 데스크톱, 울트라와이드 | 1~3(권장) | 모달/고정 확장 레일 |

- 높이 구간(Android): compact 480dp 미만 / medium 480–899 / expanded 900 이상 (androidx `WindowSizeClass.kt` 상수로 확인).
- 행동 컴포넌트: Compact는 Bottom sheet, 나머지는 Menu 권장.
- 한 줄 글자 수는 모든 구간에서 40~60자 유지하라고 함.

## 8. 간격

- "spacing system" 페이지: **8dp 척도**, `space100 = 8dp`를 기본 단위로 곱해서 씀. 모든 값을 정의하지 않고 자주 쓰는 값만 정의. 패딩·간격(gap)·여백(margin) 세 종류.
- 이 토큰 체계는 현재 Compose만 "사용 가능", Android Views·웹은 "없음".
- 구체 토큰 목록(space050, space150 등 이름과 값)은 확인하지 못함.

## 9. 터치 타깃

- 대부분 플랫폼에서 **최소 48×48dp**(약 9mm). 권장 물리 크기 7~10mm. 아이콘이 24dp여도 패딩으로 48dp를 채움.
- 포인터(마우스·스타일러스) 타깃은 최소 44×44dp 권장.
- 같은 페이지에 "iOS는 44×44 권장"이라고 비교해 둠.
- 타깃 사이 8dp 간격 문구는 M2 시절 밀도(density) 페이지에서 나온 것으로 검색에 걸렸으나, M3 페이지에서는 확인하지 못함.

## 10. 색 역할(Color roles)

material-web `_md-sys-color.scss`에 들어 있는 역할 이름(49개 내외):

- 강조색: `primary`, `on-primary`, `primary-container`, `on-primary-container` / secondary·tertiary 동일 구조
- 오류: `error`, `on-error`, `error-container`, `on-error-container`
- 표면: `surface`, `on-surface`, `on-surface-variant`, `surface-variant`, `surface-dim`, `surface-bright`, `surface-tint`(폐기 예정)
- **표면 컨테이너 5단계**: `surface-container-lowest`, `-low`, `surface-container`(기본), `-high`, `-highest`
- 반전: `inverse-surface`, `inverse-on-surface`, `inverse-primary`
- 외곽선: `outline`, `outline-variant`
- 고정색(라이트/다크에서 톤이 안 바뀜): `primary-fixed`, `primary-fixed-dim`, `on-primary-fixed`, `on-primary-fixed-variant` (secondary·tertiary 동일)
- 기타: `background`, `on-background`, `shadow`, `scrim`

다크 모드 방식: 역할 이름은 그대로 두고 라이트/다크 스킴이 각 역할에 다른 톤을 넣음. 기본 정적 스킴(baseline)과 사용자/콘텐츠 기반 **동적 색(dynamic color)** 두 방식. 고정색은 대비 문제가 나기 쉬우니 대비가 중요한 곳에 쓰지 말라고 함.

## 11. 토큰 이름 규칙

- `md.ref.*` 참조값(팔레트·글꼴), `md.sys.*` 시스템 역할, `md.comp.*` 컴포넌트별.
- 예: `md.sys.color.primary`, `md.sys.typescale.label-large.size`, `md.sys.shape.corner.medium`, `md.sys.elevation.level2`, `md.sys.state.hover.state-layer-opacity`, `md.sys.motion.duration.short4`, `md.sys.motion.spring.fast.spatial`.
- CSS 변수로는 `--md-sys-color-primary`처럼 점을 하이픈으로 바꿈(material-web 규칙).

## 12. 포커스 표시 (material-web 포커스 링)

- `md.comp.focus-ring`: 두께 3px, 바깥쪽 2px 띄움, 색 `secondary`, 모양 `corner-full`(요소 모양을 따라감), 눌림 때 8px까지 커지는 애니메이션(지속시간 long4).

## 5812 UI KIT에 주는 시사점 (조사자 메모)

- 웹(React+Tailwind)에서 M3를 그대로 쓰려면 공식 웹 구현이 유지보수 모드라는 점을 감안해야 함. 토큰 숫자만 가져오고 구현은 직접 하는 게 현실적.
- 모션은 옛 이징 토큰(CSS로 바로 쓸 수 있음)과 새 스프링 토큰(JS 스프링 엔진 필요) 중 고르거나 둘을 섞어야 함.
- 상태 레이어 값은 웹 라이브러리와 현재 가이드가 다르므로 출처를 하나로 정해야 함.

## 확인하지 못한 것

- 강조(emphasized) 타입 스타일 15개 전체의 크기·줄 높이·굵기 값(일부 굵기만 확인).
- 간격 토큰 전체 목록(space 이름과 값).
- M3 가이드에서 "타깃 사이 8dp" 문구의 현재 유효 여부.
- 모션 물리 시스템의 웹 변환 스펙 페이지 내용("See specs" 링크 본문).
- Reduce motion(동작 줄이기)에 대한 M3의 공식 지침 페이지. 이번에 읽은 페이지들에는 없음.
- Compose 토큰 폴더에만 있는 컴포넌트(Autocomplete, ExpandedList 등)의 공식 가이드 페이지 존재 여부.
- 색 역할 페이지에 적힌 역할 전체 목록을 사이트 본문 기준으로 하나씩 대조하지는 않음(웹 토큰 파일 기준).
- Figma 키트 자체 파일 내용(로그인 필요해서 열지 않음).
