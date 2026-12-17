# REPORT · 5812 UI KIT 1안 보고서 (통합 전 기록)

> 이 문서는 통합 전에 Claude 안을 제출할 때 쓴 보고서이며, 숫자는 그때의 것이다(레지스트리 19항목, 캡처 18장, 원시 토큰 110). 지금 상태와 숫자는 [INTEGRATION.md](INTEGRATION.md)와 [code/README.md](code/README.md)를 본다.

작성: Claude (Opus 5.5) · 2026-12-16 · 폴더 `proposals/claude/` (이 폴더 밖은 읽거나 쓰지 않음. git 작업 없음)

## 세 줄 요약

1. CI 로고의 평면 입체(정면·윗면·옆면)를 **블록 높이(depth)** 라는 하나의 조형 규칙으로 바꿔 KIT 의 서명으로 삼았다. DTCG 토큰 한 벌에서 CSS 변수, Tailwind v4 테마, React 컴포넌트 32개, 상황별 화면 10개, 3D 까지 한 줄기로 이어진다.
2. `npm run build` 하나로 토큰 생성 → 대비 72쌍 검사(미달 0) → 타입 검사 → shadcn 레지스트리 19항목 생성·검사 → 빌드가 돈다. 캡처 18장에서 콘솔 오류는 0이었다. 빈 프로젝트에 `shadcn add …/checkout.json` 을 실행해 실제 설치와 타입 통과까지 확인했다.
3. 아직 하지 않은 것: 실기기·웹뷰 시험, 스크린 리더 확인, 헤드리스 층(Base UI) 연결, P0 중 컴포넌트 10개와 상황 4개. 서체 이름은 CI 에서 확인하지 못했다.

---

## 1. 만든 것

| 산출물 | 내용 |
|---|---|
| [PLAN.md](PLAN.md) | 접근 방식 6가지, 작업 순서, 일부러 하지 않은 것 |
| [research/](research/README.md) | 출처별 기록 10개(shadcn·Chakra·Astryx·M3·HIG·Motion/GSAP·R3F·awwwards·접근성/모바일 웹·헤드리스 층), 상황별 구성 25개, **컴포넌트 대조표 132행 × 8개 출처 + KIT 열**(`00-component-matrix.md`, 스크립트로 합침), 효과 62개, 규칙 비교, 출처·라이선스 표, 읽은 스킬 6개와 고정 커밋 |
| [SYSTEM.md](SYSTEM.md) | 원칙 5, 계층 5단, 규칙 비교에서 정한 5812 결정 17개, 이름 규칙, 조합 규칙 11개, 헤드리스 층·의존성 정책, 테마 교체 3단계, 접근성·모바일 기준, 가져다 쓰는 법(복사 / shadcn 레지스트리), Figma 변수 구조 제안 |
| [CATALOG.md](CATALOG.md) | 기본 요소 14, 컴포넌트(6개 무리) 각각의 목적·변형·상태·조합 규칙·P0~P2·구현 여부, 패턴 8, 상황별 구성 22개 |
| [MOTION.md](MOTION.md) | 판단 순서 4개, 시간 7·곡선 6·스프링 5 토큰, 등급 full/lite/off 판정과 효과별 동작, 효과 24행의 도구·시간·등급별 동작·구현 여부, 쓰지 않는 경우 9개, 저사양 전략, 3D 규칙, GSAP 라이선스 |
| [tokens/](tokens/README.md) | 원본 JSON 6개, 빌드 스크립트(외부 패키지 없음), 대비 검사, 생성물(CSS 변수, Tailwind `@theme`, TS, 참조를 푼 JSON) |
| [code/](code/README.md) | Vite 8 + React 19.3 + Tailwind 4.3. KIT 소스 `src/kit/`와 미리보기 앱, 레지스트리 빌드·검사, 캡처 스크립트, 캡처 18장 |
| [skill/SKILL.md](skill/SKILL.md) | 에이전트용: 시작 전 확인, 지켜야 할 규칙(색, 블록, 조합, 폼·autocomplete 표, 모바일, 기다림, 움직임), 작업 순서, 끝내기 전 점검 10개, KIT 에 없는 것을 만드는 법 |

### 코드에 있는 것

