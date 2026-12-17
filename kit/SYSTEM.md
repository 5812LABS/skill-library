# 5812 UI KIT · 설계안

> 한 줄: **확정 CI의 '평면 입체 블록'을 조형 원리로 삼은, React + Tailwind v4 복사형 디자인 시스템.** 토큰 한 벌에서 버튼·결제창·3D 장면까지 한 줄기로 이어지고, 웹과 앱 웹뷰에서 같은 모양으로 기기 성능에 맞춰 움직인다.
>
> 함께 보는 문서: 목록과 우선순위는 [CATALOG.md](CATALOG.md), 움직임·3D 는 [MOTION.md](MOTION.md), 근거는 [research/](research/README.md), 동작하는 코드는 [code/](code/README.md), 에이전트용 규칙은 [skill/SKILL.md](skill/SKILL.md). 화면을 만드는 순서와 채점 기준은 [5812 디자인 작업 지침](../design/WORKFLOW.md)이 정하고, 이 문서와 다르면 지침을 따른다. 네 안을 합친 기록은 [INTEGRATION.md](INTEGRATION.md).

---

## 1. 설계 원칙 다섯 가지

| # | 원칙 | 화면에서 이렇게 보인다 |
|---|---|---|
| 1 | **깊이는 흐림이 아니라 면으로.** CI 로고는 정면·윗면·옆면을 색으로만 나눈다. KIT 도 강조할 것에는 흐린 그림자 대신 45도로 쌓은 단색 면(**블록 높이, depth**)을 준다. | 주요 버튼·강조 카드 오른쪽 위에 라벤더 면이 붙고, 누르면 버튼이 면 속으로 들어간다. |
| 2 | **용감함은 한 곳에.** 블록 높이는 한 화면에 1~2곳. 나머지는 테두리·바탕색만 쓰는 조용한 평면. | 주요 버튼은 화면에 하나. 카드 대부분은 `plain`. |
| 3 | **웹이 곧 앱.** 모바일 웹뷰가 기본 환경이다. | 터치 44px, 안전 영역, 입력 16px, `dvh`, 화면 키보드, 아래 고정 버튼이 기본값으로 들어 있다. |
| 4 | **움직임은 등급으로.** `full / lite / off` 세 등급을 하나의 훅이 정하고, 모든 효과는 세 등급에서 각각 어떻게 되는지 정해져 있다. | 움직임 줄이기를 켜면 이동이 사라지고 색·투명도만 남는다. 3D 는 정지 그림이 된다. |
| 5 | **이름이 곧 규칙.** 화면 코드는 의미 토큰 이름만 쓴다. Tailwind 기본 팔레트는 지워져 있어 `blue-500` 같은 임의 색을 쓸 수 없다. | 테마·브랜드를 바꿔도 화면 코드는 한 줄도 바뀌지 않는다. |

---

## 2. 계층 구조

```
            ┌──────────────────────────────────────────────────────────┐
 5 상황별   │ AuthScreen · CheckoutScreen · States(로더/빈/오류) ·      │  src/kit/patterns/
   구성     │ Onboarding · SettingsScreen · LandingHero                 │  src/kit/motion/
            └───────────────▲──────────────────────────────────────────┘
            ┌───────────────┴──────────────────────────────────────────┐
 4 패턴     │ ErrorSummary · Field(라벨+힌트+오류) · 폼 검증 흐름 ·      │  src/kit/components/
            │ 지연 로더(useDelayed) · 테마/움직임 전환                  │  error-summary.tsx 등
            └───────────────▲──────────────────────────────────────────┘
            ┌───────────────┴──────────────────────────────────────────┐
 3 컴포넌트 │ Button · TextField · Checkbox · Switch · RadioCards ·      │  src/kit/components/
            │ Tabs · SegmentedControl · Dialog · Sheet · Toast · Card … │
            └───────────────▲──────────────────────────────────────────┘
            ┌───────────────┴──────────────────────────────────────────┐
 2 기본요소 │ CSS 유틸리티: depth-1~4 · depth-press · state-layer ·      │  src/kit/styles/kit.css
            │ hit-area · chamfer · pt/pb-safe · nums                     │  src/kit/lib/
            │ 변형: dark: · calm:   JS: cn · useMotionTier · useTheme · t│
            └───────────────▲──────────────────────────────────────────┘
            ┌───────────────┴──────────────────────────────────────────┐
 1 토큰     │ brand.json → primitive → semantic(light/dark) →           │  tokens/source/*.json
            │ typography · component  ⇒ CSS 변수 · Tailwind @theme · TS │  → tokens/dist, src/kit/tokens
            └──────────────────────────────────────────────────────────┘
```

