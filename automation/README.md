# 자동화

에이전트 운영·작업 분배·봇 템플릿·스킬 관리에 관한 스킬입니다.

이 폴더에는 스킬 파일을 넣지 않았습니다. 각 스킬은 원저작자의 공개 저장소에서 아래 고정 커밋으로 받으세요. 사용 조건은 원본 라이선스를 따릅니다. 표 읽는 법은 [처음 README](../README.md#표-읽는-법)에 있습니다.

| 스킬 | 하는 일 | 원본(고정 커밋) | 라이선스 | 로컬 사본 | 체크섬(앞 12자) |
|---|---|---|---|---|---|
| `orca-cli` ● | Orca 워크트리·터미널·자동화 CLI 사용 | [stablyai/orca@44ade06](https://github.com/stablyai/orca/tree/44ade060bebd37259eedb24d7e9386ebe2c99b0b/skills/orca-cli) | MIT | 공개 버전 그대로 | 6893939bf4f8 |
| `orchestration` ● | Orca 작업자 에이전트에 일을 나누고 결과 받기 | [stablyai/orca@44ade06](https://github.com/stablyai/orca/tree/44ade060bebd37259eedb24d7e9386ebe2c99b0b/skills/orchestration) | MIT | 공개 버전 그대로 | 7fe968017e89 |
| `deploy-watch` ● | 배포마다 변경 요약·실패 알림(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/shared/bots/bot-template-catalog/releases.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | 3bd845a630f6 |
| `orca-computer-use` ● | Orca로 로컬 앱 창 조작 | [stablyai/orca@44ade06](https://github.com/stablyai/orca/tree/44ade060bebd37259eedb24d7e9386ebe2c99b0b/skills/orca-computer-use) | MIT | 공개 버전 그대로 | d1cf625806ff |
| `release-readiness` ● | 출시를 막는 항목 정리(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/release-readiness.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | 6297f0d243a4 |
| `feedback-themes` ● | 피드백을 주제별로 묶기(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/feedback-themes.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | f96b873b1d51 |
| `issue-triage` ● | 이슈 분류·중복 확인(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/issue-triage.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | 5896a9ae4815 |
| `status-brief` ● | 짧은 진행 현황 정리(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/status-brief.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | 997561fc3248 |
| `workspace-hygiene` ● | 끝난 작업공간 정리(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/workspace-hygiene.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | 41a55f9e3693 |
| `ask-matt` | 상황에 맞는 스킬·흐름 고르기 | [mattpocock/skills@7d694b7](https://github.com/mattpocock/skills/tree/7d694b7ae981ca221a8f759b15273fe7b5dc393e/skills/engineering/ask-matt) | MIT | 공개 버전 그대로 | c6840a4330cb 1540676b3ca6 |
| `claude-handoff` | 대화를 새 백그라운드 세션으로 넘기기 | [mattpocock/skills@5a7ee93](https://github.com/mattpocock/skills/tree/5a7ee93f0129794acbb2950f2e9636e49b29f71a/skills/in-progress/claude-handoff) | MIT | 공개 버전 그대로 | 55cde5d4583a 20959df66fa8 |
| `claude-md-improver` | 저장소 CLAUDE.md 점검·개선 | [anthropics/claude-plugins-official@a86e346](https://github.com/anthropics/claude-plugins-official/tree/a86e34672c44fa1fb1ae2b2c4143abcf26612ace/plugins/claude-md-management/skills/claude-md-improver) | Apache-2.0 | 공개 버전 그대로 | b72bb3019856 e2fc33da72ec |
| `dispatching-parallel-agents` | 독립 작업을 병렬 에이전트로 나누기 | [obra/superpowers@6dbbbda](https://github.com/obra/superpowers/tree/6dbbbda3baeff8407f3dddb0cc9e8a9495a273bc/skills/dispatching-parallel-agents) | MIT | 공개 버전 그대로 | 2e5f18b30479 5129e1dfb25c |
| `handoff` | 대화를 인계 문서로 압축 | [mattpocock/skills@386d4ff](https://github.com/mattpocock/skills/tree/386d4ff719a7c420ad1454232d0436b01f1b8c17/skills/productivity/handoff) | MIT | 공개 버전 그대로 | ee720139b56a 67c62cb0646b |
| `incident-timeline` | 장애 타임라인 기록·회고 초안(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/incident-timeline.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | e865b070b4a4 |
| `loop-me` | 자동화할 작업 흐름의 명세를 묻고 다듬기 | [mattpocock/skills@e95b181](https://github.com/mattpocock/skills/tree/e95b1813c5b634cbc1484ca972557adcc10614c0/skills/in-progress/loop-me) | MIT | 공개 버전 그대로 | 803198532004 5a0bff5e008d |
| `obsidian-vault` | Obsidian 보관함 노트 검색·관리 | [mattpocock/skills@d1beb4f](https://github.com/mattpocock/skills/tree/d1beb4fe61574b3325ed96cd0d9a31966d31a02a/obsidian-vault) | MIT | 공개 버전 그대로 | bf88f2a8282c e052b8de92f7 |
| `orca-per-workspace-env` | Orca 작업공간별 실행 환경 설정 | [stablyai/orca@44ade06](https://github.com/stablyai/orca/tree/44ade060bebd37259eedb24d7e9386ebe2c99b0b/skills/orca-per-workspace-env) | MIT | 공개 버전 그대로 | a62ad9b79b8b |
| `release-notes-style` | 사용자용 출시 노트 작성(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/release-notes-style.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | 31cd7c28e7b0 |
| `setup-matt-pocock-skills` | 저장소에 엔지니어링 스킬 묶음 설정 | [mattpocock/skills@44eed54](https://github.com/mattpocock/skills/tree/44eed545186ffd0263e8004867750b80cfddd215/skills/engineering/setup-matt-pocock-skills) | MIT | 사본 일부가 원본 이력과 다름 | 8db5e26da3ed d323af56557f 2251ebd3e0a0 |
| `skill-creator` | 스킬 만들기·고치기·평가 | [anthropics/skills@b0cbd3d](https://github.com/anthropics/skills/tree/b0cbd3df1533b396d281a6886d5132f623393a9c/skills/skill-creator) | 표기 없음 · 폴더 [Apache-2.0](https://github.com/anthropics/skills/blob/b0cbd3df1533b396d281a6886d5132f623393a9c/skills/skill-creator/LICENSE.txt) | 사본 일부가 원본 이력과 다름 | 63ba2dd30a1c 193dfcef8214 ef99b321e436 |
| `skill-installer` | Codex 스킬 설치(Codex 내장) | [openai/skills@49f948f](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.system/skill-installer) | 표기 없음 · 폴더 [Apache-2.0](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.system/skill-installer/LICENSE.txt) | 원본 이력과 다름 | 330175d027c2 |
| `spec-format` | 논의를 한 쪽 명세로 정리(Orca 봇 템플릿) | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/spec-format.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | 027b3be3bc43 |
| `subagent-driven-development` | 하위 에이전트로 구현 계획 실행 | [obra/superpowers@ebdd4ec](https://github.com/obra/superpowers/tree/ebdd4ec61f2f560bada4f6ded7b0806e62bf33f7/skills/subagent-driven-development) | MIT | 공개 버전 그대로 | 6ba004cef0bb b9f66be5715b |
| `to-tickets` | 계획·명세를 작업 티켓으로 쪼개기 | [mattpocock/skills@ed37663](https://github.com/mattpocock/skills/tree/ed37663cc5fbef691ddfecd080dff42f7e7e350d/skills/engineering/to-tickets) | MIT | 공개 버전 그대로 | 2f49907a13e5 f7af77fe70db |
| `triage` | 이슈·외부 PR을 상태별로 처리 | [mattpocock/skills@e00eadb](https://github.com/mattpocock/skills/tree/e00eadb4bb32c3d5a631ead1a5ed5d6a7c5f74e2/skills/engineering/triage) | MIT | 공개 버전 그대로 | 88d6b2846e25 a1463cf1a084 |
| `wayfinder` | 여러 세션에 걸친 큰 작업 계획 | [mattpocock/skills@2602257](https://github.com/mattpocock/skills/tree/260225724133c4a204489599f04642aa089259a0/skills/engineering/wayfinder) | MIT | 공개 버전 그대로 | b568cf76a429 d61b17a3e885 |
| `wizard` | 사람을 단계별로 안내하는 bash 마법사 생성 | [mattpocock/skills@850873c](https://github.com/mattpocock/skills/tree/850873cd73d5f81826ebf512ad35d2b1e113001f/skills/in-progress/wizard) | MIT | 공개 버전 그대로 | f4d6011ebc58 724105bf10dd |
| `writing-great-skills` | 좋은 스킬 문서를 쓰는 기준 | [mattpocock/skills@af6d692](https://github.com/mattpocock/skills/tree/af6d6922c3e2b5288eef155346cbe319e4ed3bd0/skills/productivity/writing-great-skills) | MIT | 공개 버전 그대로 | c66b6779e729 16fd7a233122 |

●: 확인 기간에 한 번 이상 쓴 스킬입니다.

## 제품 내장 스킬

공개 원본 저장소가 없어 이름과 설명만 적었습니다. 해당 제품 안에서 제공됩니다.

| 스킬 | 하는 일 | 제공 |
|---|---|---|
| `computer-use` ● | 데스크톱 화면 조작(Claude 내장) | Anthropic Claude |
| `plugin-management` ● | Codex 플러그인 찾기·점검(Codex 플러그인) | OpenAI Codex |
| `template-creator` ● | 재사용 Codex 템플릿 만들기(Codex 플러그인) | OpenAI Codex |
| `artifact-capabilities` ● | Claude 아티팩트 실행 기능 안내(Claude 내장) | Anthropic Claude Code |
| `openai-docs` ● | OpenAI·Codex 문서 안내(Codex 내장) | OpenAI Codex |
| `artifact-emulator` | 아티팩트를 렌더링해 확인(Claude 내장) | Anthropic Claude |
| `built-in-browser` | 내장 브라우저 사용(Claude 내장) | Anthropic Claude |
| `chrome-browser` | Chrome 브라우저 사용(Claude 내장) | Anthropic Claude |
| `create-statusline` | Codex 상태 표시줄 만들기(Codex 내장) | OpenAI Codex |
| `google-workspace` | Google Drive·문서 도구 사용(Claude 내장) | Anthropic Claude |
| `import-memory` | 다른 AI의 기억 내보내기를 가져오기(Claude 내장) | Anthropic Claude |
| `morning` | 아침 브리핑 페이지 만들기(Claude 내장) | Anthropic Claude |
| `review-agent` | 명세·변경을 읽기 전용으로 검토(Codex 내장) | OpenAI Codex |
