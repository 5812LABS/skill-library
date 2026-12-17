# tokens/ · 디자인 토큰

형식: W3C Design Tokens(DTCG) 방식의 JSON. 키는 `$value`, `$type`, `$description`을 쓰고, 참조는 `{color.indigo.800}`처럼 쓴다.

```
source/                    ← 사람이 고치는 곳
  brand.json               CI 7색 + 서체. 브랜드 교체는 이 파일 하나
  primitive.json           색 단계(indigo·gray·green·amber·red·alpha), 간격, 모서리, 블록 깊이, 시간, 곡선, 스프링, 차례 지연(stagger), 화면 너비, z 순서
  semantic.light.json      의미 토큰(밝음). 화면 코드가 쓰는 이름
  semantic.dark.json       의미 토큰(어두움). 밝음과 키가 같아야 함(빌드가 검사)
  typography.json          글자 스타일 14개. 굵기 400·600·700, 큰 제목 3개는 clamp()로 화면 폭에 맞춰 커짐
  component.json           컨트롤 높이·터치 최소·아이콘·초점·레이아웃 폭
build.mjs                  참조 풀기(없는 참조·순환 참조면 실패) → dist/ 와 code/src/kit/tokens/ 에 씀
check-contrast.mjs         의미 토큰 36쌍 × 2테마 WCAG 대비 검사 → dist/contrast-report.md (미달이면 종료 코드 1)
dist/                      ← 생성물(고치지 않음)
  tokens.css               --k-* CSS 변수. :root/[data-theme=light], [data-theme=dark], 시스템 어두움, 움직임 줄이기
  tailwind-theme.css       Tailwind v4 @theme inline. 기본 팔레트·글자·모서리·그림자는 initial로 지우고 KIT 이름만 남김
  tailwind.v3.preset.cjs   Tailwind v3 프로젝트용 preset. theme를 통째로 바꿔 기본 팔레트를 쓰지 못하게 함. 색은 var(--k-*)를 가리키므로 tokens.css를 함께 불러야 함
  figma.variables.json     Figma 변수 가져오기용. 모음 4개(5812/Brand 9 · 5812/Primitive 69 · 5812/Semantic 46(Light/Dark 모드) · 5812/Component 17), 변수 141개, 글자 스타일 14, 효과(그림자) 스타일 14. 의미 변수는 원시 변수를 별칭으로 가리킴
  tokens.ts                JS 상수(duration, durationS, easing, spring, stagger, breakpoint, zIndex, brand)
  tokens.resolved.json     모든 참조를 푼 값
  contrast-report.md       대비 검사 결과
```

실행: `node tokens/build.mjs && node tokens/check-contrast.mjs` (또는 `code/`에서 `npm run tokens`). 외부 패키지는 쓰지 않는다.

최근 결과(2026-12-16): 원시 112 · 의미 49×2 · 글자 14 · 컴포넌트 17, Figma 변수 141, 대비 72쌍 미달 0.

Figma JSON은 만들기만 했고, 실제 Figma 파일에 가져와 보지는 **않았다**. 가져오기 플러그인마다 받는 형식이 조금씩 달라서, 쓰기 전에 한 번 시험해야 한다. clamp() 글자 크기는 Figma에 넣을 수 없어 가장 큰 값으로 바꿔 넣었다.

브랜드 색 출처: 확정 CI Figma 파일(ghVKV78iajuI57KHhAn5DZ, node 18:2 'CI 마스터 보드')의 02 기본 로고. CI 7색 사이의 단계(indigo 100·400·500·600·700, gray 전체)는 7색을 기준점으로 **추정해 채운 값**이며 CI에 있는 값이 아니다. 서체는 CI에서 이름을 확인하지 못해 홈페이지와 같은 Pretendard를 넣었다.
