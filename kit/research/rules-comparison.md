# 디자인 규칙 비교표 — Material 3 | Apple HIG | shadcn/ui | Chakra v3

- 확인한 날짜: 2026-12-16
- 출처 / 라이선스
  - Material 3: m3.material.io 각 페이지 + material-web·androidx 토큰 원본 → 상세와 URL은 `04-material-3.md`. 가이드는 Apache 2.0 또는 CC BY 4.0, material-web 코드는 Apache-2.0.
  - Apple HIG: developer.apple.com/design/human-interface-guidelines (DocC JSON) → 상세는 `05-apple-hig.md`. © Apple, 사이트 이용 약관상 복제·재게시 불가 → 요약·수치만 인용.
  - WCAG/MDN 관련 행은 `09-a11y-and-mobile-web.md`.
  - shadcn/ui, Chakra v3 열은 이번 조사 범위가 아님 → `01-shadcn-ui.md`, `02-chakra-ui.md` 참조.
- 표기: "정의 없음" = 해당 문서에서 그런 체계를 찾지 못함 / "확인하지 못함" = 있을 수 있으나 검증 못 함.

| 규칙 | Material 3 | Apple HIG | shadcn/ui | Chakra v3 |
|---|---|---|---|---|
| 기본 간격 단위 | **8dp** (`space100 = 8dp`, 배수로 확장) | 정의 없음(전역 간격 단위는 찾지 못함). 컨트롤 주변 여백: 테두리 있으면 약 12pt, 없으면 약 24pt | → 01 참조 | → 02 참조 |
| 간격 스케일 | 8dp 척도에서 자주 쓰는 값만 토큰화. 패딩·갭·마진 3종. 토큰 전체 목록은 확인하지 못함. 현재 Compose에만 구현 | 정의 없음. 시스템 레이아웃 가이드(표준 여백·읽기 폭)를 쓰라고 함 | → 01 참조 | → 02 참조 |
| 타입 스케일 | 5역할 × 3크기 = 15 기본 + 15 강조. 57/45/36 · 32/28/24 · 22/16/14 · 16/14/12 · 14/12/11 (px, Display→Label) | iOS Dynamic Type 11스타일 × 12단계. 기본(Large): Large Title 34, Title1 28, Title2 22, Title3 20, Headline 17 semibold, Body 17, Callout 16, Subhead 15, Footnote 13, Caption1 12, Caption2 11 pt | → 01 참조 | → 02 참조 |
| 본문 기본 크기 | body-large 16 / 24 | Body 17 / 22 pt (iOS 최소 11pt) | → 01 참조 | → 02 참조 |
| 글꼴 | Roboto(brand·plain 토큰, 교체 가능). 굵기 400/500/700 | SF Pro(시스템), SF Compact, SF Mono, New York(세리프). 웹에서 쓰려면 라이선스 별도 확인 필요 | → 01 참조 | → 02 참조 |
| 코너 반경 스케일 | 0 / 4 / 8 / 12 / 16 / 20 / 28 / 32 / 48 / full — 10단계 | 확인하지 못함(전역 스케일 없음. visionOS 버튼 크기 단계만 확인) | → 01 참조 | → 02 참조 |
| 고도 표현 | 레벨 0–5 = 0/1/3/6/8/12dp. 그림자 + 표면 톤 차이(surface-container 5단계). surface tint 폐기 | 그림자 단계 없음. **재질(material)**로 층 구분: Liquid Glass(기능 층, regular/clear) + 표준 재질 4단계(ultra-thin·thin·regular·thick) | → 01 참조 | → 02 참조 |
| 상태 레이어 | 콘텐츠 색 오버레이. hover 8%, focus 10%, pressed 10%, dragged 16% (material-web 옛 값 focus·pressed 12%), disabled 콘텐츠 38%·컨테이너 12% | 정의 없음(시스템 컴포넌트가 자체 처리) | → 01 참조 | → 02 참조 |
| 포커스 표시 | material-web 포커스 링: 3px, 바깥 2px, 색 secondary, 요소 모양 따라감 | macOS `keyboardFocusIndicatorColor`(키보드 포커스 링 색) 존재. iOS 웹뷰 관련 수치는 확인하지 못함 | → 01 참조 | → 02 참조 |
| 터치 타깃 | **48×48dp**(약 9mm), 상태 레이어 40dp. 포인터 44×44dp | iOS **44×44pt** 기본, **28×28pt** 최소. visionOS 60×60 | → 01 참조 | → 02 참조 |
| 브레이크포인트 | Compact <600, Medium 600–839, Expanded 840–1199, Large 1200–1599, Extra-large ≥1600 (dp). 높이: <480 / 480–899 / ≥900 | 크기 등급 compact / regular (가로·세로 각각). 숫자 경계 없음. 기기·방향이 아니라 남은 공간 기준 | → 01 참조 | → 02 참조 |
| 모션 지속시간 | short 50–200, medium 250–400, long 450–600, extra-long 700–1000ms (각 4단계, 50ms 간격). 새 체계는 지속시간 대신 스프링 | 수치 없음. "짧고 정확하게, 기다리게 하지 말 것" | → 01 참조 | → 02 참조 |
| 이징 | standard (0.2,0,0,1), standard-decelerate (0,0,0,1), standard-accelerate (0.3,0,1,1), emphasized-decelerate (0.05,0.7,0.1,1), emphasized-accelerate (0.3,0,0.8,0.15). **M3 Expressive 스프링**: expressive/standard 스킴 × spatial/effects × fast/default/slow (예: expressive default spatial 감쇠 0.8·강성 380) | 수치 없음. 시스템 컴포넌트·Liquid Glass가 자체 스프링 모션 사용. watchOS는 자동 이징 | → 01 참조 | → 02 참조 |
| 동작 줄이기 | M3 공식 지침 페이지는 확인하지 못함 | Reduce Motion 시: 자동·반복 애니메이션 줄이기, 스프링 단단하게, 이동 전환을 페이드로, z축·블러 애니메이션 피하기 | → 01 참조 | → 02 참조 |
| 다크 모드 | 같은 역할 이름에 라이트/다크 스킴이 다른 톤 할당. 기본 정적 스킴 + 동적 색. fixed 계열은 테마 무관 | 의미 기반 dynamic 색이 라이트/다크/고대비에 자동 적응. 4가지 모두 대비 확인 | → 01 참조 | → 02 참조 |
| 색 역할 이름 | `primary / on-primary / primary-container / on-primary-container`, secondary·tertiary·error 동일 구조, `surface`, `surface-container-{lowest,low,,high,highest}`, `surface-dim/bright`, `outline(-variant)`, `inverse-*`, `*-fixed(-dim)`, `scrim`, `shadow` | 배경: `systemBackground / secondary / tertiary`, `systemGroupedBackground` 계열. 전경: `label, secondaryLabel, tertiaryLabel, quaternaryLabel, placeholderText, separator, opaqueSeparator, link`. 강조색 12개(red…brown) + systemGray~Gray6 | → 01 참조 | → 02 참조 |
| 토큰 이름 규칙 | `md.ref.*` / `md.sys.*` / `md.comp.*` (CSS 변수는 `--md-sys-color-primary`) | 토큰 체계 없음. 플랫폼 API 이름(UIKit/SwiftUI) | → 01 참조 | → 02 참조 |
| 대비 기준 | (색 역할 쌍을 쓰면 대비 확보되도록 설계, 수치는 이번에 확인 안 함) | 17pt 이하 4.5:1, 18pt 이상 3:1, 굵은 글자 3:1. WCAG·APCA 언급 | → 01 참조 | → 02 참조 |
| 글자 확대 | 정의는 확인하지 못함 | 최소 200%까지 확대 지원(watchOS 140%), Dynamic Type AX1–AX5 | → 01 참조 | → 02 참조 |