- **기본 요소**: `depth-1~4`/`depth-press`(블록 높이), `float-1~3`, `state-layer`, `hit-area`(44px), `chamfer`, 안전 영역 유틸리티(`pt-safe`, `pb-safe-N` 등), `nums`, `dark:`/`calm:` 변형, `cn`, `useMotionTier`/`t`/`move`, `useTheme`/`setTheme`, `useDelayed`, `useOnline`
- **컴포넌트 32**(+ 클래스 함수 buttonClasses):
  - 행동: Button(5 variant × 4 size, loading), IconButton, buttonClasses
  - 입력: Field, TextField, PasswordField, Select, Checkbox, Switch, RadioCards, OtpField
  - 오류 요약: ErrorSummary
  - 이동: Tabs, TabPanel, SegmentedControl, TopBar, BottomNav, ListGroup, ListItem
  - 겹침 층: Dialog(브라우저 기본 `<dialog>`), Sheet(끌어 닫기), Toaster/toast
  - 보여 주기: Card, Avatar, Divider, Stat, BrandCube
  - 피드백: Spinner, Skeleton, Progress, Badge, Alert, EmptyState
- **상황별 구성 10**:
  - 로그인·가입: AuthScreen
  - 비밀번호 재설정(시트 안 3단계)
  - 결제: CheckoutScreen
  - 주문 완료: OrderComplete
  - 로더: BlockLoader, ListSkeleton, LongTask, InlineLoading
  - 빈 화면: EmptyFirstUse, EmptySearch
  - 오류: ErrorScreen(404, 500, offline, 403), OfflineBanner
  - 온보딩
  - 설정
  - 랜딩 히어로: GSAP SplitText·ScrollTrigger와 R3F 블록, 움직임을 끄면 정지 SVG
- **움직임 예제**: 목록 추가·삭제(layout), 펼침, 누름, 숫자 바뀜, 쉬운 곡선 비교, 등급·신호 표시

## 2. 확인한 것 (직접 돌려 본 결과)

| 확인 | 방법 | 결과 |
|---|---|---|
| 토큰 빌드 | `node tokens/build.mjs` | 원시 110, 의미 49×2, 글자 14, 컴포넌트 17. 참조 누락·순환과 밝음/어두움 키 불일치를 검사하고 통과 |
| 대비 | `node tokens/check-contrast.mjs` | 72쌍 미달 0(처음에는 `fg-subtle` 이 4.05·4.497로 미달 → gray 500·600 값을 조정해 해결) |
| 타입 | `tsc --noEmit` (strict) | 오류 0 |
| 레지스트리 | `npm run registry` | 19항목. 공식 `registry-item.json` 스키마(2026-12-16 받음)의 type 값, 속성 이름, 필수 필드, `registry:file` 의 target 필수 규칙을 검사하고 통과 |
| 레지스트리 실제 설치 | 빈 시험 프로젝트에 `shadcn@4.24.1`을 로컬로 설치하고 `shadcn add http://127.0.0.1:4812/r/checkout.json --yes` 실행 | 파일 12개 생성, 의존성 설치, 설치된 파일로 `tsc` 통과. 다른 점은 `cn.ts` 첫 줄 주석이 빠진 것 하나. 시험 폴더는 지움 |
| 빌드 | `vite build` | 성공. 첫 화면 JS 545KB(gzip 186KB), CSS 69KB(gzip 13KB), 3D 묶음 921KB(gzip 244KB, 따로 불러옴, 크기 경고 1건) |
| 화면 | `npm run shots`: 설치된 Edge를 playwright-core로 띄움 | 18장(데스크톱 1440, 모바일 390×844, 밝음·어두움, 움직임 off 포함). 콘솔 오류 0 |
| 눈으로 확인 | 캡처 열람 | 아래 버그 6건을 캡처로 찾아 고쳤다 |

**캡처로 찾아 고친 버그 6건**
1. Tailwind v4 내장 `block-*`(block-size)와 내 `block-1~4` 이름이 겹쳐 버튼 높이가 8px로 찌그러졌다 → `depth-*` 로 이름을 바꿨다.
2. 설정 화면의 테마 표시가 실제 테마와 달랐다(훅마다 상태를 따로 가짐) → 전역 저장소 `lib/theme.ts` 로 해결.
3. 결제 화면에서 아래 결제 막대가 BottomNav 와 겹쳤다 → 집중 흐름에서는 BottomNav 를 숨기는 규칙을 만들고 적용했다.
4. 미리보기 머리 막대가 모바일 화면을 가렸다.
5. favicon 404 콘솔 오류.
6. 대비 미달 2쌍.

## 3. 못 한 것 · 확인하지 못한 것

