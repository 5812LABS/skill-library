# 5812 LABS 스킬 라이브러리

5812 LABS가 AI 코딩 에이전트(Claude Code, Codex 등)와 함께 쓰는 스킬의 목록입니다. 어떤 상황에 무엇을 쓰는지, 원본이 어디이고 어느 버전인지를 한곳에서 찾으려고 만들었습니다.

## 이번 판 (2차 보강판, 2026-12-07 확인)

- 스킬 189개: 원본 링크와 고정 커밋이 있는 스킬 170개, 제품 내장 스킬 19개.
- 스킬 파일은 넣지 않았습니다. 원본 저장소의 고정 커밋 링크에서 받으세요.
- 출처를 아직 확정하지 못한 스킬과 공개하지 않는 내부 스킬은 싣지 않았습니다. 출처가 확인되는 대로 다음 판에 추가합니다.

## 폴더

| 폴더 | 내용 | 스킬 수 |
|---|---|---|
| [디자인](design/README.md) | 화면 설계·시각 품질·애니메이션·디자인 시스템 | 32 |
| [보안(방어)](security/README.md) | 점검·강화·위협 모델 등 방어 목적의 스킬만 싣습니다 | 7 |
| [코드](code/README.md) | 구현·디버깅·테스트·리뷰·3D 프런트엔드 | 62 |
| [클라우드](cloud/README.md) | Cloudflare 외 클라우드·데이터베이스 서비스 | 2 |
| [Cloudflare](cloudflare/README.md) | Workers·Durable Objects·Wrangler 등 Cloudflare 전용 | 6 |
| [자동화](automation/README.md) | 에이전트 운영·작업 분배·봇 템플릿·스킬 관리 | 42 |
| [기타](other/README.md) | 기획·문서·글쓰기·교육·마케팅 | 38 |

스킬 외에 5812 LABS가 직접 쓴 문서도 있습니다. 모든 디자인 작업에서 먼저 읽는 [디자인 작업 지침](design/WORKFLOW.md)과 채점 전에 돌리는 [기계 점검 도구](design/tools/slop-check.mjs)입니다.

전체 목록은 [catalog.json](catalog.json)에, 원본 저장소와 라이선스는 [NOTICE.md](NOTICE.md)에 있습니다.

## 상황별로 고르기

| 상황 | 스킬 | 쓰지 않을 때 |
|---|---|---|
| 웹·앱 화면을 만들거나 고친다(모든 디자인 작업) | 먼저 [5812 LABS 디자인 작업 지침](design/WORKFLOW.md)을 읽고 그 순서(기획 → 구조 → 방향 → 제작 → 문구 → 채점 → 보완)를 따른다. 아래 디자인 스킬은 그 안에서 쓴다 | 화면과 문구를 건드리지 않는 작업 |
| 새 화면이나 랜딩 시안을 처음 만든다 | [`frontend-design`](design/README.md), [`hallmark`](design/README.md), [`design-taste-frontend`](design/README.md) | 기존 화면의 일부만 고칠 때 |
| 이미 있는 사이트를 개편한다 | [`redesign-existing-projects`](design/README.md), [`impeccable`](design/README.md) | 문구·숫자만 바꾸는 단순 수정 |
| UI 코드가 지침에 맞는지 본다 | [`web-design-guidelines`](design/README.md), [`prism-audit`](code/README.md) | 아직 디자인 방향이 정해지지 않았을 때 |
| 움직임과 전환을 다듬는다 | [`emil-design-eng`](design/README.md), [`review-animations`](design/README.md), [`improve-animations`](design/README.md) | 움직임이 필요 없는 정적 문서 |
| 모바일 앱 화면을 설계한다 | [`appllama-app-design-skill`](design/README.md) | 웹 페이지 작업 |
| 디자인 시스템을 문서로 정리한다 | [`design-system`](design/README.md), [`design-md`](design/README.md) | 한 화면짜리 작업 |
| 3D 장면을 만든다 | [`react-three-fiber`](code/README.md), [`r3f-fundamentals`](code/README.md) | 3D가 꼭 필요하지 않은 화면, 저사양 기기가 주 사용자일 때 |
| 에이전트가 만든 화면을 앱에서 그린다 | [`a2ui`](code/README.md) | 사람이 직접 짜는 일반 화면 |
| 배포된 앱·바이너리를 분석한다 | [`reverse-engineer-anything`](code/README.md) | 소스 저장소 전체가 있어 일반 도구로 분석할 수 있을 때 |
| 버그 원인을 모른다 | [`systematic-debugging`](code/README.md), [`diagnosing-bugs`](code/README.md) | 원인이 분명한 한 줄 수정 |
| 기능을 구현한다 | [`test-driven-development`](code/README.md), [`tdd`](code/README.md), [`executing-plans`](code/README.md) | 질문에 답하려고 만드는 버리는 시제품(prototype) |
| 완료라고 말하기 직전이다 | [`verification-before-completion`](code/README.md) | 검증할 산출물이 없는 질의응답 |
| 리뷰를 요청하거나 받는다 | [`requesting-code-review`](code/README.md), [`receiving-code-review`](code/README.md), [`code-review`](code/README.md) | 리뷰 대상 변경이 아직 없을 때 |
| 계획이 흐리다 | [`grill-me`](other/README.md), [`to-spec`](other/README.md), [`writing-plans`](other/README.md) | 이미 합의된 명세가 있을 때 |
| 일을 여러 에이전트로 나눈다 | [`orchestration`](automation/README.md), [`dispatching-parallel-agents`](automation/README.md) | 서로 의존하는 작은 작업 하나 |
| Orca 작업공간·터미널을 다룬다 | [`orca-cli`](automation/README.md) | Orca를 쓰지 않는 환경 |
| Cloudflare Workers를 만들거나 배포 설정을 본다 | [`workers-best-practices`](cloudflare/README.md), [`wrangler`](cloudflare/README.md), [`durable-objects`](cloudflare/README.md) | 다른 클라우드 작업 |
| Supabase를 쓴다 | [`supabase`](cloud/README.md), [`supabase-postgres-best-practices`](cloud/README.md) | 다른 데이터베이스 |
| 보안을 점검한다 | [`security-audit`](security/README.md), [`security-checklist`](security/README.md), [`warden-threat`](security/README.md) | 침투·우회 같은 공격 작업(이 목록의 범위 밖) |
| 문서 파일을 만들거나 고친다 | [`docx`](other/README.md), [`pdf`](other/README.md), [`xlsx`](other/README.md), [`pptx`](other/README.md), [`hwpx`](other/README.md) | 웹 페이지로 충분한 내용 |
| 마케팅 문구나 SEO를 본다 | [`copywriting`](other/README.md), [`seo-audit`](other/README.md), [`marketing-psychology`](other/README.md) | 사실 확인이 안 된 제품 주장을 쓸 때 |
| 새 스킬을 만든다 | [`skill-creator`](automation/README.md), [`writing-great-skills`](automation/README.md) | 한 번만 쓸 지시문 |