**의존 방향은 아래로만.** 컴포넌트는 패턴을 모르고, 토큰은 컴포넌트를 모른다. 같은 층끼리는 기댈 수 있다(Button → Spinner). 이 방향은 레지스트리 빌드가 import 를 읽어 `registryDependencies` 로 드러내므로 검사할 수 있다(`code/public/r/*.json`).

### 2.1 토큰 세 겹

| 겹 | 파일 | 예 | 누가 쓰나 |
|---|---|---|---|
| 브랜드 | `tokens/source/brand.json` | `brand.front = #13236B` | primitive 만 참조 |
| 원시(primitive) | `primitive.json` | `color.indigo.800 → {brand.front}`, `radius.md = 6px`, `duration.base = 220ms` | semantic, 유틸리티 |
| 의미(semantic) | `semantic.light.json` / `semantic.dark.json` | `color.primary → {color.indigo.800}` (어두움: `{color.indigo.300}`) | **화면 코드** |
| 글자 | `typography.json` | `text.title-lg = 20px/1.4/700/-0.01em` | 화면 코드 |
| 컴포넌트 | `component.json` | `control.h-lg = 48px`, `control.touch-min = 44px` | 여러 컴포넌트가 함께 쓰는 값만 |

밝음/어두움 파일은 키가 정확히 같아야 하며 빌드가 검사한다. 대비는 `tokens/check-contrast.mjs` 가 72쌍(글자 4.5:1, 경계·초점 3:1)을 검사한다 → [tokens/dist/contrast-report.md](tokens/dist/contrast-report.md).

---

## 3. 디자인 규칙 (출처 비교 → 5812 결정)

근거 표: [research/rules-comparison.md](research/rules-comparison.md). M3 = Material 3, HIG = Apple, WCAG = 2.2.

