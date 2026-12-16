# 디자인

화면 설계·시각 품질·애니메이션·디자인 시스템에 관한 스킬입니다.

## 먼저 읽는 문서

웹·앱 화면을 만들거나 고칠 때는 스킬을 고르기 전에 **[5812 LABS 디자인 작업 지침](WORKFLOW.md)** 을 먼저 읽습니다. 기획부터 구조, UX 원칙, 문구 지침, 채점 기준표, 채점 후 보완 순서까지 한 문서에 있습니다. 채점 전에는 [기계 점검 도구](tools/slop-check.mjs)를 돌립니다(`node design/tools/slop-check.mjs <소스 폴더>`). 이 두 파일은 5812 LABS가 직접 쓴 것이고, 아래 표의 스킬은 그 지침의 각 단계에서 씁니다.

## 스킬 목록

이 폴더에는 스킬 파일을 넣지 않았습니다. 각 스킬은 원저작자의 공개 저장소에서 아래 고정 커밋으로 받으세요. 사용 조건은 원본 라이선스를 따릅니다. 표 읽는 법은 [처음 README](../README.md#표-읽는-법)에 있습니다.

| 스킬 | 하는 일 | 원본(고정 커밋) | 라이선스 | 로컬 사본 | 체크섬(앞 12자) |
|---|---|---|---|---|---|
| `emil-design-eng` ● | UI 다듬기·컴포넌트·애니메이션 판단 기준 | [emilkowalski/skills@85e8e23](https://github.com/emilkowalski/skills/tree/85e8e2363b713506e1d5b6e07a0eb2da66be1bc3/skills/emil-design-eng) | MIT | 공개 버전 그대로 | 83020082c786 b42746c75af5 e26d1a774a52 |
| `web-design-guidelines` ● | 웹 인터페이스 지침에 맞는지 UI 코드 점검 | [vercel-labs/agent-skills@ba46938](https://github.com/vercel-labs/agent-skills/tree/ba46938889d4e58635362fb8f618e1178ac3ec46/skills/web-design-guidelines) | 표기 없음 | 공개 버전 그대로 | 490791a4d0c3 d5cb29ea15d5 |
| `frontend-design` ● | 새 화면을 만들 때 미감 방향과 타이포 선택 안내 | [anthropics/skills@41bbe19](https://github.com/anthropics/skills/tree/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design) | 표기 없음 · 폴더 [Apache-2.0](https://github.com/anthropics/skills/blob/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design/LICENSE.txt) | 사본 일부가 원본 이력과 다름 | 67941ace7931 24b49f7b32e5 1d1f3237e784 |
| `redesign-existing-projects` ● | 기존 사이트를 진단하고 완성도를 끌어올리는 개편 | [Leonxlnx/taste-skill@4e2cf5a](https://github.com/Leonxlnx/taste-skill/tree/4e2cf5afda4d347946e4fc8bd1fe3bd5c316e333/redesign-skill) | MIT | 공개 버전 그대로 | d742b8209807 4753420e8209 |
| `anti-slop` ● | HTML/CSS 화면에서 생성형 티가 나는 패턴을 찾아 고침 | [Gesso-Build/skills@1c3908b](https://github.com/Gesso-Build/skills/tree/1c3908b7efb56ec24624436dea5c32a371eb487c/skills/anti-slop) | MIT | 공개 버전 그대로 | 9a9f9a069399 07b43c2e3d76 6e037b93eb83 |
| `huashu-design` ● | HTML로 고해상도 시안·슬라이드·애니메이션 제작(중국어) | [alchaincyf/huashu-design@c4b8367](https://github.com/alchaincyf/huashu-design/blob/c4b83675d1cdc1a6f43039518db9057749931758/SKILL.md) | MIT | 사본 일부가 원본 이력과 다름 | eaddfc7ff131 4eb3667b07aa 0e4181982ec3 |
| `appllama-app-design-skill` ● | 모바일 앱 화면을 플랫폼 관례에 맞게 설계·구현 | [Appllama/appllama-skills@4b54282](https://github.com/Appllama/appllama-skills/tree/4b542825ad58daae69ed27eda6c1e1c655a50d51/skills/appllama-app-design-skill) | MIT | 공개 버전 그대로 | 915519b2ac5b cda9f6721cd0 c27a17a8ae67 |
| `design-taste-frontend` ● | 랜딩·포트폴리오에서 템플릿 같은 결과를 피하는 기준 | [Leonxlnx/taste-skill@3c7017d](https://github.com/Leonxlnx/taste-skill/tree/3c7017d636c3a4aad378433ea6d0cfa6c921da4a/skills/taste-skill) | MIT | 공개 버전 그대로 | 7631e9da7a7d c81a3d136bb9 5ea7cce16a85 |
| `design-md` ● | Stitch 프로젝트에서 디자인 시스템 문서(DESIGN.md) 정리 | [google-labs-code/stitch-skills@a697ca5](https://github.com/google-labs-code/stitch-skills/tree/a697ca5b56031d2b9c289ae4aa8cd304d9ca3082/skills/design-md) | Apache-2.0 | 공개 버전 그대로 | 057b1e455621 b39bf752a31b |
| `extract-design` ● | 웹사이트에서 색·글꼴·토큰 등 디자인 언어 추출 | [Manavarya09/design-extract@f6566b1](https://github.com/Manavarya09/design-extract/tree/f6566b1a813733a273075b1a818a27f783d0727c/skills/extract-design) | MIT | 공개 버전 그대로 | 6f841c663ffe b7f84805ecd3 34fe9c6a3702 |
| `hallmark` ● | 새 페이지를 '생성된 것 같지 않게' 설계 | [Nutlope/hallmark@45af70a](https://github.com/Nutlope/hallmark/tree/45af70aabc68fbccc6eb47ad22a27d647d8126d5/skills/hallmark) | MIT | 공개 버전 그대로 | a0cc53e0c99a 3c788f703e5d 8caa8f4420f1 |
| `imagegen` ● | 래스터 이미지 생성·편집(Codex 내장) | [openai/skills@49f948f](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.system/imagegen) | 표기 없음 · 폴더 [Apache-2.0](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.system/imagegen/LICENSE.txt) | 원본 이력과 다름 | 65c8e5e2d6f1 |
| `oil-ui` ● | 화면 방향 탐색·여러 스타일 비교·스크린샷 기반 다듬기(중국어) | [oil-oil/oil-ui@de0c92a](https://github.com/oil-oil/oil-ui/blob/de0c92a57569026b0cf1be5305d923e348e663fb/SKILL.md) | MIT | 공개 버전 그대로 | ebf779373826 |
| `ui-ux-pro-max` ● | 스타일·팔레트·글꼴 조합 등 UI/UX 참고 데이터 검색 | [nextlevelbuilder/ui-ux-pro-max-skill@a38d04c](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/a38d04c3d5c298c851dbe5e6ee1965ee3de42cb5/.claude/skills/ui-ux-pro-max) | MIT | 공개 버전 그대로 | 927c808b0f4a c5af6169f539 1f239e7f227e |
| `animation-vocabulary` | 막연한 동작 묘사를 애니메이션 용어로 바꿔 줌 | [emilkowalski/skills@107aeda](https://github.com/emilkowalski/skills/tree/107aeda7d9886d25bb812097a30a05bda3e5a92f/skills/animation-vocabulary) | MIT | 공개 버전 그대로 | 16bcd4d2f120 fa06eca96314 |
| `apple-design` | 애플식 인터페이스·자연스러운 동작 원칙 | [emilkowalski/skills@56de6f5](https://github.com/emilkowalski/skills/tree/56de6f5d6642f761b5e17629fccf53e303b3da9b/skills/apple-design) | MIT | 공개 버전 그대로 | 078715226e6e f16aa4a1621e |
| `appllama-usage` | 실제 앱 화면 자료를 조사해 설계에 반영(Appllama MCP 필요) | [Appllama/appllama-skills@89082dd](https://github.com/Appllama/appllama-skills/tree/89082ddf91f7004091be2c44125654e18b747db9/skills/appllama-usage) | MIT | 공개 버전 그대로 | 3e17a5f6b717 d0d3e548d78e 9caf25bb52d8 |
| `banner-design` | 소셜·광고·히어로 배너 디자인 | [nextlevelbuilder/ui-ux-pro-max-skill@232f201](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/232f201dfa3ec3d74af5dff80ec61eb8144c7507/.claude/skills/banner-design) | MIT | 사본 일부가 원본 이력과 다름 | 03d190ceb6e3 11ec6f36a780 e0d0ed1db9a8 |
| `brand` | 브랜드 목소리·시각 정체성·메시지 틀 | [nextlevelbuilder/ui-ux-pro-max-skill@232f201](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/232f201dfa3ec3d74af5dff80ec61eb8144c7507/.claude/skills/brand) | MIT | 공개 버전 그대로 | 9e54f265270c 8033b11989bc |
| `design-an-interface` | 서로 크게 다른 인터페이스 안을 여러 개 만들어 비교 | [mattpocock/skills@74dbf0d](https://github.com/mattpocock/skills/tree/74dbf0d00c07cd0fb394cf02bd609e5bc9b42fad/design-an-interface) | MIT | 공개 버전 그대로 | c615084dff19 1baaa57e6b3b |
| `design-system` | 디자인 시스템 문서와 토큰 세트 생성 | [albertzhangz10/design-system-skill@22da585](https://github.com/albertzhangz10/design-system-skill/blob/22da585347d4b6898896dcc3f6c477ac0963cff5/SKILL.md) | MIT | 사본 일부가 원본 이력과 다름 | a4e9e09ca32c e326f3e0a017 fa2f93ad0dcd |
| `find-animation-opportunities` | 움직임이 있으면 좋아질 곳을 코드·UI에서 찾기 | [emilkowalski/skills@86cf9f7](https://github.com/emilkowalski/skills/tree/86cf9f7d91c6de0215cbb2e36fccfe6c8127a841/skills/find-animation-opportunities) | MIT | 공개 버전 그대로 | aaf24e48c536 0208248267e1 |
| `frontend-a11y` | React·Next.js 접근성 패턴 | [affaan-m/ECC@db7f2a6](https://github.com/affaan-m/ECC/tree/db7f2a6fd5b013d56ec0ba0cfc547ba77baddbce/skills/frontend-a11y) | MIT | 공개 버전 그대로 | 50aac4672114 e6374f524fd6 |
| `impeccable` | 화면 설계·검토·다듬기·애니메이션 전반 | [pbakaus/impeccable@34c698f](https://github.com/pbakaus/impeccable/tree/34c698f5e1c339c508708bfa77ccb6fde9f83e28/.claude/skills/impeccable) | Apache-2.0 | 사본 일부가 원본 이력과 다름 | d131889710c8 add7abe4d87e 5a4f7467f012 |
| `improve-animations` | 기존 애니메이션 코드를 조사해 개선안 제시 | [emilkowalski/skills@f736679](https://github.com/emilkowalski/skills/tree/f736679c420f34e5a63d2dfdc74db35520d75a7b/skills/improve-animations) | MIT | 공개 버전 그대로 | 36a7fd259442 2fcff538cc25 |
| `pick-ui-library` | 작업에 맞는 프런트엔드 라이브러리 고르기 | [emilkowalski/skills@f6f79ca](https://github.com/emilkowalski/skills/tree/f6f79ca1d8e9e2d82c8b90d7481b70ca66f4adfb/skills/pick-ui-library) | MIT | 공개 버전 그대로 | a88a228e0745 436da0da389e |
| `review-animations` | 애니메이션 코드를 기준표로 검토 | [emilkowalski/skills@86cf9f7](https://github.com/emilkowalski/skills/tree/86cf9f7d91c6de0215cbb2e36fccfe6c8127a841/skills/review-animations) | MIT | 공개 버전 그대로 | 5341bcddac1f e41018af2a8b |
| `slides` | HTML 발표 자료 만들기 | [nextlevelbuilder/ui-ux-pro-max-skill@232f201](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/232f201dfa3ec3d74af5dff80ec61eb8144c7507/.claude/skills/slides) | MIT | 공개 버전 그대로 | 6eb08e33e2bc b9665dcba2e7 |
| `taste` | 웹사이트의 디자인 취향을 분석해 재현 기준으로 정리 | [senlindesign/taste-skill@3628de3](https://github.com/senlindesign/taste-skill/blob/3628de305e1305239dfed193c057545251b42f6c/SKILL.md) | 표기 없음 | 사본 일부가 원본 이력과 다름 | 3215604f20ea 66361b1a183c e62ecc43b166 |
| `ui-styling` | 접근성을 지킨 UI 스타일링 | [nextlevelbuilder/ui-ux-pro-max-skill@232f201](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/232f201dfa3ec3d74af5dff80ec61eb8144c7507/.claude/skills/ui-styling) | MIT · 폴더 [Apache-2.0](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/232f201dfa3ec3d74af5dff80ec61eb8144c7507/.claude/skills/ui-styling/LICENSE.txt) | 공개 버전 그대로 | 2dbebb82916d 2bde66ff8a6d |

●: 확인 기간에 한 번 이상 쓴 스킬입니다.

## 제품 내장 스킬

공개 원본 저장소가 없어 이름과 설명만 적었습니다. 해당 제품 안에서 제공됩니다.

| 스킬 | 하는 일 | 제공 |
|---|---|---|
| `visualize` ● | 차트·인터랙티브 시각화 만들기(Codex 플러그인) | OpenAI Codex |
| `artifact-design` ● | Claude 아티팩트 페이지 디자인 기준(Claude 내장) | Anthropic Claude Code |
