# 효과 카탈로그 (애니메이션 · 전환 · 3D)

- **확인 날짜**: 2026-12-16
- **출처 URL과 약어** (표의 "출처" 칸에 약어로 표기)
  - **[E]** emil-design-eng 스킬(5812 LABS 스킬 라이브러리 수록, 고정 커밋): https://github.com/emilkowalski/skills/blob/85e8e2363b713506e1d5b6e07a0eb2da66be1bc3/skills/emil-design-eng/SKILL.md — MIT
  - **[MT]** https://motion.dev/docs/react-transitions · **[ML]** https://motion.dev/docs/react-layout-animations · **[MP]** https://motion.dev/docs/react-animate-presence · **[MS]** https://motion.dev/docs/react-scroll-animations · **[MG]** https://motion.dev/docs/react-gestures · **[MA]** https://motion.dev/docs/react-accessibility · **[MB]** https://motion.dev/docs/react-reduce-bundle-size — Motion은 MIT
  - **[GL]** https://gsap.com/standard-license · **[GD]** https://gsap.com/docs/v3/GSAP/gsap.to()/ · **[GST]** https://gsap.com/docs/v3/Plugins/ScrollTrigger/ · **[GS]** https://gsap.com/docs/v3/Plugins/SplitText/ · **[GF]** https://gsap.com/docs/v3/Plugins/Flip/ · **[GO]** https://gsap.com/docs/v3/Plugins/Observer/ — GSAP Standard "No Charge" License
  - **[LN]** https://github.com/darkroomengineering/lenis — MIT
  - **[R3]** https://r3f.docs.pmnd.rs/advanced/scaling-performance · **[RP]** https://r3f.docs.pmnd.rs/advanced/pitfalls · **[DP]** https://drei.docs.pmnd.rs/performances/performance-monitor · **[PP]** https://github.com/pmndrs/react-postprocessing — MIT(postprocessing 본체는 Zlib)
  - **[VT]** https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API , https://api.webstatus.dev/v1/features/view-transitions , https://api.webstatus.dev/v1/features/cross-document-view-transitions · **[RVT]** https://react.dev/reference/react/ViewTransition
  - **[SDA]** https://api.webstatus.dev/v1/features/scroll-driven-animations
  - **[RM]** https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion · **[W233]** https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html · **[W222]** https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
  - **[AW:이름]** Awwwards 수상작 상세 페이지 https://www.awwwards.com/sites/<이름> 의 요소·태그 (08 문서 참고)
- **라이선스**: 이 표는 위 문서를 요약·재구성한 것이며 원문·코드를 복제하지 않음. 각 원본의 라이선스는 위에 표기.

## 읽는 법

- **권장 시간·곡선**: 출처에 수치가 있을 때만 적음. 근거 없으면 "—". [E]는 실무 가이드(개인 저자 스킬)이므로 공식 표준이 아니라 출발점 값으로 취급.
- **저사양 비용**: 저가 안드로이드 웹뷰 기준의 상대 평가(제안). transform·opacity만 쓰면 낮음, 레이아웃/블러/대형 리페인트/WebGL은 높아짐([E] 성능 항목, [R3] 근거).
- **움직임 줄이기 시 대체**: 원칙은 "다 없애지 말고, 위치·크기 이동은 빼고 투명도·색 변화는 남긴다"([E], [MA], [RM]). 색·투명도 변화는 WCAG 2.3.3의 "움직임"에 해당하지 않음([W233]).
- 공통 기본값 참고: Motion 트윈 기본 0.3초, 스프링 `bounce` 기본 0.25 [MT] / GSAP 트윈 기본 0.5초 `power1.out` [GD] / UI 애니메이션은 300ms 이하, 퇴장은 등장보다 빠르게, 목록 스태거 30–80ms, UI에 ease-in 금지 [E].

## 표