| 규칙 | 출처들 | **5812 결정** | 이유 |
|---|---|---|---|
| 간격 단위 | M3 8dp, Tailwind 4px | **4px 단위**, 자주 쓰는 값 4·8·12·16·20·24·32·40·48·64 | Tailwind `--spacing`(0.25rem)과 일치 → `p-4`=16px 그대로. 8의 배수를 우선 쓰고 4는 촘촘한 곳에만 |
| 서체 | M3 Roboto, HIG SF | **Pretendard Variable**(임시), 숫자는 `nums`(고정폭 숫자) | 홈페이지와 같음. CI 파일에서 서체 이름은 확인 못 함 → `brand.font.sans` 한 곳만 바꾸면 됨 |
| 글자 크기 | M3 본문 16, HIG 17 | 본문 16(`body-md`), 긴 글 18, 입력칸 **16 이상 강제** | iOS 입력 확대 방지. 한글 줄 간격은 영문 체계보다 넉넉히(1.6~1.7) |
| 한글 줄바꿈 | — | `word-break: keep-all` + `overflow-wrap: anywhere`, 제목 `text-wrap: balance` | 어절 단위로 끊고 긴 주소·영문은 넘치지 않게 |
| 색 | M3 역할 쌍, HIG 의미 색 | 의미 토큰 49개. `primary`=CI 로고 정면, `face`=옆면, `face-top`=윗면, `canvas`=밝은 배경 `#F3F2FA`, 어두움 `canvas`=`#0D1240` | CI 7색을 기준점으로 단계 채움(채운 값은 '추정'이라고 표시) |
| 회색 | — | 라벤더 빛이 도는 회색 | 순수 회색은 네이비 브랜드와 온도가 어긋남 |
| 높낮이 | M3 0~5단 그림자, HIG 재질 | **두 종류**: 블록 `depth-1~4`(2/3/5/8px 단색 45도 면) · 뜸 `float-1~3`(네이비 빛 부드러운 그림자) | 블록 = 누를 수 있는 강조(브랜드 서명), 뜸 = 겹쳐 뜨는 층(메뉴·대화상자). 섞지 않는다 |
| 모서리 | M3 0~48 10단 | `xs 2 · sm 4 · md 6 · lg 10 · xl 14 · 2xl 20 · full` + 장식용 `chamfer`(45도 깎기) | CI 가 각졌으므로 작게. 바깥 그릇일수록 크게: 버튼 md, 카드 lg, 대화상자 xl, 시트 위 2xl |
| 상태 | M3 hover 8 / focus 10 / pressed 10% | `state-layer`: 호버 8%, 누름 16%(어두움 8/12%) 덧씌움. 주요 버튼만 색 자체가 바뀌고 면 속으로 눌림 | 채움 색을 여러 벌 만들지 않고 한 층으로 해결 |
| 초점 | M3 3px 링 | 2px `ring` 색 외곽선, 2px 띄움, `:focus-visible` 에만. 입력칸은 테두리색 + 3px 옅은 고리 | 대비 3:1 이상 검사 통과(밝음 `#6264C4`, 어두움 `#BABBFF`) |
| 비활성 | M3 38% | 회색 계열로 바꿈(투명도 대신) + `cursor-not-allowed`. 진행 중 버튼은 `aria-disabled`(초점 유지) | 투명도는 어두운 바탕에서 대비가 들쭉날쭉 |
| 터치 대상 | M3 48dp, HIG 44pt, WCAG 24px | **44px**(`touch-min`). 시각 크기가 작으면 `hit-area` 로 누르는 범위만 넓힌다 | iOS·Android 웹뷰 공통. 촘촘한 데스크톱 표는 32px 허용 |
| 컨트롤 높이 | — | sm 32 · md 40(데스크톱 기본) · lg 48(모바일 기본) · xl 56(아래 고정 주요 버튼) | |
| 화면 너비 | M3 600/840/1200, Tailwind 640/768/1024 | Tailwind 기본 + `xs 360`. 창 등급: compact < 768 ≤ medium < 1024 ≤ expanded | Tailwind 와 어긋나지 않게 |
| 움직임 | M3 50~1000ms·스프링, HIG 짧게 | 시간 6단(100/160/220/300/420/700), 곡선 6개, 스프링 5개. UI 는 300ms 이하 | [MOTION.md](MOTION.md) |
| 움직임 줄이기 | HIG: 이동→페이드 | 등급 `off`: 이동·확대 0, 색·투명도만. `lite`: 짧은 전환만, 스크롤 연출·3D 애니메이션 없음 | |
| 어두운 화면 | M3 같은 역할 다른 톤 | `data-theme="dark"` 또는 시스템 설정. 어두움의 주 색은 라벤더(CI 10 나이트 사인) | |
| z 순서 | — | sticky 100 · header 200 · overlay 300 · modal 400 · popover 500 · toast 600 · tooltip 700 | |

---

## 4. 이름 규칙

| 대상 | 규칙 | 예 |
|---|---|---|
| 토큰 경로(JSON) | 점으로 잇는 소문자, 묶음→이름 | `color.indigo.800`, `duration.base`, `control.h-lg` |
| CSS 변수 | `--k-` + 경로를 `-` 로 | `--k-color-primary`, `--k-duration-base`, `--k-depth-shadow-2` |
| Tailwind 클래스 | Tailwind 이름공간 그대로 | `bg-primary`, `text-fg-muted`, `text-title-lg`, `rounded-lg`, `shadow-float-2`, `duration-base`, `ease-out`, `z-modal` |
| KIT 유틸리티 | 짧은 명사 | `depth-2`, `depth-press`, `state-layer`, `hit-area`, `chamfer`, `pb-safe-4`, `nums` |
| 변형 | 상황 이름 | `dark:`, `calm:`(움직임 줄일 때) |
| 키프레임 | `k-` 접두어 | `k-spin`, `k-shimmer` |
| 컴포넌트 | 파스칼, 역할 명사 | `TextField`, `RadioCards`, `ErrorSummary` |
| 상황별 구성 | `~Screen` 또는 상황 이름 | `AuthScreen`, `CheckoutScreen`, `Onboarding` |
| 속성(props) | 공통 어휘만 | 모양 `variant`, 크기 `size`(sm/md/lg/xl), 색조 `tone`, 상태 `loading` `disabled` `error`, 앞뒤 끼움 `leading` `trailing`, 접근 이름 `label` |
| 파일 | 소문자-줄표, 층별 폴더 | `components/error-summary.tsx`, `patterns/checkout.tsx` |
| 저장 키 | `k-` 접두어 | `localStorage["k-theme"]`, `["k-motion"]` |
| 문구 | 사용자 말, 능동, 같은 행동은 같은 낱말 | 버튼 "가입하기" → 토스트 "가입했습니다" |

