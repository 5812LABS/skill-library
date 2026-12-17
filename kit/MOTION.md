# 5812 UI KIT · 움직임과 3D

> 한 줄: **움직임은 뜻이 있을 때만, 짧게, 기기 등급에 맞춰.** 앱처럼 자주 쓰는 화면은 조용하게, 랜딩·온보딩처럼 처음 보는 화면에서만 연출한다.
>
> 페이지 단위 기준(한 페이지에 인상적인 움직임 하나, 모든 구역 스크롤 등장 금지)은 [5812 디자인 작업 지침](../design/WORKFLOW.md) 4·5장을 따른다. 이 문서는 KIT 안의 도구·시간·등급만 정한다.
>
> 근거: [research/effects-catalog.md](research/effects-catalog.md)(효과 62개), [research/06-motion-and-gsap.md](research/06-motion-and-gsap.md), [research/07-3d-r3f.md](research/07-3d-r3f.md), [research/08-awwwards-trends.md](research/08-awwwards-trends.md), 스킬 `emil-design-eng`(고정 커밋 85e8e23, 문서만 읽음).
> 동작 예: 미리보기 앱 `움직임` 구역과 랜딩 히어로(`code/src/kit/motion/landing.tsx`, `code/src/preview/MotionSection.tsx`).

---

## 1. 움직이기 전에 묻는 네 가지

1. **얼마나 자주 보나?** 하루 수십 번 보는 것(탭 전환, 목록 열기, 키보드로 여는 명령)은 움직이지 않거나 100~160ms. 처음 한 번 보는 것(온보딩, 랜딩, 완료)만 연출.
2. **무엇을 알려 주나?** 어디서 왔고 어디로 가는지(공간), 상태가 바뀌었다는 것(피드백), 기다리는 중이라는 것(진행). 셋 다 아니면 움직이지 않는다.
3. **어떤 곡선?** 들어옴 = 빠르게 시작해 천천히 멈춤(`ease-out`), 화면 안에서 옮김 = `in-out`, 나감 = 빠르게(`exit`). 손으로 끄는 것과 이어지는 것은 스프링.
4. **얼마나 길게?** UI 는 300ms 이하. 나감은 들어옴보다 짧게.

## 2. 토큰

`tokens/source/primitive.json` 에서 정의 → CSS 변수 · Tailwind 클래스 · `tokens.ts` 로 나뉜다.

| 시간 | 값 | 쓰는 곳 | Tailwind |
|---|---|---|---|
| `instant` | 0 | 키보드로 연 메뉴, 움직임 꺼짐 | `duration-instant` |
| `micro` | 100ms | 누름, 호버 색, 체크 | `duration-micro` |
| `fast` | 160ms | 툴팁, 나감, 페이드 | `duration-fast` |
| `base` | 220ms | 들어옴, 드롭다운, 토스트 | `duration-base` |
| `moderate` | 300ms | 대화상자, 높이 변화, 화면 안 이동 | `duration-moderate` |
| `slow` | 420ms | 큰 패널, 완료 체크 그리기 | `duration-slow` |
| `scenic` | 700ms | 랜딩 연출만(UI 금지) | `duration-scenic` |

| 곡선 | 값 | 쓰는 곳 |
|---|---|---|
| `out` | `cubic-bezier(.23,1,.32,1)` | 들어옴 기본. 5812labs.com 과 같은 값 |
| `in-out` | `cubic-bezier(.77,0,.175,1)` | 화면 안에서 자리 옮김 |
| `drawer` | `cubic-bezier(.32,.72,0,1)` | 시트·서랍(iOS 시트 느낌) |
| `standard` | `cubic-bezier(.2,0,0,1)` | 색·투명도 |
| `exit` | `cubic-bezier(.4,0,.6,1)` | 나감 |
| `linear` | `linear` | 스피너, 진행 막대만 |

