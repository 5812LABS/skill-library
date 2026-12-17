# 상황별 패턴 × 출처 대응표

`11-situational-patterns.md`의 25개 상황마다 어느 출처가 근거를 주는지 한눈에 보는 표입니다.

## 문서 정보

- 확인 날짜: 2026-12-16 (모든 페이지를 이 날 WebFetch로 열어 확인)
- 출처 URL과 라이선스: 아래 "출처 묶음" 표에 정리했습니다. 각 페이지의 전체 URL과 저자·날짜는 `11-situational-patterns.md`의 출처 목록(S·W·A·M·N·B·X·G·P 번호)에 있습니다.

| 열 | 출처 묶음 | 기본 URL | 라이선스·이용 조건 |
|---|---|---|---|
| Apple HIG | Apple Human Interface Guidelines | https://developer.apple.com/design/human-interface-guidelines/ | Apple 저작물. 공개 재사용 라이선스 확인하지 못함. 요약·링크만 |
| Material 3 | m3.material.io 본문은 읽지 못해 Android Developers Compose Material 3 문서와 material-web 저장소 문서로 대신함 | https://developer.android.com/develop/ui/compose/components/ | 본문 CC BY 4.0, 코드 Apache 2.0 (https://developers.google.com/site-policies) |
| GOV.UK | GOV.UK Design System 패턴·컴포넌트 | https://design-system.service.gov.uk/patterns/ | Open Government Licence v3.0 |
| web.dev | web.dev, Chrome for Developers | https://web.dev/articles/ | 본문 CC BY 4.0, 코드 Apache 2.0 |
| Baymard | Baymard Institute 공개 기사 | https://baymard.com/blog/ | © Baymard Institute. 재사용 허락 없음. 요약·링크만 |
| NN/g | Nielsen Norman Group 공개 기사 | https://www.nngroup.com/articles/ | "Copyright © 1998-2026 Nielsen Norman Group, All Rights Reserved." 요약·링크만 |
| 기타 | W3C WCAG 2.2 Understanding 문서·ARIA APG, Stripe Docs, MDN, passkeys.dev, Android 플랫폼 문서(알림 권한, 인앱 업데이트) | https://www.w3.org/WAI/ 외 | W3C 문서 라이선스(허용적, 출처 표시) / Stripe·MDN은 라이선스 확인하지 못함 / passkeys.dev CC BY-NC-ND 4.0 / Android 문서 CC BY 4.0 |

## 대응표

칸에는 해당 출처의 페이지 제목을 적었습니다. "—"는 이번 조사에서 그 출처의 근거를 찾지 못했거나 열지 못했다는 뜻입니다(그 출처에 내용이 없다는 뜻은 아님).