Figma 변수 이름도 토큰 경로와 1:1 로 맞춘다(10장).

---

## 5. 레고처럼 조합하는 규칙

**상태가 겹칠 때 무엇이 이기나**(OpenCode 안에서 가져옴): 선택됨·열림 > 오류 > 비활성 > 진행 중 > 누름 > 초점 > 호버 > 끌기. 예를 들어 오류가 난 칸이 초점을 받아도 테두리는 오류 색을 유지하고 초점 고리는 그 바깥에 더한다.


1. **바깥 여백은 부모가 정한다.** 컴포넌트는 자기 바깥 `margin` 을 갖지 않는다. 사이 간격은 부모의 `gap-*`/`space-y-*` 로 준다. 그래서 어디에 끼워도 어긋나지 않는다.
2. **모든 컴포넌트는 `className` 을 받아 맨 뒤에 붙인다.** 덮어쓸 수 있는 것은 배치(폭·정렬·여백)까지. 색·모서리를 덮어쓰고 싶으면 그건 새 `variant` 다.
3. **끼움 자리는 `leading` / `trailing` / `footer` / `actions` 로 통일.** 아이콘·배지·버튼을 같은 방식으로 꽂는다.
4. **폼 칸은 `Field` 뼈대를 거친다.** 라벨·힌트·오류·`aria-describedby`·`aria-invalid` 가 자동으로 이어진다. 칸의 `id` 는 `name` 과 같다 → `ErrorSummary` 가 `#name` 으로 초점을 옮길 수 있다. (같은 화면에 같은 `name` 의 폼을 두 번 그리지 않는다.)
5. **주요 버튼(`variant="primary"`)은 화면에 하나.** 나머지는 `secondary`/`soft`/`ghost`.
6. **블록 높이는 한 화면에 1~2곳.** 주요 버튼(depth-2), 강조 카드(depth-3), 선택된 선택지(depth-1), 완료·빈 화면 그림(depth-3/4). 블록 요소 오른쪽 위로 깊이만큼 공간을 남긴다.
7. **떠 있는 층에는 블록을 쓰지 않는다.** 메뉴·대화상자·토스트는 `float-*`.
8. **색은 의미 토큰만.** 원시 색(`indigo-300`)은 그림·장식에만 쓰고, 글자·바탕·선에는 쓰지 않는다.
9. **움직임은 `t.*` 묶음과 `useMotionTier` 로.** 시간·곡선 숫자를 코드에 직접 쓰지 않는다. 이동 거리는 `move(tier, px)` 로 등급에 따라 0 이 된다.
10. **상황별 구성은 데이터를 받지 않아도 그려진다**(예시 데이터 내장) → 미리보기·Figma 옮기기·에이전트 시안에 그대로 쓴다. 실제 앱에서는 속성으로 데이터를 넣는다.
11. **집중 흐름(결제·가입·재설정)에서는 아래 탭 막대를 숨긴다.** 화면 아래에는 그 흐름의 주요 버튼 하나만.

### 조합 예

```tsx
// 카드 안 짧은 폼: Card(plain) + Field 계열 + 주요 버튼 하나
<Card className="flex flex-col gap-4 p-6">
  <TextField label="이메일" name="email" type="email" autoComplete="email" />
  <Button size="lg" block>초대 보내기</Button>
</Card>

// 모바일 화면 뼈대: TopBar + 내용 + 아래 고정 주요 버튼(안전 영역 포함)
<div className="flex min-h-dvh flex-col">
  <TopBar title="주문서" leading={<IconButton label="뒤로" icon={<ChevronLeft />} />} />
  <main className="flex-1 px-4 py-6">…</main>
  <div className="sticky bottom-0 border-t border-border bg-canvas/90 px-4 pt-3 pb-safe-3 backdrop-blur-md">
    <Button size="xl" block>43,500원 결제하기</Button>
  </div>
</div>
```

---

## 6. 헤드리스 층과 의존성 정책

