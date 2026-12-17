# 06. Motion과 GSAP 조사

- **확인 날짜**: 2026-12-16
- **출처 URL**
  - npm 레지스트리: https://registry.npmjs.org/motion , https://registry.npmjs.org/gsap , https://registry.npmjs.org/@gsap/react , https://registry.npmjs.org/lenis
  - Motion 변경 이력: https://github.com/motiondivision/motion/blob/main/CHANGELOG.md
  - Motion 문서: https://motion.dev/docs/react-reduce-bundle-size , https://motion.dev/docs/react-accessibility , https://motion.dev/docs/react-transitions , https://motion.dev/docs/react-layout-animations , https://motion.dev/docs/react-scroll-animations , https://motion.dev/docs/react-gestures , https://motion.dev/docs/react-animate-presence
  - GSAP: https://gsap.com/standard-license , https://gsap.com/pricing/ , https://github.com/greensock/GSAP , https://gsap.com/resources/React/ , https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/ , https://gsap.com/docs/v3/GSAP/gsap.to()/ , https://gsap.com/docs/v3/Plugins/ScrollTrigger/ , https://gsap.com/docs/v3/Plugins/SplitText/ , https://gsap.com/docs/v3/Plugins/Flip/ , https://gsap.com/docs/v3/Plugins/Observer/
  - Lenis: https://github.com/darkroomengineering/lenis