| 상황 | Apple HIG | Material 3 | GOV.UK | web.dev | Baymard | NN/g | 기타 |
|---|---|---|---|---|---|---|---|
| 1. 결제창 | Apple Pay | — | Payment card details; Addresses; Names; Email addresses; Phone numbers; Recover from validation errors; Question pages | Payment and address form best practices; Sign-in form best practices(버튼 비활성화·입력 타입) | Checkout Optimization: Form Fields; Cart Abandonment Rate; Retain Data in Sensitive Credit Card Fields after Validation Errors; Adaptive Validation Error Messages | — | Stripe: Stripe Elements; Payment Element best practices / W3C: SC 3.3.7 Redundant Entry |
| 2. 로그인 | Managing accounts | — | Passwords; Create accounts | Sign-in form best practices; Sign in with a passkey through form autofill | Adaptive Validation Error Messages(로그인 화면 예외) | — | W3C: SC 3.3.8 Accessible Authentication / passkeys.dev: Bootstrapping |
| 3. 회원가입 | Managing accounts | — | Create accounts; Passwords; Email addresses; Confirm an email address; Names | Sign-up form best practices; Sign-in form best practices | — | — | W3C: SC 3.3.7, SC 3.3.8 |
| 4. 비밀번호 재설정 / OTP | — | — | Confirm a phone number; Passwords | SMS OTP form best practices; Sign-in form best practices(new-password) | Adaptive Validation Error Messages(재설정 화면 예외) | — | W3C: SC 3.3.8(칸 나눈 OTP 실패 사례) |
| 5. 로더 | Loading; Launching; Feedback(watchOS) | Progress indicators (Compose); material-web Progress | — | Sign-in form best practices(제출 후 버튼 비활성화) | — | Progress Indicators Make a Slow System Less Insufferable; Skeleton Screens 101 | W3C: SC 4.1.3 Status Messages |
| 6. 빈 화면 | — | — | — | — | — | Designing Empty States in Complex Applications; "No Results" SERPs | W3C: SC 4.1.3 |
| 7. 오류 화면 | Alerts; Feedback | Snackbar (Compose, 오프라인 예시) | Page not found pages; There is a problem with the service pages; Service unavailable pages; Recover from validation errors(권한) | — | — | Error-Message Guidelines | — |
| 8. 온보딩 | Onboarding; Launching; Offering help | — | — | — | — | Mobile-App Onboarding | — |
| 9. 설정 | Settings; Managing accounts; Managing notifications | Snackbar (Compose, 저장 확인 예시) | Cookies page(설정 저장 피드백) | Permissions best practices(차단 후 안내) | — | — | W3C: SC 4.1.3 |
| 10. 검색 | Searching | Search bar (Compose) | — | — | — | "No Results" SERPs; Filters vs. Facets; Data Tables(필터 상태) | MDN: inputmode, enterkeyhint / W3C: SC 4.1.3 |
| 11. 알림 | Notifications; Managing notifications; Privacy(사전 안내 화면); Alerts; Feedback | Snackbar (Compose); Badges (Compose) | — | Permissions best practices; Push notification permissions UX | — | Indicators, Validations, and Notifications; Error-Message Guidelines | Android: Notification runtime permission / W3C: SC 4.1.3, SC 2.4.11 |
| 12. 대시보드 | Charting data | — | — | — | — | Dashboards: Making Charts and Graphs Easier to Understand; Skeleton Screens 101(카드 단위 로딩); Designing Empty States | — |
| 13. 표·목록 | — | — | — | — | — | Data Tables: Four Major User Tasks; Infinite Scrolling; Progress Indicators(일괄 작업) | — |
| 14. 폼 | Entering data | — | Error summary; Recover from validation errors; Question pages; Check answers; Task list; Names | Sign-in form best practices; Payment and address form best practices | Adaptive Validation Error Messages | Error-Message Guidelines; Wizards | W3C: SC 3.3.7 / MDN: enterkeyhint |
| 15. 랜딩 구역 | — | — | Cookie banner; Cookies page(푸터 링크) | Sign-in / Sign-up form best practices(버튼 문구, 로그인 진입) | Ratings Distribution Summary(후기) | Comparison Tables(가격표) | W3C: SC 2.4.11, SC 3.2.6 Consistent Help |
| 16. 프로필/계정 | Managing accounts; Alerts(삭제 확인) | — | Check answers(변경 링크); Names(이름 변경) | Sign-up form best practices; Sign in with a passkey through form autofill(Signal API) | — | — | — |
| 17. 장바구니 | Apple Pay(장바구니 바로 결제) | Badges (Compose, 장바구니 개수); Snackbar(되돌리기) | — | Edge-to-edge(하단 고정 바) | Cart Abandonment Rate; Checkout Optimization: Form Fields(쿠폰 숨김); 결제 기사 목록(비회원 결제 47%, 요약만) | — | Stripe: Payment Element best practices(할부 안내 요소) / W3C: SC 4.1.3, SC 2.5.8 |
| 18. 주문 완료/확인 | Apple Pay(확인 화면) | — | Confirmation pages; Question pages(뒤로 가기) | — | Order Confirmation Page | — | — |
| 19. 파일 업로드 | File management | Progress indicators (Compose, 업로드 예시) | File upload | — | — | Skeleton Screens 101(업로드에 스켈레톤 금지) | W3C: SC 4.1.3 |
| 20. 채팅/메시지 | Managing notifications(communication 알림 유형) | — | — | — | — | The User Experience of Chatbots | W3C: SC 4.1.3(role=log), SC 2.4.11(채팅 창) / MDN: env()(keyboard-inset), enterkeyhint |
| 21. 상세 페이지 | Apple Pay(상품 페이지 버튼) | — | — | — | Ratings Distribution Summary | Skeleton Screens 101; Error-Message Guidelines(품절 대안); Data Tables(비모달 상세 편집) | Stripe: Payment Element best practices |
| 22. 동의·약관/쿠키 배너 | Privacy(추적 동의); Onboarding(약관을 온보딩에 넣지 않기) | — | Cookie banner; Cookies page | — | — | — | W3C: SC 2.4.11 |
| 23. 공유 | Activity views | — | — | — | — | — | W3C: SC 4.1.3(복사 완료 알림) |
| 24. 평가·리뷰 | Ratings and reviews; Onboarding | — | — | — | Ratings Distribution Summary | — | — |
| 25. 앱 업데이트 안내 | Loading(백그라운드 다운로드); Alerts | — | — | — | — | — | Android: In-app updates |