| 스프링 (Motion `visualDuration`/`bounce`) | 값 | 쓰는 곳 |
|---|---|---|
| `press` | .15s / 0 | 누름 되돌아옴 |
| `snappy` | .25s / .1 | 탭 표시줄, 토글 손잡이, 세그먼트 |
| `smooth` | .4s / 0 | 목록 재배치, 높이 변화 |
| `sheet` | .35s / .05 | 아래 시트 열림·끌기 놓음 |
| `playful` | .5s / .3 | 완료·축하(드물게) |

코드에서는 숫자 대신 묶음 이름을 쓴다:
```tsx
import { t, move, useMotionTier } from "@kit/lib/motion";
const { tier } = useMotionTier();
<motion.div initial={{ opacity: 0, y: move(tier, 12) }} animate={{ opacity: 1, y: 0 }} transition={t.enter} />
```
CSS 쪽은 `transition duration-base ease-out` 처럼 같은 이름을 쓴다.

## 3. 움직임 등급 (full · lite · off)

`MotionTierProvider` 가 한 번 정하고 `<html data-motion>` 에 적는다. 사용자가 설정 화면에서 바꾸면 그 값이 우선이다(`localStorage["k-motion"]`).

| 신호 | 결과 |
|---|---|
| `prefers-reduced-motion: reduce` | **off** |
| 데이터 절약(`navigator.connection.saveData`) | **lite** |
| CPU 4코어 이하 또는 메모리 3GB 이하(`deviceMemory`, 크로미움만 제공) | **lite** |
| 그 밖 | **full** |

| 등급 | 하는 것 | 하지 않는 것 |
|---|---|---|
| **full** | 모든 UI 전환, 끌기 제스처, 제목 글자 분할(GSAP), WebGL 3D 애니메이션 | — |
| **lite** | 색·투명도·짧은 위치 전환(UI), 3D 는 CSS 3D 블록(three.js 를 받지 않음, 마우스 기기에서만 살짝 기울기) | 글자 분할, WebGL, 시트 끌기 |
| **off** | 색·투명도 변화만(상태를 알리는 최소한). 스피너는 회전 대신 숨쉬기(밝기) | 모든 이동·확대·회전·3D(정지 SVG 로 대체), 레이아웃 애니메이션 |

구현 장치:
- Motion: `<MotionConfig reducedMotion>` 를 full 이면 `"never"`, 아니면 `"always"` → Motion 이 transform 애니메이션을 알아서 건너뛴다.
- CSS: `calm:` 변형(`calm:animate-none`), `[data-motion=off]` 에서 전환 시간 0.01ms, `--k-motion-move`(이동 거리 배수 1 → 0).
- JS: `move(tier, px)` 는 full 이 아니면 0.

## 4. 효과별 도구와 규칙

**도구 고르기**: 상태에 따라 바뀌는 단순한 것 → **CSS 전환**. React 상태와 묶인 들어옴/나감·레이아웃·제스처 → **Motion**. 시간표가 긴 연출·스크롤 연동·글자 분할 → **GSAP**(랜딩만). 입체 → **R3F**. 페이지 간 전환 → 브라우저 **View Transitions**(지원 브라우저에서만, 없으면 바로 바뀜).

