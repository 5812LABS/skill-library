# 08. 수상작 웹 모션 경향 (Awwwards 관찰) + View Transitions 지원 현황

- **확인 날짜**: 2026-12-16
- **출처 URL**
  - 목록: https://www.awwwards.com/websites/ , https://www.awwwards.com/websites/sites_of_the_day/ , https://www.awwwards.com/websites/three-js/ , https://www.awwwards.com/websites/gsap/ , https://www.awwwards.com/websites/webgl/
  - 개별 수상작 페이지(직접 열어 본 19개): https://www.awwwards.com/sites/ 아래의 `no-mercy-michel`, `the-content-architecture`, `yogi-suria-one-thread`, `fine-acts`, `ethiack`, `yehor-herasymenko-26`, `monument`, `griflan-labs`, `continuance`, `premotio`, `monet-100`, `pda-architecture`, `garcy-studio`, `kiss-branding`, `casa-momo`, `daddy-yankee`, `huxley-saga`, `night-drive-racing-game`, `lando-norris`
  - 지원 현황: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API , https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition , https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition , https://api.webstatus.dev/v1/features/view-transitions , https://api.webstatus.dev/v1/features/cross-document-view-transitions , https://api.webstatus.dev/v1/features/scroll-driven-animations , https://react.dev/reference/react/ViewTransition
  - 접근성 기준: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html , https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- **라이선스**: Awwwards 페이지와 각 수상 사이트의 디자인·영상은 각 저작권자 소유. 이 문서는 공개 페이지의 **태그·요소 이름만 참고**했고 화면·코드·문구를 복제하지 않음. MDN 문서는 CC-BY-SA 2.5, webstatus.dev 데이터는 web-platform-dx(Apache-2.0 계열로 알려져 있으나 이번에 미확인).

---

## 1. 조사 방법과 한계

- Awwwards의 "Sites of the Day" 목록(2026-11-16 ~ 12-16, 31개)과 Three.js / GSAP / WebGL 기술 태그 목록 1페이지를 확인했다.
- 그중 19개 수상작의 상세 페이지를 열어 **기술 태그**와 **하이라이트 요소 이름**(예: "Page Transition", "Gallery distortion by scroll")을 수집했다. 영상 자체는 볼 수 없어서, 효과의 구체적 모양은 요소 이름과 태그로 추정한 것이다.
- Awwwards의 "Animation"/"3D" 등은 카테고리라기보다 태그로 붙어 있었다. 목록 화면에는 사이트별 태그가 나오지 않아 개별 페이지를 열어야 했다.
- Site of the Year 2025: 연간 시상 페이지에서 수상작 목록을 읽지 못했다. 검색 결과에 "Lando Norris(OFF+BRAND)"가 SOTY 2025 배지와 함께 보였지만, 해당 사이트 상세 페이지에는 "Site of the Day, 2025-11-17"만 표시되어 **확정하지 못함**.

## 2. 열어 본 19개 사이트의 기술 태그 집계

| 태그 | 사이트 수 | 해당 사이트 |
|---|---|---|
| WebGL | 11 | No Mercy Michel, Huxley Saga, Ethiack, Griflan Labs, Continuance, Monet 100, Night Drive Racing Game, Yogi Suria—One Thread, Yehor Herasymenko '26, The Content Architecture, Lando Norris |
| GSAP | 8 | Monument, Huxley Saga, Kiss Branding, Monet 100, premotio, Night Drive, Yehor Herasymenko '26, Lando Norris |
| Three.js | 7 | No Mercy Michel, Continuance, Monet 100, premotio, Night Drive, Yogi Suria, Yehor Herasymenko '26 |
| 3D | 7 | No Mercy Michel, Continuance, Monet 100, Night Drive, Yogi Suria, Garcy Studio, Lando Norris |
| Storytelling | 6 | Ethiack, Daddy Yankee, Continuance, premotio, Yogi Suria, Garcy Studio |
| Sound-Audio | 4 | Daddy Yankee, Night Drive, Yogi Suria, Garcy Studio |
| 노코드/빌더(Webflow·Framer·WordPress) | 6 | Fine Acts(WP), Monument(WP), Kiss Branding(WP), Daddy Yankee(Webflow), Casa Momo(Framer), Lando Norris(Webflow) |
| Motion(Framer Motion) / Lenis | 0 | 태그로 명시된 곳 없음 |