| # | 효과 이름 | 분류 | 용도 | 권장 도구 | 권장 시간·곡선(근거 있을 때만) | 저사양 비용 | 움직임 줄이기 시 대체 | 출처 |
|---|---|---|---|---|---|---|---|---|
| 1 | 버튼 눌림 축소 | 미세 반응 | 누름 피드백 | CSS `:active` transform | 100–160ms, scale 0.95–0.98(예: 0.97) | 낮음 | 축소 대신 명도·색 변화 | [E] |
| 2 | 호버 색·배경 변화 | 미세 반응 | 누를 수 있음 표시 | CSS transition, `@media (hover:hover) and (pointer:fine)`로 감쌈 | 곡선 `ease` | 낮음 | 그대로 유지(색 변화는 움직임 아님) | [E], [W233] |
| 3 | 포커스 링 등장 | 미세 반응 | 키보드 위치 표시 | CSS `:focus-visible` / Motion `whileFocus` | — | 낮음 | 즉시 표시 | [MG] |
| 4 | 토글 스위치 손잡이 이동 | 미세 반응 | 켜짐/꺼짐 상태 | CSS transition 또는 Motion `layout` | 화면 내 이동은 ease-in-out | 낮음 | 이동 없이 색·아이콘 즉시 전환 | [E], [ML] |
| 5 | 체크 표시 선 그리기 | 미세 반응 | 선택 완료 확인 | CSS `stroke-dashoffset` / Motion `pathLength` | — | 낮음 | 완성된 체크 즉시 표시 | — (일반 기법, 공식 근거 미확인) |
| 6 | 툴팁·작은 팝오버 | 미세 반응 | 보조 설명 | Motion `AnimatePresence` / CSS | 125–200ms, scale 0.97→1 + 투명도, 기준점은 트리거 쪽 | 낮음 | 페이드만 | [E], [MP] |
| 7 | 드롭다운·셀렉트 열림 | 미세 반응 | 목록 펼침 | Motion `AnimatePresence` / CSS | 150–250ms ease-out | 낮음 | 페이드만 | [E] |
| 8 | 입력 오류 흔들기 | 미세 반응 | 오류 주목 | Motion 키프레임 | — | 낮음 | 흔들기 없이 색·아이콘·오류 문구 | [RM] |
| 9 | 로딩 스피너 | 미세 반응 | 대기 표시 | CSS animation | 일정한 움직임은 linear | 낮음 | 느린 투명도 펄스 또는 "불러오는 중" 텍스트 | [E], [W222] |
| 10 | 스켈레톤 반짝임(시머) | 미세 반응 | 로딩 자리 표시 | CSS gradient animation | linear | 낮음~중간(큰 면적 리페인트) | 정적 회색 블록 | [E] |
| 11 | 숫자 카운트업 | 미세 반응 | 지표 강조 | Motion 값 애니메이션 / GSAP | — | 낮음 | 최종값 즉시 표시(스크린리더에도 최종값만) | [AW:pda-architecture "KPI Widget Animation"] |
| 12 | 길게 눌러 확인(홀드 진행) | 미세 반응 | 삭제 등 위험 동작 확인 | Motion `tap={{ hold }}` | 누르는 동안 2s linear, 놓으면 200ms ease-out | 낮음 | 진행 표시는 유지(정보), 이동 효과는 제거 | [E], [MG] |
| 13 | 마그네틱 버튼 | 미세 반응 | 커서 끌림 연출 | Motion motion value + 스프링 / GSAP | — | 중간(pointermove 연속 처리) | 끔(터치 기기에서도 끔) | — (08: 수상작 태그 근거 약함) |
| 14 | 커서 추종 원형 커서 | 미세 반응 | 브랜드 연출 | GSAP / Motion 스프링 | — | 중간 | 기본 커서 | — (08: 근거 약함) |
| 15 | 스와이프·드래그 카드 | 미세 반응 | 넘기기·정렬 | Motion `drag` (`domDrag`) | — | 중간 | 관성 끄고 버튼 대체 수단 제공 | [MG], [MB] |
| 16 | 핀치 확대 | 미세 반응 | 이미지 확대 | Motion `pinch`(`pinchFeatures` 별도 로딩) | — | 중간 | 확대/축소 버튼 | [MG] |
| 17 | 모달 열기·닫기 | 전환 | 대화상자 | Motion `AnimatePresence` | 200–500ms(UI는 300ms 이하 권장), scale 0.95→1 + 투명도, 기준점 중앙, 닫힘이 더 빠르게 | 낮음 | 짧은 페이드 | [E], [MP] |
| 18 | 드로어·바텀시트 | 전환 | 측면/하단 패널 | Motion `AnimatePresence` + `drag` | 200–500ms, `cubic-bezier(0.32, 0.72, 0, 1)` | 낮음~중간 | 페이드 또는 즉시 | [E] |
| 19 | 토스트 알림 | 전환 | 짧은 알림 | Motion `AnimatePresence mode="popLayout"` | 예시 400ms | 낮음 | 페이드 | [E], [MP] |
| 20 | 탭 밑줄(공유 지시자) 이동 | 전환 | 활성 탭 표시 | Motion `layoutId` | 스프링(시간 기반은 `visualDuration`·`bounce`) | 낮음 | 이동 없이 즉시 전환 | [ML], [MT] |
| 21 | 아코디언 펼침 | 전환 | 내용 접기/펼치기 | Motion `layout` | 화면 내 변형은 ease-in-out | 낮음~중간(레이아웃 계산) | 즉시 펼침 | [E], [ML] |
| 22 | 목록 항목 추가·삭제 재배치 | 전환 | 목록 변화 | Motion `layout` + `AnimatePresence popLayout` | 스태거 30–80ms | 중간(항목 많을수록) | 페이드만 | [E], [MP] |
| 23 | 필터·정렬 결과 재배치 | 전환 | 그리드 변화 | Motion `layout` / GSAP Flip(`scale:true`) | — | 중간 | 즉시 재배치 | [ML], [GF], [AW:pda-architecture "Filters Animation"] |
| 24 | 그리드↔리스트 보기 전환 | 전환 | 표시 방식 변경 | GSAP Flip / Motion `layout` | — | 중간 | 즉시 | [GF], [AW:pda-architecture "Projects Switch View"] |
| 25 | 카드→상세 확장(공유 요소) | 전환 | 목록에서 상세로 | Motion `layoutId` / View Transitions / Flip | — | 중간 | 크로스페이드 | [ML], [VT], [AW:pda-architecture "Modal Morph"] |
| 26 | 이미지 라이트박스 확대 | 전환 | 이미지 크게 보기 | Motion `layoutId` | — | 중간 | 페이드 | [ML] |
| 27 | 단계(마법사) 좌우 슬라이드 | 전환 | 다음/이전 단계 | Motion `AnimatePresence` + `custom`(방향) | — | 낮음 | 페이드 | [MP] |
| 28 | 아이콘 모핑(메뉴↔닫기) | 전환 | 상태 전환 | CSS/SVG, GSAP MorphSVG | ease-in-out | 낮음 | 즉시 교체 | [E], [GL] |
| 29 | 스크롤 등장(페이드업) | 스크롤 | 섹션 등장 | Motion `whileInView` + `viewport={{ once:true }}` | — | 낮음(IntersectionObserver 풀) | 투명도만 또는 즉시 표시 | [MS], [W233] |
| 30 | 스크롤 진행 막대 | 스크롤 | 읽기 진행 표시 | CSS scroll-driven animation / Motion `useScroll` | — | 낮음(가능하면 ScrollTimeline 가속) | 유지(정보 제공) | [MS], [SDA] |
| 31 | 패럴랙스 | 스크롤 | 깊이감 | CSS scroll-driven / Motion `useScroll`+`useTransform` / GSAP | — | 낮음~중간 | 끔(y=0) | [MA], [W233], [AW:huxley-saga], [AW:casa-momo] |
| 32 | 핀 고정 스크롤 스토리텔링 | 스크롤 | 제품·서사 설명 | GSAP ScrollTrigger `pin` + `scrub` | — | 중간~높음 | 고정 해제, 단계별 정적 섹션으로 펼침 | [GST], [AW:premotio], [AW:kiss-branding] |
| 33 | 가로 스크롤 섹션 | 스크롤 | 사례 나열 | GSAP ScrollTrigger(pin + x 이동) | — | 중간 | 세로 목록 또는 일반 가로 스와이프 | [GST], [AW:kiss-branding] |
| 34 | 부드러운 스크롤 | 스크롤 | 휠 스크롤 감속 | Lenis | `lerp` 0.1 또는 `duration` 1.2초(기본값) | 중간(Safari 60fps·저전력 30fps 제한) | Lenis가 자동 해제(`respectReducedMotion` 기본 true). 모바일 터치는 네이티브 유지 권장 | [LN] |
| 35 | 풀페이지 섹션 넘김 | 스크롤 | 섹션 단위 이동 | CSS scroll-snap / GSAP Observer | — | 중간 | 일반 스크롤 | [GO] |
| 36 | 스크롤 연동 단어 강조 | 스크롤 | 문장 읽기 유도 | GSAP SplitText + ScrollTrigger `scrub` | — | 중간(DOM 노드 증가) | 문장 전체 정적 표시 | [GS], [GST], [AW:casa-momo "Headline Scroll Animation"] |
| 37 | 스크롤 이미지 시퀀스(프레임 재생) | 스크롤 | 제품 회전 연출 | canvas + GSAP `scrub` | — | 높음(이미지 다수 디코딩·메모리) | 대표 프레임 1장 | [GST] (기법 자체의 공식 문서는 미확인) |
| 38 | 스크롤 방향 따라 헤더 숨김 | 스크롤 | 화면 확보 | Motion `useScroll` / CSS | — | 낮음 | 즉시 숨김/표시 | [MS] |
| 39 | 푸터 리빌 | 스크롤 | 마무리 연출 | CSS sticky / GSAP | — | 낮음 | 유지 가능 | [AW:huxley-saga "Footer Reveal"], [AW:premotio] |
| 40 | 같은 문서 페이지 전환(SPA) | 페이지 | 라우트 이동 | View Transitions API(`startViewTransition`) / React `<ViewTransition>` | — | 낮음~중간(스냅샷) | 짧은 페이드 또는 즉시. React는 자동으로 줄여 주지 않으므로 CSS 미디어쿼리로 처리 | [VT], [RVT] |
| 41 | 문서 간 전환(MPA) | 페이지 | 다중 페이지 사이트 | CSS `@view-transition { navigation: auto }` | — | 낮음 | 즉시 | [VT](Baseline 신규 2026-12-08) |
| 42 | 덮개·마스크 와이프 전환 | 페이지 | 브랜드형 페이지 전환 | GSAP 타임라인 / Motion | — | 중간 | 페이드 | [AW:pda-architecture "Page Transition"], [AW:the-content-architecture] |
| 43 | 프리로더·인트로 시퀀스 | 페이지 | 첫 진입 연출 | GSAP 타임라인 / 영상 | 자동 움직임은 5초 넘기지 않거나 멈춤 수단 제공 | 중간(영상은 데이터 비용 큼) | 생략하고 본문 즉시 | [W222], [AW:daddy-yankee], [AW:monet-100], [AW:griflan-labs] |
| 44 | 라우트 간 공유 요소 | 페이지 | 썸네일→상세 이어짐 | `view-transition-name` / Motion `layoutId` | — | 중간 | 크로스페이드 | [VT], [ML] |
| 45 | 텍스트 분할 등장(글자·단어·줄 마스크) | 장식 | 헤드라인 강조 | GSAP SplitText(`mask`, `autoSplit`) / Motion 스태거 | 스태거 30–80ms | 낮음~중간(DOM 노드 수) | 문장 전체 페이드. 분할 시 aria 처리 필수 | [GS], [E], [AW:huxley-saga "Home Title Sequence"] |
| 46 | 마키(흐르는 띠 텍스트) | 장식 | 로고·키워드 나열 | CSS animation | linear | 낮음 | 정지 + 일시정지 버튼(5초 넘게 자동 이동 시 필수) | [E], [W222] |
| 47 | 그레인·노이즈 질감 | 장식 | 질감 | 정적 SVG/PNG 오버레이 / 후처리 `Noise` | — | 정적이면 낮음, 매 프레임 갱신이면 중간~높음 | 정적 질감 또는 끔 | [PP] |
| 48 | 흐르는 그라디언트 배경 | 장식 | 분위기 | CSS / WebGL 셰이더 | — | 중간~높음 | 정적 그라디언트 | — (근거 미확인) |
| 49 | 반투명 블러(글래스) 레이어 | 장식 | 층 구분 | CSS `backdrop-filter` | blur 20px 미만 | 중간~높음 | 불투명 배경(대비도 개선) | [E], [AW:garcy-studio "frosted glass"] |
| 50 | SVG 선 그리기 | 장식 | 도식·서명 연출 | GSAP DrawSVG / Motion `pathLength` | — | 낮음 | 완성된 선 즉시 | [GL] |
| 51 | SVG 모양 모핑 | 장식 | 도형 변형 | GSAP MorphSVG | — | 낮음~중간 | 최종 모양 | [GL] |
| 52 | 텍스트 스크램블 | 장식 | 기술적 분위기 | GSAP ScrambleText | — | 낮음 | 최종 텍스트 즉시(스크린리더에 최종값만) | [GL] |
| 53 | 무한 캔버스·드래그 갤러리 | 장식 | 작품 탐색 | GSAP Draggable/Observer / WebGL | — | 중간~높음 | 일반 그리드 + 페이지 이동 | [AW:garcy-studio], [AW:kiss-branding "Menu – Infinite"] |
| 54 | 3D 제품 뷰어(드래그 회전) | 3D | 제품 소개 | R3F + drei, `frameloop="demand"` | — | 높음 | 사용자가 직접 돌리는 건 허용, 관성·자동 회전 끔. 저사양은 정적 렌더 이미지 | [R3], [W233] |
| 55 | 3D 히어로 배경(자동 회전·부유) | 3D | 첫 화면 연출 | R3F | — | 높음 | 정지 프레임 1장 | [R3], [AW:no-mercy-michel], [AW:yogi-suria-one-thread] |
| 56 | 마우스 따라 기울기(틸트) | 3D | 카드·히어로 입체감 | CSS `perspective` transform / R3F | — | CSS면 낮음, R3F면 중간 | 끔 | [W233] |
| 57 | WebGL 이미지 왜곡(호버·스크롤) | 3D | 갤러리 연출 | three.js/R3F 셰이더 | — | 높음 | 일반 이미지 + 투명도 변화 | [AW:premotio "gallery distortion by scroll"], [AW:ethiack] |
| 58 | 스크롤 연동 카메라 이동 | 3D | 3D 스토리텔링 | R3F + GSAP ScrollTrigger | — | 높음 | 장면별 정적 이미지 | [GST], [AW:yogi-suria-one-thread "riding the thread"] |
| 59 | 파티클 필드 | 3D | 배경 장식 | R3F `instancedMesh` / Points | — | 중간~높음(드로 콜은 수백 이하 권장, 인스턴싱으로 1회) | 정적 | [R3] |
| 60 | 후처리(블룸·피사계심도·비네트) | 3D | 영화 같은 질감 | `@react-three/postprocessing` | — | 높음(전체 화면 픽셀당 비용) | 끔. 번쩍임은 초당 3회 이하 | [PP], [W222](2.3.1 언급) |
| 61 | 3D 캐릭터·오브젝트 상호작용 | 3D | 몰입형 체험 | R3F + drei | — | 높음 | 정적 일러스트 + DOM 설명 | [AW:continuance], [AW:monet-100] |
| 62 | WebGL 페이지 워프 전환 | 3D | 섹션 간 전환 | three.js/R3F 셰이더 + GSAP | — | 높음 | 페이드 | [AW:premotio "WebGL warp transition by scroll"] |