| 효과 | 도구 | 시간·곡선 | full | lite | off | KIT 구현 |
|---|---|---|---|---|---|---|
| 버튼 누름 | CSS | micro / out | 블록 버튼: 면 속으로 2px 들어감 · 나머지: 상태 층 진해짐 | 같음 | 색만 | ✅ `depth-press`, `state-layer` |
| 떠 있는 층(툴팁·팝오버·메뉴·콤보박스) | CSS(Base UI `data-starting-style`) | 들어옴 fast / out, 나감 micro | 0.97 → 1 + 페이드, **확대 기준점은 누른 버튼 쪽**(`--transform-origin`) | 같음 | 페이드 | ✅ `floating.tsx`, `combobox.tsx` |
| 호버 | CSS | micro | 마우스 기기에서만(`hover:` 변형을 `(hover:hover) and (pointer:fine)` 로 다시 정의) | 같음 | 같음 | ✅ `kit.css` |
| 초점 고리 | CSS | 0 | 즉시 | 즉시 | 즉시 | ✅ |
| 토글 손잡이 | CSS | fast / out | 이동 | 이동 | 즉시 | ✅ `Switch` |
| 체크 표시 | CSS / Motion `pathLength` | base / out | 선 그리기 | 선 그리기 | 바로 보임 | ✅ 주문 완료 |
| 탭 표시줄 이동 | Motion `layoutId` | snappy 스프링 | 미끄러짐 | 미끄러짐 | 즉시 | ✅ `Tabs` |
| 세그먼트 선택 | CSS | fast | 색 | 색 | 색 | ✅ |
| 대화상자 | CSS(`<dialog>`) | 들어옴 base/out, 나감 fast | 페이드 + 0.96 → 1 | 페이드 | 페이드 | ✅ `Dialog` |
| 아래 시트 | Motion | sheet 스프링, 끌어 닫기(120px 또는 속도 500) | 밀려 올라옴 + 끌기 | 페이드 | 페이드 | ✅ `Sheet` |
| 토스트 | Motion | snappy 스프링, 나감 exit, 3개까지 쌓임 | 아래에서 16px + 재배치 | 페이드 | 페이드 | ✅ `Toaster` |
| 목록 추가·삭제 | Motion `layout` + `AnimatePresence` | smooth 스프링 | 높이·자리 이동 | 페이드 | 즉시 | ✅ 미리보기 예제 |
| 펼침(아코디언) | CSS `--accordion-panel-height`(Base UI) | moderate / in-out | 높이 변화 | 높이 변화 | 즉시 | ✅ `Accordion` |
| 온보딩 넘김 | Motion `AnimatePresence custom` | base / out | 방향 따라 미끄러짐 + 끌기 | 페이드 | 즉시 | ✅ `Onboarding` |
| 스켈레톤 | CSS keyframes | 1.4s linear 반복 | 반짝임 | 정지 | 정지 | ✅ `Skeleton` |
| 스피너 | CSS | 0.7s linear 회전 | 회전 | 밝기 숨쉬기 | 밝기 숨쉬기 | ✅ `Spinner` |
| 진행 막대(모름) | CSS | 1.2s in-out 반복 | 흐름 | 숨쉬기(밝기) | 숨쉬기(밝기) | ✅ `Progress` |
| 숫자 바뀜 | Motion `AnimatePresence popLayout` + `nums` | snappy 스프링 | 위로 바뀜 | 페이드 | 페이드 | ✅ 미리보기 |
| 입력 오류 흔들기 | — | — | **쓰지 않음**(요약·문구로 알림) | | | ✕ |
| 스크롤 등장 | — | — | **KIT 에 두지 않음**(통합 때 랜딩에서 뺐다) | | | ✕ 지침 5장: 모든 구역 스크롤 등장은 AI 가 만든 티. 한 페이지의 움직임은 제목 하나로 |
| 글자 분할 등장 | GSAP `SplitText`(mask lines) | 700ms 안, 단어 간격 `stagger.word`(50ms) | 줄 마스크 아래에서 | 없음 | 없음 | ✅ 랜딩 제목 |
| 패럴랙스·핀 고정 스크롤 | GSAP ScrollTrigger | — | 랜딩 한 구역까지 | 없음 | 없음 | 미구현(규칙만) |
| 부드러운 스크롤(Lenis 류) | — | — | **쓰지 않음** | | | ✕ 웹뷰 스크롤 감각과 충돌 |
| 페이지 전환 | View Transitions | fast~base | 교차 페이드, 공유 요소 | 교차 페이드 | 즉시 | 미구현(제안) |
| 3D 히어로 | R3F → CSS 3D → SVG | 등장 700ms, 이후 포인터 기울기만 | WebGL 블록 떨어짐 + 기울기 | CSS 3D 블록(`BlockCss`) | 정지 SVG(`StaticBlocks`) | ✅ `AdaptiveBlocks` |
| 커서 추종·마그네틱·텍스트 스크램블·WebGL 왜곡·파티클·후처리 | — | — | **KIT 에 두지 않음** | | | ✕ 터치 기기에서 의미 없음, 비용 큼 |