관찰: 수상작은 **WebGL+GSAP** 조합이 지배적이다. 다만 태그는 제작자가 직접 고르는 것이라 누락이 많을 수 있다(예: 부드러운 스크롤 라이브러리는 거의 표기되지 않음). Motion이 태그에 없다는 사실이 "안 쓰인다"는 뜻은 아니다.

참고 점수: No Mercy Michel(2026-12-16 SOTD) 개발 점수에서 애니메이션/전환 8.00, **접근성 6.60** — 화려한 모션과 접근성이 반비례하는 경향의 한 사례.

## 3. 반복적으로 보인 효과 패턴

각 항목의 "관찰 근거"는 위 사이트 상세 페이지의 요소 이름/태그. 저사양 비용은 저가 안드로이드 웹뷰 기준의 상대 평가(제안).

| # | 패턴 | 무엇인가 | 주로 쓰는 도구 | 저사양 비용 | 접근성 위험 | 관찰 근거 |
|---|---|---|---|---|---|---|
| 1 | **프리로더/인트로 시퀀스** | 첫 진입 시 로고·숫자·영상 인트로 후 본문 노출 | GSAP 타임라인, 영상, CSS | 중간(영상이면 데이터 비용 큼) | 본문 도달 지연, 5초 넘게 자동 재생되면 WCAG 2.2.2 | Daddy Yankee "Preloader", Griflan "Loading", Kiss "Loader – Home Cover", Monet 100 "Preloader"/"Video intro", premotio "loading animation", Casa Momo "Hero Animation", Huxley "Home Title Sequence" |
| 2 | **스크롤 스토리텔링(핀 고정 장면 전개)** | 스크롤에 맞춰 장면이 고정된 채 단계별로 바뀜 | GSAP ScrollTrigger(pin, scrub), CSS scroll-driven | 중간~높음 | 스크롤 하이재킹 느낌, 전정 자극, 키보드 사용자 길 잃음 | premotio "scroll storytelling" 여러 개·"product presentation by scroll", Kiss "Scrollytelling About Page", Yogi Suria "riding the thread" |
| 3 | **페이지 전환** | 라우트 이동 시 덮개·마스크·공유 요소로 이어지는 전환 | View Transitions API, GSAP, Motion | 낮음~중간 | 전환 중 입력 차단, 큰 화면 이동은 전정 자극 | PDA "Page Transition", The Content Architecture "Page Transition", Monument "Menu and Transition" |
| 4 | **WebGL 이미지 왜곡/셰이더 반응** | 마우스·스크롤에 따라 이미지가 휘거나 물결치는 셰이더 | three.js/R3F + GLSL, OGL | 높음 | 시각적 혼란, 대체 텍스트 누락 위험 | premotio "gallery distortion by scroll"·"WebGL warp transition by scroll"·"WebGL paper cards mouse interaction", Ethiack "Shaders animation with mouse interaction" |
| 5 | **3D 장면 히어로/몰입형 공간** | 첫 화면 또는 전체를 3D 장면으로 구성 | R3F/three.js | 높음 | 3D 안의 정보 접근 불가, 배터리·발열 | No Mercy Michel(3D, Three.js), Continuance "Book Character", Monet 100 "Immersive experience", Yogi Suria "orbiting the egg", Night Drive(게임, WebGPU 언급), Lando Norris(3D) |
| 6 | **패럴랙스** | 층마다 다른 속도로 움직여 깊이감 | CSS scroll-driven, Motion `useScroll`, GSAP | 낮음~중간 | WCAG 2.3.3에서 대표적 비필수 움직임 | Huxley "Parallax Desert", Casa Momo "Tunnel Parallax Section", Daddy Yankee 태그 Parallax |
| 7 | **헤드라인/타이틀 텍스트 애니메이션** | 제목이 글자·줄 단위로 등장, 스크롤로 변형 | GSAP SplitText, Motion stagger, CSS | 낮음 | 쪼갠 글자를 스크린리더가 한 글자씩 읽음(aria 처리 필요) | Casa Momo "Headline Scroll Animation", No Mercy "Titles"(Transition), Huxley "Home Title Sequence", 태그 Typography 다수 |
| 8 | **가로 스크롤 섹션** | 세로 스크롤을 가로 이동으로 변환 | GSAP ScrollTrigger(pin + x), CSS | 중간 | 터치·키보드에서 방향 혼란 | Kiss "Case Studies – Horizontal Scroll" |
| 9 | **무한 메뉴/무한 캔버스 갤러리** | 끝없이 반복되는 메뉴·드래그로 탐색하는 큰 캔버스 | GSAP Draggable/Observer, WebGL, CSS | 중간~높음 | 끝이 없어 탐색·포커스 순서가 무너짐 | Kiss "Menu – Infinite", Garcy "An infinite canvas of our work" |
| 10 | **레이아웃 재배치(필터·보기 전환)** | 필터·그리드/리스트 전환 시 항목이 제자리로 이동 | Motion `layout`, GSAP Flip | 낮음~중간 | 낮음(짧으면) | PDA "Filters Animation"·"Projects Switch View Animation", Fine Acts "Filter system" |
| 11 | **모달 모핑(카드→모달 확장)** | 누른 요소가 커지며 모달이 됨 | Motion `layoutId`, View Transitions, Flip | 낮음~중간 | 포커스 이동·복귀 처리 필요 | PDA "Modal Morph Opening Animation", Yogi Suria "project window" |
| 12 | **호버 반응(카드·링크)** | 마우스 올리면 이미지·텍스트 변화, 커서 반응 | CSS, Motion `whileHover` | 낮음 | 터치에서 의미 없음, 정보가 호버에만 있으면 문제 | Fine Acts "Hover effects", PDA "News / Articles Cards Hover Animation", 태그 Microinteractions(Yehor, Garcy) |
| 13 | **푸터 리빌** | 마지막에 푸터가 뒤에서 드러남 | CSS sticky/position, GSAP | 낮음 | 낮음 | Huxley "Footer Reveal", premotio "footer and scroll to reveal app" |
| 14 | **사운드 연동** | 효과음·배경음과 인터랙션 결합 | Web Audio, Howler 등 | 낮음~중간 | 자동 재생 소리는 WCAG 1.4.2, 끄기 필요 | 태그 Sound-Audio: Daddy Yankee, Night Drive, Yogi Suria, Garcy |
| 15 | **인터랙티브 다이어그램/숫자 위젯** | 설명용 다이어그램·KPI 숫자가 움직이며 등장 | SVG + GSAP/Motion | 낮음 | 숫자 카운트업은 스크린리더에 최종값 제공 필요 | Ethiack "Interactive Diagram", PDA "KPI Widget Animation" |
| 16 | **비포/애프터 슬라이더** | 드래그로 두 이미지 비교 | CSS clip-path + 포인터 | 낮음 | 키보드 조작(슬라이더 role) 필요 | PDA "Before / After Animation Component" |
| 17 | **반투명(프로스티드 글래스) 레이어 스크롤** | 블러 배경 위로 콘텐츠 스크롤 | CSS `backdrop-filter` | 중간~높음(블러는 저사양 GPU에 부담) | 대비 저하 | Garcy "Client stories behind frosted glass" |
| 18 | **커맨드 팔레트(⌘K) 메뉴** | 단축키로 여는 검색형 메뉴 | CSS/Motion | 낮음 | 자주 쓰는 동작은 애니메이션 최소화 권장 | Garcy "⌘K – Studio search…" |
| 19 | **3D 인터랙션 게임형 경험** | 운전·조작 등 게임 요소 | three.js/R3F, WebGPU | 매우 높음 | 키보드·대체 수단 필요 | Night Drive "Drifting", "Using Nitro", "Color Grading & View Modes" |
| 20 | **필터·이펙트(그레인/색보정 등)** | 화면 전체에 질감·색 효과 | 후처리, CSS/SVG 필터 | 중간~높음 | 깜빡이는 노이즈는 번쩍임 주의 | 태그 "Filters and Effects": Huxley, premotio, Night Drive (구체 효과는 미확인) |

