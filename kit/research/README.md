# research/ · 출처별 조사 기록 (Claude 안)

조사일 2026-12-16. 네 갈래로 나눠 동시에 조사했다(① 컴포넌트 라이브러리 ② 플랫폼 가이드·접근성 ③ 움직임·3D ④ 상황별 구성). 각 파일은 맨 위에 출처 주소·라이선스·확인 날짜, 맨 아래에 **확인하지 못한 것**을 적었다. 버전·수치는 그날 출처를 열어 확인한 것만 적었다.

## 과제가 요구한 네 가지가 어디 있나

| 요구 | 파일 |
|---|---|
| 컴포넌트 전체 목록 대조표 (어떤 라이브러리에 무엇이 있는지) | **`00-component-matrix.md`** (132행 × 8개 출처 + 5812 KIT 열). 원본 두 조각: `matrix-part-libraries.md`, `matrix-part-platforms.md`. 합치는 스크립트: `tools/merge-matrix.mjs` |
| 움직임·3D 효과 목록 | **`effects-catalog.md`** (62개 효과: 분류·도구·시간·저사양 비용·움직임 줄이기 대체) |
| 디자인 규칙 비교 | **`rules-comparison.md`** (간격·서체·색·높낮이·모서리·상태·초점·터치·화면 너비·움직임·접근성). 5812 결정은 `../SYSTEM.md` 3장 |
| 출처 주소와 라이선스 | 아래 표 + 각 파일 머리말 |
| (추가) 상황별 구성 25가지 | **`11-situational-patterns.md`**, 출처 대조 `patterns-matrix.md` |

## 파일 목록

| 파일 | 내용 |
|---|---|
| `01-shadcn-ui.md` | 컴포넌트 목록, 레지스트리 형식(`registry.json`·`registry-item.json`), CLI, 테마 변수, 2026-07 Base UI 기본값 전환 |
| `02-chakra-ui.md` | v3.38 컴포넌트, 토큰·의미 토큰·레시피·슬롯 레시피, Ark UI/Zag 기반 |
| `03-astryx.md` | Meta 의 오픈소스 디자인 시스템(베타, React 19 + StyleX, 약 200개 컴포넌트, 에이전트용 도구) |
| `04-material-3.md` | 타입 스케일, 모서리 10단계, 높이 0~5, 상태 층 불투명도, 움직임 토큰과 Expressive 스프링, 창 크기 등급 |
| `05-apple-hig.md` | 컴포넌트·패턴 목록, 터치 44pt, Dynamic Type, Liquid Glass, Reduce Motion 지침 |
| `06-motion-and-gsap.md` | Motion 15 API, GSAP 3.15 라이선스 현황, useGSAP·matchMedia·SplitText 정리 규칙 |
| `07-3d-r3f.md` | R3F 9.8 / drei 10.7 / three 0.187, 성능(frameloop·dpr·PerformanceMonitor), 저사양 등급 |
| `08-awwwards-trends.md` | 수상작 19곳에서 직접 본 효과 경향, View Transitions 지원 현황 |
| `09-a11y-and-mobile-web.md` | WCAG 2.2 관련 기준, APG 패턴 목록, 안전 영역·dvh·inputmode·autocomplete 등 모바일 웹 |
| `10-headless-layers.md` | Base UI vs React Aria vs Radix 비교 → 추천: Base UI |
| `11-situational-patterns.md` | 결제·로그인·가입·재설정·로더·빈·오류·온보딩·설정·검색·알림·대시보드·표·폼·랜딩 등 25개 상황 |
| `00-component-matrix.md`, `effects-catalog.md`, `rules-comparison.md`, `patterns-matrix.md` | 대조표들 |

## 출처와 라이선스 요약