| 범주 | 1차 코드 | 제안 |
|---|---|---|
| 대화상자·시트 | 브라우저 기본 `<dialog>.showModal()` (초점 가둠·Esc·뒤 화면 비활성·맨 위 층을 브라우저가 처리) | 유지 |
| 탭·라디오 그룹·세그먼트 | 직접 구현(APG 키보드 패턴: 화살표·Home·End) | 유지 |
| 콤보박스·메뉴·팝오버·툴팁·아코디언 | **Base UI 1.9.0**(@base-ui/react, MIT) 위에 KIT 모양: `floating.tsx`, `combobox.tsx`, `accordion.tsx` | 날짜·색 선택처럼 Base UI 에 없는 것은 React Aria 로 보충. 고른 이유:  MIT, 패키지 하나, `data-*` 상태 속성으로 Tailwind 와 잘 맞음, shadcn 의 기본 헤드리스 층(2026-07~)이라 레지스트리 호환. 날짜·색 선택처럼 Base UI 에 없는 것은 React Aria(Apache-2.0)로 보충. 근거: [research/10-headless-layers.md](research/10-headless-layers.md) |
| 움직임 | Motion 15 (`motion/react`) | 페이지 연출만 GSAP 3.15. GSAP 는 오픈소스 라이선스가 아니므로 **KIT 에 번들하지 않고 의존성으로만** 둔다 |
| 3D | three 0.187 + R3F 9.8 + drei 10.7 (full 등급) · CSS 3D(lite) · SVG(off) | 동적 import 로 첫 화면 묶음에서 빼고 full 에서만 받는다. 고르는 곳은 `AdaptiveBlocks`. R3F 9.8 은 React 19.4 미만만 지원(조사 시점) → React 올릴 때 확인 |
| 아이콘 | lucide-react (ISC) | 브랜드 아이콘이 생기면 같은 크기 규칙(16/20/24, 선 1.8~2.4)으로 교체 |
| 화면 크기에 따른 모양 바꾸기 | `useMediaQuery`(창 너비) · 컨테이너 쿼리(`@container`, 놓인 자리 너비) | 부품이 놓인 자리에 따라 바뀌어야 하면(Table → 카드 목록) 컨테이너 쿼리. 겹침 층처럼 창 전체에 뜨는 것만 창 너비(ResponsiveSheet) |
| 클래스 합치기 | `cn()`(거짓 값만 거르는 9줄) | `tailwind-merge` 는 쓰지 않는다: KIT 규칙 2(덮어쓰기는 배치까지)를 지키면 충돌이 생기지 않고, 의존성·용량이 준다 |

---

## 7. 테마 교체

### 7.1 브랜드를 바꾼다 (한 곳)
1. `tokens/source/brand.json` 의 7색·서체를 고친다(CI 가 바뀌면 여기만).
2. `npm run tokens` (code 폴더) → `tokens/dist/*` 와 `code/src/kit/tokens/*` 가 다시 만들어지고 대비 검사가 돈다. 미달이면 실패한다.
3. 화면 코드는 그대로다.

### 7.2 밝음/어두움
- `<html data-theme="light|dark">`, 없으면 시스템 설정을 따른다. `useTheme()` / `setTheme()` 이 전역 하나의 값을 바꾼다. 첫 그림 전 깜박임 방지 스크립트는 `code/index.html`.

### 7.3 프로젝트별 하위 테마
의미 토큰만 덮어쓴다. 원시·컴포넌트 코드는 건드리지 않는다.
```css
/* 예: 행사용 하위 브랜드. 이 속성 아래만 바뀐다 */
[data-brand="night-sign"] {
  --k-color-primary: var(--k-color-indigo-500);
  --k-color-face: var(--k-color-indigo-300);
  --k-color-canvas: var(--k-color-indigo-950);
}
```
하위 테마도 `semantic.*.json` 형식으로 쓰고 빌드에 넣으면 대비 검사를 받는다(빌드 스크립트에 파일 하나 추가하는 정도의 확장 — 1차에는 미구현).

---

## 8. 접근성 기준 (출시 전 반드시)