### 사용자가 예로 든 패턴 중 이번 관찰에서 근거가 약했던 것

| 패턴 | 상태 |
|---|---|
| 부드러운 스크롤(Lenis 등) | 태그로 표기된 사이트 없음. 실제로는 흔할 수 있으나 **이번 관찰로는 확인하지 못함** |
| 커서 따라다니기, 마그네틱 버튼 | 요소 이름에 직접 등장하지 않음("Mouse Interaction" 분류만 다수: No Mercy, Ethiack, premotio, Fine Acts, PDA) |
| 마키(흐르는 띠 텍스트) | 관찰 근거 없음 |
| 그레인/노이즈 | "Filters and Effects" 태그만 있고 구체 확인 못 함 |
| View Transitions API 사용 | 태그로 표기된 사이트 없음 |

## 4. View Transitions API 지원 현황 (2026-12-16)

| 기능 | 상태 | 브라우저별 최초 지원 |
|---|---|---|
| 같은 문서 전환 `document.startViewTransition()` | **Baseline 2025 신규 지원**(MDN 배너: 2025년 10월부터). webstatus.dev 기준 low_date 2025-10-14 | Chrome/Edge 111(2023-03), Safari·iOS Safari 18(2024-09), Firefox 144(2025-10-14) |
| `view-transition-class` | Baseline 신규(2025-10-14) | Chrome 125, Safari 18.2, Firefox 144 |
| 문서 간(MPA) 전환 `@view-transition { navigation: auto }` | **Baseline 2026 신규 지원**(MDN 배너: 2026년 12월부터). webstatus.dev 기준 low_date **2026-12-08** | Chrome/Edge 126(2024-06), Safari 18.2(2024-12), Firefox 162(2026-12-08) |
| (참고) CSS 스크롤 기반 애니메이션 `animation-timeline` | Baseline 신규(2026-10-27) | Chrome 115, Safari 26(2025-09), Firefox 159(2026-10-27) |
| (참고) `prefers-reduced-motion` | Baseline 널리 지원(2020-01부터) | — |