## 공통 규칙 열 (여러 상황에 걸친 근거)

| 공통 주제 | Apple HIG | Material 3 | GOV.UK | web.dev | Baymard | NN/g | 기타 |
|---|---|---|---|---|---|---|---|
| 오류 요약·검증 시점 | Entering data | — | Error summary; Recover from validation errors | Sign-in form best practices; Payment and address form best practices | Adaptive Validation Error Messages; Retain Data in Sensitive Credit Card Fields | Error-Message Guidelines | — |
| 안전 영역·키보드 | — | — | — | Edge-to-edge | — | — | MDN: env(), inputmode, enterkeyhint |
| 모달 | Modality; Alerts | — | — | — | — | — | ARIA APG: Dialog (Modal) Pattern |
| 터치 대상·포커스 가림 | — | — | Cookie banner | Sign-in form best practices(44×44) | — | — | W3C: SC 2.5.8, SC 2.4.11 |
| 상태 메시지 | Feedback | — | Cookie banner(role=alert) | — | — | Indicators, Validations, and Notifications | W3C: SC 4.1.3 |

## 확인하지 못한 것

- **Material 3 열 전체:** m3.material.io와 m2.material.io는 본문 없이 제목만 돌아와서 공식 지침을 읽지 못했습니다. Material 3 열의 칸은 모두 Android Developers의 Compose 구현 문서 또는 material-web 저장소 문서입니다. 그래서 결제, 폼, 목록, 대화, 다이얼로그 같은 Material 지침 페이지는 "—"로 두었습니다.
- **NN/g:** 토스트, FAQ, 모바일 캐러셀, 당겨서 새로고침 기사 주소는 404였습니다. 그래서 알림(토스트 단독), 랜딩(FAQ), 상세 페이지(이미지 갤러리) 칸 일부가 비어 있습니다.
- **Baymard:** 결제 거절, 선형 결제, CAPTCHA 기사는 본문을 열지 못했고 목록의 제목·요약만 봤습니다. 장바구니·상품 페이지 상세 지침은 유료라 확인하지 못했습니다.
- **GOV.UK:** "Complete multiple tasks", "Create a username", "Interruption pages", "Step by step navigation", "Exit a page quickly", "Contact a department" 패턴은 이번에 열지 않았습니다. 해당 상황 칸에 들어갈 수 있는 근거가 더 있을 수 있습니다.
- **web.dev:** 검색, 빈 화면, 표, 대시보드, 업로드, 채팅 관련 web.dev 기사는 찾아보지 않았습니다.
- **"—"의 뜻:** 근거를 찾지 못했거나 열지 못했다는 뜻이지, 그 출처에 해당 내용이 없다고 확인한 것이 아닙니다.
