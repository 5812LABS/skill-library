# 보안(방어)

점검·강화·위협 모델 등 방어 목적의 스킬만 싣습니다.

이 폴더에는 스킬 파일을 넣지 않았습니다. 각 스킬은 원저작자의 공개 저장소에서 아래 고정 커밋으로 받으세요. 사용 조건은 원본 라이선스를 따릅니다. 표 읽는 법은 [처음 README](../README.md#표-읽는-법)에 있습니다.

| 스킬 | 하는 일 | 원본(고정 커밋) | 라이선스 | 로컬 사본 | 체크섬(앞 12자) |
|---|---|---|---|---|---|
| `database-sentinel` | 여러 DB 백엔드의 보안 설정 점검 | [Farenhytee/database-sentinel@3efafb9](https://github.com/Farenhytee/database-sentinel/blob/3efafb9c87a213de872bf8a92274525b1dc1a939/SKILL.md) | MIT | 사본 일부가 원본 이력과 다름 | 966cd668f82b 99d7a1d8615b cb36032772b4 |
| `git-guardrails-claude-code` | Claude Code 훅으로 위험한 git 명령 막기 | [mattpocock/skills@b81729c](https://github.com/mattpocock/skills/tree/b81729c6adec4fe7727da92020a5cb5358b2edd6/git-guardrails-claude-code) | MIT | 공개 버전 그대로 | f07ad6b70621 10b935552404 |
| `security-audit` | 코드 보안 점검과 취약점 검토 안내 | [cloudflare/security-audit-skill@c1c8a8c](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8/skills/security-audit) | MIT | 공개 버전 그대로 | 29d55d7592ca 5d76565ff767 c7be0ad99203 |
| `security-checklist` | 병합된 변경에서 비밀값 유출·위험 설정 확인 | [stablyai/orca@5e32221](https://github.com/stablyai/orca/blob/5e322219fdfa3daedfcf10c7f052fbf497588636/src/main/bots/bot-template-skills/security-checklist.ts) | MIT | 비교하지 않음(원본이 앱 코드 안 템플릿) | eff08c366e56 |
| `warden-audit` | 비밀값·의존성·권한 전반 보안 점검 | [tonone-ai/tonone@b9e718f](https://github.com/tonone-ai/tonone/tree/b9e718ff8c13fde5a0cfab4678fa3dcd46941da5/bundle/engineering-team/skills/warden-audit) | MIT | 원본 이력과 다름 | f3964ed6f0f7 fe5fef92f349 |
| `warden-harden` | 강화 명세를 쓰고 방어 조치 적용 | [tonone-ai/tonone@b9e718f](https://github.com/tonone-ai/tonone/tree/b9e718ff8c13fde5a0cfab4678fa3dcd46941da5/bundle/engineering-team/skills/warden-harden) | MIT | 원본 이력과 다름 | 2a42b4954653 5b5a6a6a6ce9 |
| `warden-threat` | 자산·위협·완화책을 정리한 위협 모델 | [tonone-ai/tonone@b9e718f](https://github.com/tonone-ai/tonone/tree/b9e718ff8c13fde5a0cfab4678fa3dcd46941da5/bundle/engineering-team/skills/warden-threat) | MIT | 원본 이력과 다름 | 10064d7ec62f a3ff48426cd0 |

●: 확인 기간에 한 번 이상 쓴 스킬입니다.