- "신규 지원(newly)"은 최신 브라우저에서만 된다는 뜻 → 모바일 앱 웹뷰(특히 OS 업데이트가 늦은 안드로이드 기기, iOS 18 미만)에서는 **점진적 향상**으로 써야 함. 지원하지 않으면 그냥 즉시 바뀌게 두면 됨.
- webstatus.dev의 WPT 점수에서 Chrome Android의 같은 문서 전환 점수가 0.26 수준으로 낮게 표시됨(데스크톱 Chrome 0.96). 의미(테스트 미실행인지 실제 결함인지)는 확인하지 못함 → 안드로이드 실기기 테스트 필수.
- MDN 개요 페이지에는 움직임 줄이기 지침이 없었다. React 문서는 `<ViewTransition>`이 움직임 줄이기를 자동으로 끄지 않으므로 CSS `@media (prefers-reduced-motion)`로 직접 줄이라고 안내.
- React `<ViewTransition>`: 문서 예시가 대부분 `19.3.0-canary`를 쓰고 일부는 안정판 19.3.0을 씀 → 안정 채널 포함 여부는 **확인하지 못함**.

## 5. UI KIT에 주는 시사점 (제안)

1. 수상작 수준의 연출(1~5, 9, 19번)은 **"쇼케이스 계층"**으로 분리하고, 기본 컴포넌트 계층(10~13번 같은 짧은 전환)과 섞지 않는다.
2. 쇼케이스 계층 효과는 모두 ① 움직임 줄이기 대체안 ② 저사양 대체안(정적 이미지) ③ 끄기 스위치를 갖춰야 등록 가능하게 한다.
3. 정보는 항상 DOM에. 3D·WebGL·캔버스 안에만 있는 텍스트·버튼 금지.
4. 자동 재생되는 움직임(프리로더, 마키, 배경 영상, 자동 회전)은 5초 규칙(WCAG 2.2.2)과 일시정지 수단을 기본 제공.
5. 페이지 전환은 View Transitions를 1순위로 하되, 지원 안 되는 웹뷰에선 전환 없이 즉시 교체.

---

## 확인하지 못한 것

- Awwwards Site of the Year 2025 수상작과 후보 목록(연간 시상 페이지에서 읽지 못함, Lando Norris 여부 미확정).
- 각 수상작 영상 속 효과의 실제 모양(요소 이름·태그로만 추정).
- Awwwards에 "Animation" 전용 카테고리 목록 페이지가 있는지(카테고리 필터에는 없고 태그로만 확인).
- 부드러운 스크롤·커서 추종·마그네틱 버튼·마키·그레인·View Transitions의 실제 사용 빈도(태그 근거 없음).
- webstatus.dev에서 Chrome Android의 View Transitions WPT 점수가 낮은 이유.
- React `<ViewTransition>`의 안정판 포함 여부.
- webstatus.dev 데이터의 라이선스.