## 표 읽는 법

- **원본(고정 커밋)**: 우리가 쓰는 사본과 같은 SKILL.md가 들어 있는 원본 커밋입니다. 같은 내용을 원본 이력에서 찾지 못한 스킬은 확인 시점의 최신 커밋을 적었습니다.
- **로컬 사본**: SKILL.md를 원본 이력과 비교한 결과입니다. '공개 버전 그대로'는 원본 이력의 한 버전과 같다는 뜻입니다. '원본 이력과 다름'은 원본의 어느 버전과도 같지 않다는 뜻으로, 로컬 수정이거나 원본이 다른 형태로 배포한 사본일 수 있습니다. 사본이 여러 개이고 일부만 다르면 '사본 일부가 원본 이력과 다름'으로 적었습니다. 원본이 앱 코드 안의 템플릿이면 비교하지 않았습니다.
- **체크섬**: 로컬 스킬 폴더의 SHA-256입니다. 폴더 안 파일을 상대 경로 순으로 정렬해 '경로, NUL 문자, 파일 내용'을 차례로 이어 붙여 계산했습니다. 전체 값은 catalog.json에 있습니다.
- **라이선스**: 원본 저장소의 표기입니다. '표기 없음'이면 재배포 허락이 확인되지 않은 것으로 보고 링크만 둡니다.
- **●**: 아래 확인 기간에 한 번 이상 쓴 스킬입니다.

## 사용 기록의 범위

- 확인한 기간은 작업용 컴퓨터 한 대의 로컬 에이전트 기록입니다. Claude Code는 2026-11-24부터 12-07까지, Codex는 2026-11-26부터 12-07까지입니다. 기록에서 스킬 이름만 뽑았고, 대화 내용은 싣지 않습니다.
- 그 이전 기간, 다른 컴퓨터, 웹·모바일 앱 대화는 확인하지 못했습니다. 이 범위에서 쓴 스킬은 표시되지 않았을 수 있습니다.

## 설치하기 전에

- 원본 저장소의 라이선스와 README를 먼저 읽으세요.
- 고정 커밋으로 받고, 필요하면 위 방식으로 체크섬을 비교하세요.
- 스킬에 들어 있는 스크립트는 내용을 읽은 뒤에 실행하세요. 이 저장소는 원본 스크립트를 검증하지 않았습니다.

## 변경 기록

- 2차 보강판: 출처를 확정한 스킬 8개 추가, 스킬 폴더 라이선스 표기(9개), 이름이 바뀐 원본 저장소 3곳을 현재 이름으로 갱신.
- 1차 공개판(2026-12-07): 첫 공개.

## 고치는 방법

바꿀 내용은 Pull Request로 보내 주세요. 원본 문장을 그대로 옮기지 말고, 출처는 고정 커밋 링크로 적어 주세요.