- **라이선스**
  - `motion` 15.0.3: MIT (npm `license` 필드)
  - `gsap` 3.15.1: "Standard 'no charge' license" (npm `license` 필드가 https://gsap.com/standard-license 를 가리킴). 오픈소스(OSI) 라이선스가 아님
  - `@gsap/react` 2.1.2: "SEE LICENSE AT https://gsap.com/standard-license"
  - `lenis` 1.3.30: MIT

---

## 1. Motion (motion.dev, 패키지 `motion`, 가져오기 경로 `motion/react`)

### 1-1. 버전 (npm 레지스트리, 2026-12-16 조회)

| 항목 | 값 |
|---|---|
| `motion` latest | **15.0.3** (npm 게시 2026-12-15) |
| `framer-motion` latest | 15.0.3 (같은 버전으로 함께 게시됨) |
| peerDependencies | react `^18.0.0 \|\| ^19.0.0`, react-dom 동일 |
| 15.0.0 npm 게시일 | 2026-12-04 (변경 이력 문서에는 2026-11-18로 적혀 있어 날짜가 서로 다름) |

### 1-2. 15.0 변경점 중 설계에 영향이 있는 것 (변경 이력 요약)

- `layout`과 `drag` 기능이 필요할 때 따로 불러오도록 바뀌어 첫 번들이 약 30% 작아졌다고 적혀 있음.
- "적응형 가속(adaptive acceleration)" 추가: 마운트 시 `opacity: 0`을 0.001로 그림, `AnimatePresence`가 사라지는 요소에 `inert`를 붙임, 처음 100개 투영 노드에만 `will-change`를 붙임.
  - `inert` 부여는 접근성 측면에서 유리(사라지는 중인 요소에 포커스·클릭이 가지 않음).
- SVG 값(`cx`, `r`, `strokeWidth` 등)을 가능하면 속성 대신 style로 씀(최대 20% 빠름). 기존 SVG 애니메이션 코드는 회귀 테스트 필요.
- 15.0.3: `LazyMotion`의 strict mode 경고 수정, 비동기 기능 로딩 시 motion value 보정.
- 14.x 후반에 추가된 것: `press` 계열 제스처(`tap={{ count, hold, repeat }}`), 멀티터치 `pinch`, `mass: "auto"`(요소 크기에 비례한 스프링 질량).

### 1-3. 핵심 API 요약

| API | 요점 | UI KIT 적용 메모 |
|---|---|---|
| `motion.*` 컴포넌트 | `initial`/`animate`/`exit`/`transition`/`variants`로 선언형 애니메이션 | 기본 빌딩 블록 |
| `m.*` + `LazyMotion` | `m`은 기능 없이 렌더하고, 기능 묶음을 `LazyMotion`으로 주입 | **UI KIT 기본값으로 권장**(번들 절감) |
| `AnimatePresence` | 트리에서 빠지는 요소의 `exit` 실행. 직계 자식에 고유·안정적인 `key` 필요. 모드 `sync`(기본)/`wait`(하나씩)/`popLayout`(빠지는 요소를 레이아웃에서 즉시 제거, `layout`과 궁합) | 모달·토스트·탭 패널 전환 |
| `layout` | 리렌더로 생긴 크기·위치 변화를 transform으로 보간. `layout="position"`은 위치만 | 아코디언, 필터 결과 재배치 |
| `layoutId` | 두 요소를 연결해 공유 요소 전환. 둘 다 있으면 크로스페이드 | 탭 밑줄, 카드→상세 확장 |
| `LayoutGroup` | 함께 리렌더되지 않는 형제 간 레이아웃 연동 | |
| `layoutScroll` / `layoutRoot` | 스크롤 컨테이너 / `position: fixed` 안의 요소에 필요 | 드로어·시트 안 목록 |
| `useReducedMotion()` | OS의 움직임 줄이기 설정을 true/false로 반환 | 커스텀 분기(슬라이드→페이드) |
| `MotionConfig reducedMotion` | `"user"`: OS 설정을 따르며 transform·layout 애니메이션은 끄고 opacity·backgroundColor는 유지. `"always"`/`"never"`: 사이트 자체 설정으로 덮어씀 | **앱 루트에 `reducedMotion="user"` 권장**, 사용자 설정 화면이 있으면 always/never 연결 |
| `useScroll` | `scrollY`/`scrollYProgress`(0~1), `target`·`offset`으로 요소 기준 진행도 | 진행 막대, 패럴랙스 |
| `useTransform` / `useSpring` | 진행도를 값으로 매핑 / 값 부드럽게 | |
| `whileInView`, `viewport={{ once }}`, `useInView` | 화면 진입 시 애니메이션. 내부적으로 IntersectionObserver 풀 사용 | 스크롤 등장 효과 |
| 제스처 | `whileHover`, `whileTap`, `whileFocus`(`:focus-visible` 규칙과 동일), `whileDrag`, `whilePinch`, `drag`, `onPan` | 버튼 눌림, 스와이프 카드 |

- 문서에 따르면 스크롤 연동 애니메이션은 가능하면 브라우저의 `ScrollTimeline`을 써서 하드웨어 가속되고, 안 되면 JS로 대체됨. `ViewTimeline` 지원은 "곧"이라고만 적혀 있음.
- 탭 가능한 요소는 키보드로 접근 가능: Enter 누름 → `onTapStart`/`whileTap`, 뗌 → `onTap`, 그 전에 포커스를 잃으면 `onTapCancel`.
- 팬(pan) 제스처는 터치에서 해당 축의 스크롤을 막는 `touch-action` CSS가 필요.

### 1-4. 전환(transition)·스프링 설정 (문서에 적힌 기본값)

- 트윈: `duration` 기본 0.3초(키프레임이 여럿이면 0.8초).
- 스프링(시간 기반): `duration` + `bounce`(기본 0.25, 범위 -1~1). `visualDuration`을 주면 `duration`을 덮어쓰며, 대부분의 움직임이 그 시간 안에 끝나도록 맞춤. 시간 기반 스프링은 속도(velocity)를 무시한다고 적혀 있으나 `visualDuration`은 속도를 반영한다고 적혀 있음.
- 스프링(물리 기반): `stiffness`(기본 1), `damping`(기본 10), `mass`(기본 1). 이 셋 중 하나라도 주면 `bounce`/`duration`은 무시됨.
- `MotionConfig`에서 기본 transition을 줄 수 있지만, 컴포넌트에 transition을 쓰면 **병합되지 않고 통째로 대체**됨(일부만 쓰면 나머지는 내장 기본값). 병합하려면 `inherit: true`.
- 어떤 속성에 기본으로 스프링/트윈이 붙는지는 문서에서 명시를 찾지 못함(아래 "확인하지 못한 것").

**UI KIT 제안**: 토큰으로 `spring.snappy = { type:"spring", visualDuration:0.2~0.3, bounce:0 }` 같은 이름 붙은 프리셋을 두고, 컴포넌트에서는 프리셋만 쓰게 한다(직접 숫자 입력 금지). 숫자는 7장 효과 카탈로그의 근거(emil-design-eng 스킬 등)를 참고하되 최종 값은 시안 검증 후 확정.

### 1-5. 번들 크기 안내 (motion.dev/docs/react-reduce-bundle-size, Rollup 기준)

| 구성 | 크기(문서 표기) |
|---|---|
| `motion` 컴포넌트(기능 동기 로딩) | 약 33kb |
| `m` + `LazyMotion` 첫 렌더 | 5kb 남짓 |
| `domAnimation` | +24kb (애니메이션, variants, exit, tap/hover/focus) |
| `domDrag` | domAnimation + pan/drag (domMax보다 약 11kb 작음) |
| `domLayout` | domAnimation + layout 애니메이션 |
| `domMax` | +38kb (전부. drag와 layout/layoutId/Reorder를 같이 쓸 때) |
| `useAnimate` mini / hybrid | 3.3kb / 23kb |

- `LazyMotion`에 동적 import 함수를 넘기면 첫 렌더 뒤에 기능을 불러옴(번들러 필요).
- `LazyMotion strict`를 켜면 안쪽에서 `motion`을 쓰면 에러 → 팀 규칙 강제용으로 좋음.
- 웹팩은 약간 더 크게 나온다고 적혀 있음.

**UI KIT 제안**: 루트에 `<LazyMotion features={() => import(domAnimation)} strict>` 형태, 드래그·레이아웃이 필요한 화면만 `domMax` 또는 `domDrag`/`domLayout`로 확장.

### 1-6. Motion 레이아웃 애니메이션 vs View Transitions API (Motion 문서의 비교)

- Motion: 중간에 끊을 수 있음, 포인터 이벤트를 막지 않음, 여러 `layoutId` 동시 처리.
- View Transitions: 브라우저 내장, 전체 화면 전환에 적합하지만 화면을 스냅샷으로 찍어 쓰므로 중간에 끊을 수 없고 상호작용을 막으며 요소가 많으면 느릴 수 있음(벤더 측 주장이므로 참고만).

---

## 2. GSAP

### 2-1. 버전 (npm 레지스트리, 2026-12-16 조회)

| 패키지 | latest | 기타 태그 |
|---|---|---|
| `gsap` | **3.15.1** (2026-11-04) | `beta` = **4.0.0-beta.6** (2026-12-11 게시) |
| `@gsap/react` | **2.1.2** (2025-01-15) | `beta` = 4.0.0-beta.6 |

- 3.13.0(2025-04-30) → 3.14.x(2025-12) → 3.15.0(2026-04-13) → 3.15.1.
- GSAP 4는 npm에 베타로만 존재. 베타 패키지의 export 목록에 `Spring`, `Layout`, `Legacy`, `LiveValue`, `ThreePlugin`, `WAAPIPlugin`, `Diagnostics`, `css-free` 등 새 이름이 보이지만, **공식 릴리스 노트는 찾지 못함**. 4.0 베타의 `license` 필드는 "SEE LICENSE IN LICENSE.md"(내용 미확인).
- GSAP 블로그 검색 결과로는 3.15에 방향 적응형 이징과 `easeReverse` 옵션이 들어갔다고 나옴(검색 요약 수준, 원문 미정독).

**UI KIT 제안**: 정식 제안서는 `gsap@3.15.x` + `@gsap/react@2.1.x` 기준. 4.0이 정식 출시되면 라이선스 파일과 마이그레이션 가이드를 다시 확인.

### 2-2. 라이선스 (Webflow 인수 이후, https://gsap.com/standard-license 직접 확인)

- 시행일 2025-04-30, 최종 수정 2025-05-30, 페이지 저작권 표기 "2025 Webflow".
- **상업적 사용 포함 무료.** FAQ에 "GSAP 전부"가 무료이며, 과거 유료 회원 전용이던 SplitText·MorphSVG도 포함된다고 명시.
- 라이선스 페이지에 나열된 제품: Core, ScrollTrigger, ScrollSmoother, ScrollTo, DrawSVG, MorphSVG, MotionPath, MotionPathHelper, Flip, Draggable, Inertia, Observer, SplitText, ScrambleText, Text Replace, Physics2D, PhysicsProps, GSDevTools.
- 허용 범위: 모든 웹사이트·웹앱·디지털 인터페이스. **Webflow와 다른 분야에서 경쟁하는 회사도 사용 가능**하다고 명시.
- **금지 사용(사전 서면 동의 필요)**: 사용자가 코드 없이 시각적으로 애니메이션을 만드는 도구에 GSAP을 넣는데, 그것이 Webflow의 애니메이션 빌더와 경쟁하는 제품을 "장려·유도·실질적으로 돕는" 경우. "경쟁 제품"은 Webflow와 비슷한 시각적 인터페이스로 애니메이션을 만들거나 편집·관리하는 소프트웨어/서비스로 정의.
- 경쟁 제품을 만들 목적의 리버스 엔지니어링 금지. 저작권·브랜드 표시 제거 금지.
- FAQ: AI가 생성한 코드는 금지 사용이 아님. 직접 경쟁하지 않는 니치 도구(예: 시각 효과를 주는 워드프레스 플러그인)는 오히려 권장.
- Webflow가 위반 시 재량으로 해지 가능, 해지되면 사용 중단·사본 파기 의무.
- 약관 개정 시: 개정 후 계속 쓰면 동의로 간주. 동의하지 않으면 개정 시행일 이후 버전은 못 쓰지만, 이전 버전은 이전 조건으로 계속 사용 가능.
- 지식재산권은 Webflow에 있음. 재배포(소스 재배포·번들 포함)에 대한 별도 조항은 페이지에서 찾지 못함.
- 참고: ScrollTrigger 문서 페이지에는 ScrollSmoother가 아직 "회원 전용"이라고 적혀 있어 라이선스 페이지와 충돌함 → 오래된 문서 문구로 보이며, **라이선스 페이지(법적 문서)를 우선**한다.

**5812 UI KIT 관점 판단**
- 고객 웹사이트·앱(웹뷰 포장 포함)에 GSAP을 쓰는 것은 허용 범위.
- **주의할 곳**: UI KIT 안에 "코드 없이 애니메이션을 조합하는 비주얼 편집기/빌더"(예: 노코드 모션 에디터, 타임라인 GUI를 고객에게 제공)를 만든다면 금지 사용에 걸릴 수 있음 → 그런 기능은 GSAP 없이(Motion/CSS) 만들거나 Webflow에 사전 동의를 받아야 함.
- 오픈소스(MIT) 라이선스가 아니므로, UI KIT 자체를 오픈소스로 배포할 경우 GSAP은 **peerDependency로 두고 번들에 포함하지 않는 방식**이 안전(재배포 조항이 명시되지 않았기 때문. 법무 확인 권장).

### 2-3. React에서 쓰기: `useGSAP` (`@gsap/react`)

- `gsap.registerPlugin(useGSAP)`를 한 번 호출(React 버전 차이 문제 회피 목적이라고 설명).
- `useEffect`/`useLayoutEffect` 대신 사용. 내부에서 `gsap.context()`로 감싸 **언마운트 시 트윈·ScrollTrigger·Draggable·SplitText를 자동 revert**.
- 두 번째 인자: 의존성 배열(기본 `[]`) 또는 `{ dependencies, scope, revertOnUpdate }`.
  - `scope`: ref를 주면 `".box"` 같은 선택자가 그 컨테이너 자손으로만 한정됨.
  - `revertOnUpdate`: 기본 false. true면 의존성이 바뀔 때마다 되돌리고 다시 실행.
- **이벤트 핸들러·setTimeout 등 나중에 만든 애니메이션은 자동 정리되지 않음** → `contextSafe()`로 감싸야 함(반환값에서 꺼내거나 콜백 두 번째 인자로 받음).
- 직접 붙인 이벤트 리스너는 반환하는 정리 함수에서 제거.
- SSR: 레이아웃 이펙트를 쓰되 `window`가 없으면 `useEffect`로 대체. Next.js App Router에서는 `"use client"` 필요.
- React 18+ Strict Mode에서 이펙트가 두 번 도는 문제(중복 애니메이션, `from()` 꼬임)를 이 자동 정리가 막아 줌.

### 2-4. `gsap.matchMedia()`로 움직임 줄이기

- `mm.add(조건, 핸들러)`: 조건이 맞을 때 실행, 조건이 풀리면 그 안에서 만든 애니메이션·ScrollTrigger를 자동 revert.
- 조건을 객체로 묶을 수 있음(예: `isDesktop`, `isMobile`, `reduceMotion: "(prefers-reduced-motion: reduce)"`). 핸들러에서 `context.conditions`로 각 조건의 true/false를 읽어 분기. 조건이 바뀌면 되돌린 뒤 새 값으로 다시 실행.
- 문서 예시: 움직임 줄이기면 duration을 0으로 하거나 회전을 생략.
- 사이트 내 토글(체크박스)로 OS 설정을 덮어쓸 때는 `gsap.matchMediaRefresh()`로 재평가.
- 내부에서 context를 쓰므로 `gsap.context()`로 다시 감쌀 필요 없음. `mm.revert()`로 전부 되돌림. 세 번째 인자 또는 생성자 인자로 scope 지정 가능(React ref 가능).

**UI KIT 제안**: `useGSAP` 안에서 `gsap.matchMedia()`를 만들고, 조건 객체에 `reduceMotion`과 `lowPower`(자체 저사양 판정 플래그를 CSS 클래스나 media로 노출) 두 축을 둔다. 움직임 줄이기 → 위치·크기 이동 제거, 투명도만 짧게.

### 2-5. 주요 플러그인 요약

| 플러그인 | 요점 | 주의 |
|---|---|---|
| **ScrollTrigger** | `trigger`, `start`/`end`(문자열·숫자·함수, `clamp()`), `scrub`(true 또는 따라잡는 초), `pin`, `pinSpacing`, `snap`, `toggleActions`(기본 `"play none none none"`), `once`, `markers`, `invalidateOnRefresh`, `refresh()`. 리사이즈 후 200ms 쉬었다가 재계산 | 위에서 아래 순서로 생성(아니면 `ScrollTrigger.sort()`). 핀 고정된 요소 자체를 애니메이션하지 말고 자식을 애니메이션. 트리거 조상에 `content-visibility`, 핀 조상에 `transform`/`will-change` 금지 |
| 모바일 | `ScrollTrigger.normalizeScroll()`은 스크롤을 JS 스레드로 가져와 주소창 출렁임을 줄임. `ScrollTrigger.isTouch`로 입력 종류 판별 | normalizeScroll은 네이티브 스크롤 감각을 바꾸므로 앱 웹뷰에서는 신중히 |
| ScrollSmoother | ScrollTrigger 기반 부드러운 스크롤. 외부 라이브러리(Lenis 등)는 `scrollerProxy()`로 연결 | 위 라이선스 문구 충돌 참고 |
| **SplitText** | `type: chars/words/lines`, 3.13부터 `mask`(줄·단어·글자 단위 클리핑), `autoSplit`+`onSplit`(폰트 로딩·폭 변경 시 다시 쪼개고 애니메이션 재생성), `revert()`로 원래 HTML 복구. 3.13에서 전면 재작성(약 절반 크기) | `aria: "auto"`(기본)는 부모에 aria-label, 조각에 aria-hidden. 링크 등 중첩 요소의 의미가 사라지므로 그런 경우 `"none"` + 스크린리더 전용 사본. 글자 단위만 쪼개면 줄바꿈이 어색 → 단어/줄 포함 또는 `smartWrap`. `text-wrap: balance`와 함께 쓰지 말 것. 폰트 로드 후 분할 |
| **Flip** | `Flip.getState()` → DOM 변경 → `Flip.from(state, vars)`. `absolute`(플렉스·그리드에 유용), `nested`, `scale: true`(width/height 대신 transform, 보통 더 빠름), `onEnter`/`onLeave` | React는 DOM 반영이 늦으므로 렌더 후(예: rAF) `from` 호출, `data-flip-id`와 명시적 `targets`, 여러 컴포넌트는 `Flip.batch()` |
| **Observer** | 휠·터치·포인터·스크롤을 하나로 감지해 `onUp/onDown/onLeft/onRight` 등 방향 콜백. `tolerance`, `dragMinimum`, `wheelSpeed`, `ignore` | 섹션 단위 "스크롤 없는 풀페이지 전환"에 쓰이며 `preventDefault`로 기본 동작을 막음 → 키보드·보조기기 이동 경로를 따로 보장해야 함(문서에 접근성 언급 없음) |

- GSAP 트윈 기본값(gsap.to 문서): `duration` 0.5초, `ease` `"power1.out"`.

### 2-6. React 정리(cleanup) 모범 사례 요약

1. 모든 GSAP 코드는 `useGSAP` 안에서, `scope`에 컨테이너 ref 지정.
2. 클릭·호버 등 사용자 이벤트로 만드는 트윈은 `contextSafe`로 감싼다.
3. 반응형·움직임 줄이기 분기는 `gsap.matchMedia()`(자동 revert).
4. SplitText는 `autoSplit` + `onSplit`에서 애니메이션을 만들어 반환 → 재분할 시 자동 정리.
5. ScrollTrigger는 페이지 순서대로 만들고, 라우트 이동 후 레이아웃이 바뀌면 `ScrollTrigger.refresh()`.
6. Flip은 React 렌더 완료 후 실행, 키 기반 `data-flip-id` 사용.

---

## 3. 부드러운 스크롤: Lenis (참고)

- MIT, 의존성 없음, 브라우저 네이티브 스크롤을 감싸는 방식이라 `position: sticky`·앵커·접근성이 유지된다고 README에 적힘.
- 옵션: `lerp` 기본 0.1(지정 시 duration/easing 무시), `duration` 기본 1.2초, `smoothWheel` 기본 true, `syncTouch` 기본 false(iOS 16 미만에서 불안정할 수 있음).
- **`respectReducedMotion` 기본 true**: 움직임 줄이기면 부드러움을 끄고(`lerp`=1) 프로그램 스크롤도 즉시 이동.
- 제한: CSS scroll-snap 미지원(`lenis/snap` 사용), Safari에서 60fps, 저전력 모드에서 30fps로 제한, iframe 위에서는 동작 안 함, 중첩 스크롤은 설정 필요(`allowNestedScroll`은 매 스크롤마다 DOM을 검사해 느릴 수 있음 → `data-lenis-prevent` 권장).
- GSAP ScrollTrigger 연동: Lenis 스크롤 이벤트에서 `ScrollTrigger.update` 호출, GSAP ticker로 `lenis.raf` 구동, `lagSmoothing(0)`.

**UI KIT 제안**: 모바일 앱 포장 환경에서는 터치 스크롤을 네이티브로 두고(`syncTouch` 끔) 데스크톱 휠만 부드럽게. 움직임 줄이기에서는 Lenis 기본 동작을 그대로 신뢰.

---

## 4. 도구 선택 기준 (제안)

| 상황 | 1순위 | 이유 |
|---|---|---|
| 버튼·입력·토글 등 미세 반응 | CSS transition | JS 비용 0, 중간에 끊기 자연스러움 |
| 컴포넌트 등장/퇴장, 모달, 토스트, 탭 전환 | Motion(`AnimatePresence`, `layout`, `layoutId`) | React 상태와 직결, `reducedMotion="user"` 일괄 적용 |
| 스크롤 진행 연동(진행 막대, 가벼운 패럴랙스) | CSS scroll-driven animation 또는 Motion `useScroll` | 브라우저 ScrollTimeline 가속 |
| 핀 고정 스토리텔링, 복잡한 타임라인, 텍스트 분할, SVG 모핑 | GSAP(ScrollTrigger, SplitText, MorphSVG, Flip) | 타임라인 제어력 |
| 페이지 간 전환 | View Transitions API(+ React `<ViewTransition>` 검토) 또는 Motion | 08 문서 참고 |

---

## 확인하지 못한 것

- Motion에서 속성별 기본 transition 종류(예: x·scale은 스프링, opacity는 트윈인지) — 문서에서 명시를 찾지 못함.
- Motion 유료 상품(Motion+ 등)의 현재 가격·라이선스 범위.
- Motion 15.0.0의 정확한 출시일(변경 이력 2026-11-18 vs npm 2026-12-04 불일치).
- GSAP 4.0 베타의 기능·마이그레이션 내용과 LICENSE.md 본문, 정식 출시 일정.
- GSAP 3.15 릴리스 노트 원문(검색 요약만 봄).
- GSAP 라이선스의 재배포(번들 포함 배포, 오픈소스 패키지에 포함) 허용 여부 — 페이지에 명시 없음. 법무 검토 필요.
- ScrollSmoother가 현재 무료인지: 라이선스 페이지는 포함, ScrollTrigger 문서는 "회원 전용"이라 표기 — 라이선스 페이지가 맞을 가능성이 높지만 공식 해명은 미확인.
- `ScrollTrigger.config({ ignoreMobileResize })` 관련 문서 내용(ScrollTrigger 메인 페이지에서 찾지 못함).
- Motion `drag` 세부 옵션(`dragConstraints`, `dragElastic`, `dragMomentum`) 문서는 별도 페이지라 열어 보지 않음.