## 5812 UI KIT 결정에 필요한 충돌 지점 (조사자 메모)

1. **터치 타깃**: M3 48 vs Apple 44 vs WCAG 24(AA). 웹뷰 앱이 iOS·Android 둘 다이므로 기본 44px, 밀집 UI 최소 24px(+간격 예외)로 두는 안을 검토할 만함.
2. **본문 크기**: M3 16 vs iOS 17. 입력창은 iOS 확대 때문에 16px 이상 필수.
3. **간격 단위**: M3만 8dp를 명시. Tailwind 기본(4px 단위)과 맞추려면 4px 하위 단위를 허용하는지 정해야 함.
4. **모션**: M3도 이징→스프링으로 이동 중. CSS 전환용 이징 토큰과 JS 스프링 토큰을 같이 둘지 결정 필요.
5. **상태 레이어 값**: 출처마다 다름(10% vs 12%).

참고(플랫폼 공통 기준): WCAG 2.2 — 2.5.8(AA) 타깃 최소 **24×24 CSS px**, 2.5.5(AAA) 44×44, 1.4.3 글자 대비 4.5:1(큰 글자 3:1), 1.4.11 비텍스트 대비 3:1. 자세한 내용은 09 문서.

## 확인하지 못한 것

- M3 간격 토큰 전체 목록, M3의 Reduce motion 지침, M3 색 역할 쌍의 대비 수치.
- Apple의 전역 코너 반경·간격 체계(HIG에 없는 것으로 보이나 단정하지 않음), iOS 포커스 표시 규칙, 시스템 색 실제 값.
- SF Pro를 웹에서 쓸 수 있는 라이선스 조건.
- shadcn/ui, Chakra v3 열(이번 범위 밖, 01/02 문서 참조).