| 항목 | 기준 | KIT 에서 지키는 방법 |
|---|---|---|
| 글자 대비 | 4.5:1 (큰 글자 3:1) | 의미 토큰 쌍 72개 자동 검사 |
| 경계·초점 대비 | 3:1 | `border-control`, `ring` 검사 포함 |
| 키보드 | 모든 조작 가능, 순서 자연스럽게 | 탭·세그먼트 화살표 이동, `<dialog>` 초점 가둠, `:focus-visible` 고리 |
| 이름 | 아이콘 버튼은 이름 필수 | `IconButton` 의 `label` 필수 속성 |
| 폼 | 라벨 항상 보임, 오류는 원인+고칠 방법, 요약에서 칸으로 이동, 입력값 유지 | `Field`, `ErrorSummary`, 검증은 제출 때 |
| 알림 | 동적 변화는 읽어 준다 | 토스트 `aria-live=polite`, 오류 `role=alert`, 진행 `role=status/progressbar`, 스켈레톤 영역 `aria-busy` |
| 터치 대상 | 24px(WCAG 2.5.8) 이상, KIT 기본 44px | `hit-area`, 컨트롤 높이 |
| 움직임 | 상호작용 움직임 끌 수 있음(2.3.3), 5초 넘는 자동 움직임 멈춤 | 움직임 등급, 설정 화면에서 바꿈 |
| 끌기 | 끌기 대신 누르기 수단(2.5.7) | 시트: 닫기 버튼·Esc / 온보딩: 이전·다음 버튼 |
| 인증 | 붙여넣기·자동 채움 허용(3.3.8) | 비밀번호 붙여넣기 허용, OTP 한 칸 입력 `one-time-code` |
| 확대 | 글자 200% | `rem` 단위, 고정 높이 대신 최소 높이. 큰 제목은 `clamp(rem, rem + vw, rem)` 로 화면에 따라 커지되 rem 항이 있어 확대에도 따라 커진다 |
| 고대비 설정 | `prefers-contrast: more` | 흐린 글자·옅은 테두리를 진하게, 초점 고리 3px(`kit.css`) |
| 투명도 줄이기 | `prefers-reduced-transparency: reduce` | 반투명 흐림 막대를 불투명 바탕으로(`kit.css`) |
| 본문 바로가기 | 머리 막대를 건너뜀(2.4.1) | `SkipNav`(AppShell 안에 들어 있음) |

## 9. 모바일·웹뷰 기준

- viewport: `width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content` (확대 막지 않음)
- 안전 영역: `pt-safe`, `pb-safe`, `pb-safe-{n}`, `px-safe`, `bottom-safe` 유틸리티. 아래 고정 요소는 반드시 `pb-safe*`.
- 높이: `min-h-dvh`(주소창 변화에 맞춤). 전체 화면 고정 높이 `100vh` 금지.
- 입력: 16px 이상, `inputmode`·`autocomplete`·`enterkeyhint` 필수(결제·로그인 값은 CATALOG 상황별 구성 참고).
- 탭 하이라이트 제거, `hover:` 는 `(hover:hover) and (pointer:fine)` 일 때만(KIT 가 변형을 다시 정의), 스크롤 판은 `overscroll-contain`.
- 앱 뼈대는 `AppShell`(100dvh, 위·아래 막대가 안전 영역을 맡음, 본문 바로가기 포함). 아래 고정 행동은 `ActionBar`.
- 같은 내용을 넓은 화면에서는 대화상자, 휴대폰에서는 아래 시트로: `ResponsiveSheet`(48rem 기준, 열린 동안 모양 고정).
- 웹뷰 셸(Capacitor 등)과 상태 막대 색은 `theme-color` 메타 두 벌(밝음·어두움).

---

## 10. 프로젝트에 가져다 쓰는 법

### 10.1 지금 바로: 복사
1. `code/src/kit/` 폴더를 프로젝트 `src/kit/` 로 복사한다(필요한 파일만 골라도 된다 — 각 파일 맨 위 import 가 기댈 파일을 알려 준다).
2. 진입 CSS:
   ```css
   @import "tailwindcss";
   @import "./kit/tokens/tokens.css";
   @import "./kit/tokens/tailwind-theme.css";
   @import "./kit/styles/kit.css";
   ```
3. 의존성: `npm i motion lucide-react` (+ 랜딩 연출이면 `gsap @gsap/react`, 3D 면 `three @react-three/fiber @react-three/drei`).
4. 앱 바깥에 `<MotionTierProvider>` 와 `<Toaster />` 를 한 번 둔다. `index.html` 의 viewport·깜박임 방지 스크립트를 옮긴다.