| 항목 | 상태 |
|---|---|
| 실제 휴대폰, iOS WKWebView, Android WebView | **안 함.** 안전 영역 값, `interactive-widget` 지원(특히 iOS), 화면 키보드에 가려지는지, 시트 끌기 감각 모두 미확인 |
| 스크린 리더(VoiceOver, TalkBack, NVDA) | **안 함.** ARIA 속성은 넣었지만 실제 낭독은 듣지 않았다 |
| 저사양 실기기 프레임 수 | **안 함.** 등급 판정 기준(코어 4 이하, 메모리 3GB 이하)은 조사에 근거한 제안값이다 |
| Safari·Firefox | **안 함**(Edge만) |
| 헤드리스 층(Base UI) 연결 | **안 함.** 제안만 했다. 콤보박스, 메뉴, 팝오버, 툴팁이 없는 이유 |
| P0 남은 것 | 컴포넌트 10개(Link, Textarea, SearchField, Combobox, Tooltip, Popover/DropdownMenu, Tag, Accordion, Table, SkipNav), 상황 4개(검색, 알림, 표·목록, 장바구니) |
| 서체 | CI 파일에서 서체 이름을 찾지 못해 Pretendard를 임시로 넣었다(`brand.json` 에 표시). Pretendard 라이선스(OFL)는 저장소 표기만 봤고 라이선스 파일은 직접 열지 않았다 |
| CI 의 05/09/10 로고 변형 색 | 일부 변형의 색 값은 읽지 못했다. 7색 사이의 단계(indigo 100·400~700, gray)는 **추정해 채운 값**이다 |
| Figma 변수 값 읽기 | `get_variable_defs` 가 선택된 노드가 없어 실패했다. 색은 CI 화면 캡처와 coordinator 의 `_shared/brand.md` 로 맞췄다(두 값이 일치) |
| `web-design-guidelines` 스킬 | 원본 지침을 받아 점검하지 않았다(스킬은 주소만 담고 있음) |
| 레지스트리를 실제 호스팅에 올리기 | 안 함(외부 게시 금지). 로컬 미리보기 서버로만 시험했다 |
| 자동 시각 회귀 | 캡처 스크립트는 있지만 비교(이전 캡처와 차이 확인)는 없다 |

## 4. 강점 3가지

1. **브랜드가 컴포넌트까지 이어진다.** 쓰는 색 외에 CI 의 조형 자체가 규칙이 됐다. 주요 버튼은 라벤더 면 위에 서 있고 누르면 그 면 속으로 들어간다. 선택된 선택지와 완료 그림도 같은 언어를 쓴다. 3D 히어로도 같은 평면 입체를 직교 카메라와 단색 면으로 그리고, 정지 SVG 대체물도 같은 구도다. 다른 KIT 의 평균이 아니라 5812 것으로 보인다.
2. **규칙이 기계로 검사된다.**
   - 기본 팔레트와 글자 크기를 지워서 의미 토큰 밖의 색은 쓸 수 없다.
   - 밝음/어두움 키 일치와 대비 72쌍을 빌드 때 검사한다.
   - 레지스트리 의존성은 import 를 읽어 자동으로 채운다.
   - 빌드가 하나라도 실패하면 멈춘다.
   - 브랜드를 바꿀 때는 `brand.json` 한 파일만 고치면 되고, 대비 검사가 같이 돈다.
3. **웹뷰 앱 기준과 움직임 등급이 기본값에 들어 있다.**
   - 모바일 기본값: 44px, 안전 영역 유틸리티, `dvh`, 16px 입력, autocomplete 표, 집중 흐름에서 탭 막대 숨김.
   - 움직임: 모든 효과에 full/lite/off 동작이 정해져 있고, 하나의 Provider 가 Motion 과 CSS 와 3D 를 함께 제어한다.
   - 배포: shadcn 레지스트리로 내보내서 다른 프로젝트에 한 줄로 가져갈 수 있고, 실제 설치까지 확인했다.

## 5. 약점

- **컴포넌트 수가 적다**(32개). 콤보박스, 메뉴, 툴팁, 표처럼 업무 화면에 꼭 필요한 것이 빠져 있다.
- **3D 묶음이 무겁다**(gzip 244KB). drei 에서 `PerformanceMonitor` 하나만 쓰는데 묶음이 크다. drei 를 빼고 직접 구현하면 크게 줄어들 것으로 보인다(측정 안 함).
- **같은 `name` 의 폼을 한 화면에 두 번 그리면 id 가 겹친다.** `id = name` 규칙 때문이다. 문서에 금지로 적었을 뿐 코드로 막지는 않았다.
- **블록 높이 규칙은 사람이 지켜야 한다.** "한 화면 1~2곳"을 검사하는 도구가 없다.
- **`tailwind-merge` 를 쓰지 않는다.** 사용자가 `className` 으로 색을 덮어쓰면 순서에 따라 결과가 달라질 수 있다. 의도한 선택이지만 실수의 여지가 남는다.
- **문구가 예시 수준이다**(결제 보안 안내 등은 "(예시 문구)"로 표시). 법무·결제사 확인이 필요하다.