## 3D 공통 저사양 장치 (효과가 아니라 모든 3D 행에 깔리는 기반)

| 장치 | 내용 | 출처 |
|---|---|---|
| `dpr` 제한 | Canvas 기본 `[1, 2]`. 모바일은 상한을 더 낮추는 것을 제안 | [R3] Canvas 문서(07 문서) |
| `PerformanceMonitor` | FPS 하락 시 dpr 낮추기, `flipflops={3}` + `onFallback`으로 고정 | [DP] |
| `AdaptiveDpr` / `regress()` | 조작 중 일시적 품질 하향 | [R3] |
| `frameloop="demand"` | 변화가 있을 때만 렌더 | [R3] |
| 인스턴싱·재사용 | 드로 콜 수백 이하, 지오메트리·머티리얼 공유, `useFrame`에서 setState 금지 | [R3], [RP] |

---

## 확인하지 못한 것

- Material Design 3의 duration/easing 토큰 값(m3.material.io가 JS 전용이라 본문을 읽지 못함). 그래서 시간·곡선은 [E]와 라이브러리 기본값만 근거로 씀.
- 마그네틱 버튼, 커서 추종, 흐르는 그라디언트, 체크 표시 그리기, 스크롤 이미지 시퀀스의 공식·권위 있는 근거 문서.
- 각 효과의 실제 측정 비용(저사양 비용은 원리 기반 상대 평가이며 실기기 측정 아님).
- `interpolate-size`/`calc-size()` 같은 CSS 높이 애니메이션 신기능의 지원 현황(아코디언 대체 수단으로 검토할 만하나 미조사).
- Lottie 등 벡터 애니메이션 포맷(이번 범위에서 조사하지 않음).