### 10.2 제안: shadcn 레지스트리 호환 배포 (권장)
복사형의 장점(코드 소유, 자유로운 수정)은 그대로 두고 "어느 파일을 옮겨야 하나"만 자동화한다.
- `npm run registry` → `code/public/r/*.json` 26개 항목 + `registry.json`. import 를 읽어 npm 의존성과 KIT 항목 의존성을 자동으로 채운다. 설치 위치는 `~/src/kit/...` 그대로라 상대 경로 import 가 깨지지 않는다.
- 정적 호스팅(예: Cloudflare Pages, 사내 서버)에 올리면 어느 프로젝트에서든:
  ```
  npx shadcn@latest add https://ui.5812labs.com/r/checkout.json
  ```
  → `checkout` 이 기대는 `button`·`form`·`error-summary`·`kit-foundation` 까지 함께 들어온다.
- 공식 스키마(https://ui.shadcn.com/schema/registry-item.json, 2026-12-16 받음) 규칙으로 검사 통과(`scripts/check-registry.mjs`). **실제 `shadcn add` 설치까지는 해 보지 않았다**(REPORT 참고).
- 왜 npm 패키지가 아닌가: 프로젝트마다 화면을 고쳐 써야 하는 웹뷰 앱이 대부분이라, 버전 잠금보다 소유가 낫다. 토큰(`kit-foundation`)만은 나중에 npm 패키지로 따로 내도 된다.

### 10.3 버전과 갱신
- KIT 버전은 레지스트리 묶음 단위(`0.1`, `0.2` …)로 붙이고, 바뀐 항목과 이유를 `CHANGELOG` 에 적는다.
- 가져다 쓴 프로젝트는 `npx shadcn add … --overwrite` 로 갱신하거나 바뀐 부분만 손으로 옮긴다(복사형이므로 자동 갱신은 없다).

---

## 11. Figma 와 다른 도구로 내보내기

`node tokens/build.mjs` 한 번이 CSS·Tailwind v4 테마·TS 상수와 함께 아래 두 파일을 만든다(통합 때 Antigravity 안에서 가져와 다시 씀).

| 파일 | 내용 |
|---|---|
| `tokens/dist/figma.variables.json` | Figma 변수 모음 4개: `5812/Brand`(CI 7색, 글꼴) → `5812/Primitive`(색은 Brand 를 별칭으로, 모서리·간격·depth 값) → `5812/Semantic`(모드 Light·Dark, 모두 Primitive 별칭) → `5812/Component`(컨트롤 높이 등). 변수 141개. 변수마다 별칭(`valuesByMode`)과 푼 값(`resolvedValuesByMode`), 쓰는 곳(scopes: 바탕은 FRAME_FILL·SHAPE_FILL, 글자는 TEXT_FILL, 테두리는 STROKE_COLOR, 간격은 GAP, 모서리는 CORNER_RADIUS, 원시 값은 숨김), 코드 이름(codeSyntax WEB = `var(--k-…)`)을 적었다. 글자 스타일 14개, 효과 스타일 14개(밝음·어두움 float 1~3, depth 1~4 는 1px 씩 n 겹 단색 그림자). 큰 제목의 `clamp()` 는 Figma 에 없으므로 가장 큰 값을 넣었다 |
| `tokens/dist/tailwind.v3.preset.cjs` | Tailwind v3 프로젝트용 프리셋. 색은 `color-mix()` 로 감싸 `bg-primary/50` 같은 투명도 표기가 된다. 어두움은 `data-theme="dark"` 선택자 |

Figma 로 실제로 가져와 보는 것은 하지 않았다(파일을 만들어 확인한 것은 JSON 구조와 값까지). scopes 규칙은 Figma 공식 `figma-generate-library` 스킬 문서와 맞췄다.

---

## 12. 앞으로의 순서 (요약, 자세히는 CATALOG)

1. P0 상황 중 남은 것: 장바구니. P1 상황: 편집기, 문의, 점검 중, 여러 단계 폼
2. 실제 기기(iOS WKWebView·Android WebView)에서 안전 영역·키보드·고대비 설정 확인. 지금까지는 데스크톱 Edge 로 너비만 바꿔 확인했다
3. 미리보기 앱의 첫 묶음(gzip 247KB)은 모든 부품을 한 번에 싣고 있다. 실제 제품 화면은 쓰는 부품만 가져가므로 따로 재야 한다(성능 예산: LCP 2.5초 미만, 첫 JS gzip 170KB 이하 — OpenCode 안의 예산을 받아들임)
4. 하위 테마 빌드 지원, 시각 회귀 캡처 자동화(이미 있는 `npm run shots` 를 CI 에)