| 출처 | 주소 | 라이선스·이용 조건 | 이 KIT 에서 쓴 방식 |
|---|---|---|---|
| shadcn/ui | https://ui.shadcn.com · https://github.com/shadcn-ui/ui | MIT | 배포 방식(레지스트리)과 CSS 변수 테마 구조를 참고. 코드는 가져오지 않음 |
| Chakra UI v3 | https://chakra-ui.com · GitHub chakra-ui/chakra-ui | MIT | 의미 토큰·레시피 개념 참고 |
| Astryx (Meta) | https://astryx.atmeta.com · GitHub meta/astryx | 코드 MIT, 사이트 이용 약관 https://opensource.fb.com/legal/terms | 컴포넌트 목록 대조, 에이전트용 문서 방식 참고 |
| Base UI | https://base-ui.com | MIT | 복잡한 위젯의 헤드리스 층으로 제안(1차 코드에는 미사용) |
| React Aria Components | https://react-aria.adobe.com | Apache-2.0 | 날짜·색 선택 등 보조 층 후보 |
| Radix Primitives | https://github.com/radix-ui/primitives | MIT | 비교만 |
| Material 3 | https://m3.material.io | 가이드 Apache 2.0 또는 CC BY 4.0, material-web 코드 Apache-2.0(유지보수 모드) | 규칙 수치 비교 |
| Material 3 Design Kit (Figma) | Figma Community | 내려받기 시 Google 약관 동의(공개 설명 기준) | 내려받지 않음 |
| Apple HIG | https://developer.apple.com/design/human-interface-guidelines | © Apple, 복제 금지 약관 | 수치·원칙만 요약, 문구 인용 없음 |
| WCAG 2.2 · WAI-ARIA APG | https://www.w3.org/TR/WCAG22/ · https://www.w3.org/WAI/ARIA/apg/ | W3C Document License / W3C Software License | 접근성 기준, 키보드 패턴(탭·라디오 그룹) |
| MDN | https://developer.mozilla.org | 본문 CC BY-SA 2.5(직접 확인 못 함) | 안전 영역·viewport·View Transitions 지원 확인 |
| Motion | https://motion.dev · npm `motion` | MIT | 의존성으로 사용 |
| GSAP | https://gsap.com/standard-license · npm `gsap` | GSAP Standard "no charge" 라이선스(무료·상업 가능, 오픈소스 아님, Webflow 경쟁 노코드 빌더에 넣으려면 서면 동의) | 의존성으로만 사용(번들·재배포하지 않음) |
| React Three Fiber · drei · three.js | https://github.com/pmndrs/react-three-fiber · drei · https://threejs.org | MIT | 의존성으로 사용 |
| lucide-react | https://lucide.dev | ISC | 아이콘 의존성 |
| Pretendard | https://github.com/orioncactus/pretendard | SIL OFL 1.1(저장소 표기, 이번에 라이선스 파일은 직접 열지 않음) | 임시 서체, CDN 으로 불러옴 |
| Awwwards | https://www.awwwards.com | 각 저작권자 소유 | 태그·효과 이름만 관찰 |
| GOV.UK Design System | https://design-system.service.gov.uk | MIT(코드) · OGL v3(문서) | 오류 요약·폼 패턴 근거 |
| web.dev · NN/g · Baymard | 각 사이트 | 각 사이트 약관(web.dev 는 CC BY 4.0) | 로그인·결제 폼 규칙, 기다림 표시 기준 근거(요약만) |
| 5812 LABS 확정 CI | Figma ghVKV78iajuI57KHhAn5DZ, node 18:2 (CI 마스터 보드) | 사내 자료 | 브랜드 7색, 조형 규칙 |
| 5812labs.com | https://5812labs.com | 사내 | 서체(Pretendard)만 참고 |

## 스킬 라이브러리

`D:/Shepherd/Orca/skill-library` 의 표에서 맞는 스킬을 골라 고정 커밋의 SKILL.md 문서만 읽고 따랐다(스크립트·설치 명령은 실행하지 않음).

| 스킬 | 고정 커밋 | 어디에 반영 |
|---|---|---|
| design-system (albertzhangz10/design-system-skill) | 22da585 | SYSTEM.md 의 토큰·규칙·컴포넌트 문서 구성(색 역할 표, 상태 표, 레이아웃 등급, Do/Don't) |
| emil-design-eng (emilkowalski/skills) | 85e8e23 | MOTION.md 의 결정 순서(움직일지 → 목적 → 곡선 → 시간), 곡선 값, scale(0) 금지, 누름 0.97, 키보드 동작 무애니메이션 |
| frontend-design (anthropics/skills) | 41bbe19 | "용감함은 한 곳에": 블록 높이를 서명으로 하고 나머지는 조용히, 템플릿 티 나는 처리 피하기 |
| web-design-guidelines (vercel-labs/agent-skills) | ba46938 | 지침 원본 주소만 담은 스킬. 원본 지침은 이번에 받아 점검하지 않음(REPORT 의 못 한 것) |
| react-three-fiber (freshtechbro/claudedesignskills) | 8530774 | 3D 장면 구조(Canvas·useFrame·성능) |
| design-md (google-labs-code/stitch-skills) | a697ca5 | Stitch 전용이라 직접 쓰지 않음. DESIGN.md 형식은 skill/SKILL.md 구성 참고 |