## 6. 혼자 정한 것 (질문하지 않고 결정)

| 결정 | 이유 |
|---|---|
| 깊이 유틸리티 이름을 `depth-*` 로 함 | `block-*` 는 Tailwind v4 내장 유틸리티와 충돌 |
| 서체 Pretendard(임시) | 홈페이지와 같다. 바꿀 곳은 `brand.json` 한 곳 |
| 간격 4px 단위 | Tailwind `--spacing` 과 같게. M3 의 8dp는 "자주 쓰는 값"으로만 반영 |
| 터치 44px | iOS·Android 웹뷰 공통 최소. M3 48과 WCAG 24 사이 |
| Dialog 와 Sheet 는 브라우저 기본 `<dialog>` | 초점 가둠, Esc, 맨 위 층을 브라우저가 처리해서 의존성이 0 |
| 복잡한 위젯은 Base UI 를 제안 | MIT, shadcn 의 기본 헤드리스 층(2026-07~), `data-*` 상태로 Tailwind 와 잘 맞음 |
| GSAP 는 의존성으로만 | 오픈소스 라이선스가 아님 → 묶어서 다시 배포하지 않음 |
| `tailwind-merge` 를 쓰지 않음 | 조합 규칙 2(덮어쓰기는 배치까지)로 충돌을 예방. 의존성과 용량이 줄어든다 |
| Lenis(부드러운 스크롤)를 쓰지 않음 | 웹뷰의 기본 스크롤 감각과 충돌하고 접근성 위험이 있음 |
| 미리보기 서버를 `127.0.0.1` 에만 연다 | 처음에 0.0.0.0 으로 열려서 바로잡음. 휴대폰 시험은 `npm run dev -- --host` 로 직접 열도록 안내 |

## 7. 합칠 때 가져가면 좋은 것 (coordinator 께)

우선순위 순:

1. **블록 높이 체계**(`depth-1~4`, `depth-press`, `float-1~3` 의 구분, "한 화면 1~2곳" 규칙). 위치는 `tokens/source/primitive.json`의 `depth`, `code/src/kit/styles/kit.css`, SYSTEM.md 3·5장. 다른 안의 컴포넌트를 쓰더라도 이 층만 얹으면 5812 다움이 생긴다.
2. **토큰 파이프라인**: `tokens/build.mjs` 와 `check-contrast.mjs`. 외부 패키지가 없고, 밝음/어두움 키 검사, 대비 검사, Tailwind v4 기본값 지우기(`initial`)가 들어 있다. 다른 안의 토큰 값을 넣어도 그대로 돈다.
3. **shadcn 레지스트리 빌더**: `code/scripts/build-registry.mjs` 와 `check-registry.mjs`. import 를 읽어 의존성을 자동으로 채우고, 실제 `shadcn add` 설치까지 확인했다. 합친 KIT 에도 그대로 쓸 수 있다(`src/kit` 경로만 맞추면 됨).
4. **움직임 등급**: `code/src/kit/lib/motion.tsx`(`MotionTierProvider`, `t`, `move`)와 `calm:` 변형, MOTION.md 3·4장 표.
5. **폼 규칙 세트**: `Field` 와 `ErrorSummary`(id = name 연결), `OtpField`(입력 한 칸 + 칸 나눈 겉모습), autocomplete 표(skill/SKILL.md), 결제 화면 구성.
6. **컴포넌트 대조표**: `research/00-component-matrix.md` 132행과 합치는 스크립트(`research/tools/merge-matrix.mjs`). 합친 KIT 의 "무엇이 빠졌나"를 점검하는 기준으로 쓸 수 있다.
7. **캡처 스크립트**: `code/scripts/screenshots.mjs`. 브라우저를 내려받지 않고 설치된 Edge/Chrome 을 쓰며, 콘솔 오류도 수집한다.

다른 안과 비교해서 고르면 좋은 것: 컴포넌트 수와 헤드리스 층 연결(내 안은 적음), Figma 쪽 구조, 실기기 확인 여부.

## 8. 파일 지도

```
proposals/claude/
├─ PLAN.md · SYSTEM.md · CATALOG.md · MOTION.md · REPORT.md
├─ research/   README.md(목차·출처·라이선스) · 00-component-matrix.md · 01~11 · effects-catalog.md · rules-comparison.md · patterns-matrix.md · matrix-part-*.md · tools/merge-matrix.mjs
├─ tokens/     README.md · source/*.json · build.mjs · check-contrast.mjs · dist/*
├─ code/       README.md · src/kit/** · src/preview/** · scripts/* · public/r/*.json · screenshots/*.png
└─ skill/      SKILL.md
```
