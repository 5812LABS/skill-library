# 12. 통합 때 다른 안과 맞춰 본 기록

작성 2026-12-16. 통합 과제에서 다른 세 안(`proposals/antigravity`, `proposals/codex`, `proposals/opencode`)을 읽고 이 KIT 과 한 줄씩 맞춰 봤다. 다른 안의 폴더는 읽기만 했고 고치지 않았다. 코드를 옮길 때는 이 KIT 의 구조·토큰·이름 규칙으로 다시 썼고, 통째로 붙여 넣은 것은 없다.

## 1. 목록 대조

| 비교 대상 | 크기 | 이 KIT 에 없던 것 | 정한 것 |
|---|---|---|---|
| Antigravity 목록 | 80항목 | ResponsiveSheet, HoldToConfirmButton, 팀 권한(RBAC) 화면, 구독 결제 화면 | ResponsiveSheet 넣음(P1). HoldToConfirm 넣지 않음. 나머지 둘 P2 |
| Codex 대조표 `research/matrix.md` | 표제 397개, 실제 역할 행 247개 | 9개: List Input, Overflow List, Bleed, Float, Checkmark/Radiomark, 옛 시트 전환기, Dock 메뉴, Snippet 등 | List Input·Overflow List 만 P2. 나머지는 배치 유틸리티이거나 다른 부품의 일부이거나 데스크톱 앱 전용이라 넣지 않음 |
| Codex 목록 `CATALOG.md` | 101항목 | 편집기, 문의, 점검 중, 기기 권한 안내(P1) / 구독, 초대, 권한, 예약(P2) | P1 넷은 CATALOG 5장에 "설계만 됨"으로 올림. 기기 권한은 알림 화면에서 일부 구현 |

표제 397개와 역할 247행이 다른 이유: Codex 대조표는 같은 역할을 라이브러리마다 다른 이름으로 여러 번 적었다(예: Sheet/Drawer/BottomSheet). 이 KIT 의 132행 대조표([00-component-matrix.md](00-component-matrix.md))는 역할 하나에 한 행이다. 247행 중 238행은 132행 어딘가에 같은 역할로 들어 있었다.

전체 결정과 이유: [CATALOG.md 5장](../CATALOG.md#5-다른-안과-대조해-정한-것-통합-때).

## 2. 가져온 생각 (코드가 아니라 규칙)

| 안 | 가져온 것 | 들어간 곳 |
|---|---|---|
| Antigravity | 움직임 금지 10개(ease-in 금지, 팝오버 확대 기준점, 빠르게 되풀이되는 것에 keyframes 금지, hover 미디어 쿼리 등) | MOTION.md 5장(이 안의 9개와 합쳐 14개) |
| Antigravity | 3D 를 세 단계로 낮추는 생각(WebGL → CSS 3D → 정지) | `three/block-css.tsx`. 원래 안의 CSS 3D 단계는 SVG 를 담은 카드를 기울인 것이었는데, 여기서는 `preserve-3d` 로 정면·옆면·윗면을 진짜 면으로 세워 CI 블록과 같은 모양으로 다시 만들었다 |
| Antigravity | Figma 변수 JSON, Tailwind v3 프리셋을 토큰 빌드에서 함께 내기 | `tokens/build.mjs`. 원래 안의 JSON 에는 별칭·scopes·코드 이름이 없었고 v3 프리셋은 투명도 표기(`/50`)가 되지 않았다. 둘 다 고쳐서 다시 썼다 |
| Antigravity | 반응형 시트, 앱 껍데기 | `ResponsiveSheet`(원래 안은 CSS 로만 바꾸고 휴대폰 모드는 강제 속성이 있어야 했으며 초점 가둠이 없었다 → KIT 의 Dialog·Sheet 를 그대로 써서 둘 다 해결), `AppShell` |
| Codex | 실패·취소·다시 시도를 성공 경로 옆에 둔다는 원칙 | 결제 거절, 로그인 거절, 목록 불러오기 실패, 검색 결과 없음 |
| Codex | 실제 브라우저로 흐름을 눌러 보는 시험, 너비별 가로 넘침 검사, 상태 열(설계/예제) | `code/scripts/test.mjs`(이 KIT 의 화면에 맞게 새로 씀), CATALOG 상태 열 |
| OpenCode | 고대비·투명도 줄이기 설정, 화면 너비에 따른 제목 크기(clamp), 상태 우선순위, 차례 등장 간격 토큰, 성능 예산 | `kit.css`, `typography.json`, SYSTEM.md 5·8·12장, `primitive.json` |

## 3. 가져오지 않은 것

| 안 | 것 | 이유 |
|---|---|---|
| Antigravity | 미리보기 화면의 모양: "WCAG AA/AAA Verified" 같은 알약 배지, 자간을 넓힌 영문 대문자 이름표, 스스로를 설명하는 글, 12px 미만 글자, 영문·한글 섞인 제목 | 통합 지시와 디자인 작업 지침 5장("AI가 만든 티") |
| Antigravity | HoldToConfirmButton | 위 1장 |
| Codex | 장식용 번호 01·02·03, 고정 폭 이름표 | 통합 지시와 지침 5장 |
| OpenCode | Headless UI | 헤드리스 층은 Base UI 하나로 정했다(SYSTEM.md 6장). 둘을 섞으면 상태 속성 이름이 달라진다 |
| OpenCode | 누르는 영역 48px | KIT 은 44px(WCAG 2.5.5 AAA 의 값, Apple HIG 와 같음)로 정했다. 모든 누르는 요소가 44px 이상인지는 `npm test` 가 390px 에서 재서 확인한다 |
| OpenCode | npm 패키지 배포, 손으로 쓴 figma-tokens.json, RTL | 복사형(shadcn 레지스트리) 배포로 정했고, Figma 파일은 토큰 빌드에서 나오게 했다. 한국어 서비스라 RTL 은 지금 필요 없다 |
| OpenCode | 출처를 확인하지 못한 수치 | 확인하지 못한 값은 쓰지 않는다는 공통 규칙 |

OpenCode 안은 미완성이었다(SYSTEM.md 와 research/ 만 읽을 만했다). 위 2장의 다섯 가지(코드는 `tokens/css-variables.css` 의 clamp 값을 참고했고, 나머지는 SYSTEM.md 의 규칙) 외에는 가져올 것이 없었다.