## 5. 쓰면 안 되는 움직임 (하나로 합친 목록)

통합 때 이 안의 9개와 Antigravity 안의 10개를 합쳐 겹치는 것을 하나로 묶었다. 오른쪽 칸은 어디서 왔는지다.

| # | 하지 않는 것 | 대신 | 출처 |
|---|---|---|---|
| 1 | `transition: all` / `transition-all` | 바뀌는 속성만 적는다(`transition-[opacity,transform]`). 기계 점검이 잡는다 | 둘 다 |
| 2 | UI 에 `ease-in`(천천히 시작) | 들어옴 `ease-out`, 옮김 `in-out`, 나감 `exit` | Antigravity |
| 3 | `scale(0)` 에서 시작 | 0.95~0.97 에서 시작 + 페이드 | 둘 다 |
| 4 | 팝오버·메뉴를 가운데 기준으로 확대 | 누른 버튼 쪽을 기준점으로(`--transform-origin`). 대화상자만 가운데 | Antigravity |
| 5 | `width/height/top/left/margin` 을 직접 움직이기 | `transform`·`opacity`. 높이는 Motion `layout`·`--accordion-panel-height`·`interpolate-size` | 둘 다 |
| 6 | 하루 수십 번 보는 화면 전환에 300ms 넘는 연출, 키보드로 연 메뉴·명령 창의 애니메이션 | 즉시 또는 100~160ms | 둘 다 |
| 7 | 빠르게 되풀이되는 토스트·토글에 `@keyframes` | 중간에 끊을 수 있는 전환(transition)이나 스프링 | Antigravity |
| 8 | 터치 기기에서도 걸리는 `:hover` 이동·확대 | `hover:` 는 `(hover:hover) and (pointer:fine)` 안에서만(KIT 가 다시 정의) | Antigravity |
| 9 | 움직임 줄이기 설정을 무시하기, 또는 반대로 상태 알림까지 모두 끄기 | off 에서도 색·투명도 변화(150ms 안팎)는 남겨 상태가 바뀐 것을 알린다 | 둘 다 |
| 10 | 오류를 흔들기·빨간 번쩍임으로만 알리기 | 문구와 오류 요약, 칸 옆 오류 | Claude |
| 11 | 5초 넘게 스스로 움직이는 장식(멈출 수단 없이) | 멈춤 수단을 주거나 한 번만(WCAG 2.2.2) | Claude |
| 12 | 스크롤을 가로채는 부드러운 스크롤, 화면 단위로 끊어 넘기기 | 브라우저 기본 스크롤 | Claude |
| 13 | 한 화면에 블록 떨어짐 + 글자 분할 + 패럴랙스를 한꺼번에, 모든 구역 스크롤 등장 | 인상적인 움직임은 페이지에 하나(지침 4·5장) | Claude + 지침 |
| 14 | 결제·가입·재설정 같은 집중 흐름 안의 장식 움직임 | 버튼 안 진행 표시와 결과 상태만 | Claude |

Antigravity 안의 "길게 누르기 버튼은 누를 때 1600ms 직선, 뗄 때 180ms" 규칙은 목록에 넣지 않았다. 길게 누르기 버튼(HoldToConfirm) 자체를 KIT 에 넣지 않기로 했기 때문이다([CATALOG.md 5장](CATALOG.md#5-다른-안과-대조해-정한-것-통합-때)).

## 6. 저사양 전략

1. **등급부터.** 모든 효과는 3장 표의 lite/off 행동을 가진다. 등급을 모르는 효과는 넣지 않는다.
2. **무거운 것은 늦게.** 3D(three+drei 약 920KB, gzip 243KB)는 `lazy()` 로 따로 묶고 **full 등급에서만** 받는다. 화면에 보일 때만 그린다(IntersectionObserver → `frameloop` 끔). lite·off 에서 이 묶음을 받지 않는 것은 `npm test` 가 확인한다(off 등급).
3. **transform·opacity 만.** 그림자·블러 애니메이션 금지. `backdrop-blur` 는 고정 막대 1~2곳만.
4. **그리기 품질 자동 조절, 그래도 안 되면 내려가기.** drei `PerformanceMonitor` 로 프레임이 떨어지면 해상도를 1배로 낮추고, 1배에서도 떨어지거나 WebGL 문맥을 잃으면 CSS 3D(`BlockCss`)로 내려간다.
5. **데이터 절약.** saveData 이면 lite → 3D·큰 그림을 받지 않는다.
6. **정적 대체물은 디자인의 일부.** 3D 대신 보이는 SVG(`StaticBlocks`)도 같은 토큰 색·같은 구도로 만든다. off 사용자도 같은 브랜드를 본다.

## 7. 3D 규칙

| 규칙 | 이유·방법 |
|---|---|
| **CI 와 같은 평면 입체**: 조명·그림자·질감 없이 면마다 단색(`MeshBasicMaterial`), 직교 카메라 | CI 로고 조형(정면·윗면·옆면)을 그대로 3D 로. 조명 계산이 없어 가볍다 |
| 색은 토큰에서 읽는다 | CSS 변수 → 재질 색. 테마가 바뀌면 `MutationObserver` 로 다시 칠함 |
| 한 화면에 Canvas 하나 | WebGL 문맥은 비싸고 브라우저 한도가 있다 |
| 장식은 `aria-hidden`, 뜻은 글자로 | 3D 안에 정보를 넣지 않는다 |
| 상호작용은 포인터 기울기까지 | 끌어 돌리기·확대는 제품 보기 같은 실제 필요가 있을 때만(P2) |
| 화면 밖이면 멈춤 | `frameloop="never"` 로 전환 |
| 3단으로 내려간다 | full + WebGL 가능 → `BlockField`(WebGL). lite, WebGL 없음, 문맥 잃음, 프레임 계속 떨어짐 → `BlockCss`(CSS `preserve-3d` 로 정면·옆면·윗면을 진짜 면으로 세움, three.js 없음). off → `StaticBlocks`(SVG). 셋 다 같은 기둥 높이(5·8·1·2칸)·같은 토큰 색. 고르는 곳: `AdaptiveBlocks`(`motion/landing.tsx`) |
| 후처리(블룸 등) 금지 | 비용 대비 브랜드에 맞지 않음(평면 조형) |
| R3F 9.8 은 React 19.4 미만 | React 올릴 때 R3F 지원 범위 확인(2026-12-16 npm 기준) |

## 8. 라이선스 메모

- **Motion** 15.0.3: MIT.
- **GSAP** 3.15.1 (+ `@gsap/react` 2.1.2): GSAP Standard "no charge" 라이선스 — 상업적 사용을 포함해 무료이고 SplitText·ScrollTrigger 등 모든 플러그인이 포함된다. 다만 오픈소스 라이선스가 아니고, Webflow 와 경쟁하는 노코드 시각 애니메이션 도구에 넣으려면 서면 동의가 필요하다. → KIT 는 GSAP 를 **의존성으로만** 두고 소스를 묶어 다시 배포하지 않는다(https://gsap.com/standard-license, 2026-12-16 확인).
- **three / R3F / drei**: MIT.
