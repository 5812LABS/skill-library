# 11. 상황별 핵심 구성 (화면 패턴) 근거 조사

5812 UI KIT(React + Tailwind, 웹 + 웹뷰 모바일 앱)에서 자주 만드는 화면 25개를 다룹니다. 화면마다 필요한 부품, 상태, 주의점, 흔한 실수를 출처와 함께 정리했습니다.

## 문서 정보

- 확인 날짜: 2026-12-16 (모든 출처를 이 날 WebFetch로 열어 확인)
- 작성 방식: 원문을 길게 옮기지 않고 한국어로 요약했습니다. 인용 부호 안 문구는 짧은 핵심 표현만 옮겼습니다.
- 표기
  - `[S3]`처럼 대괄호 번호는 아래 출처 목록의 번호입니다.
  - **KIT 제안**이라고 적은 줄은 출처에 직접 나오지 않는 우리 쪽 판단입니다. 출처가 있는 규칙과 구분해서 읽어 주세요.
  - 컴포넌트 이름(Button, TextField 등)은 KIT에서 쓸 이름 후보입니다. 출처에 나오는 이름이 아닙니다.

### 출처 목록, 라이선스, 이용 조건

| ID | 출처 (제목) | URL | 라이선스·이용 조건 |
|---|---|---|---|
| S1 | GOV.UK Design System — Error summary | https://design-system.service.gov.uk/components/error-summary/ | Open Government Licence v3.0 (OGL, 출처 표시 시 재사용 가능). 페이지 하단에 표기됨 |
| S2 | GOV.UK — Recover from validation errors | https://design-system.service.gov.uk/patterns/validation/ | OGL v3.0 |
| S3 | GOV.UK — Payment card details | https://design-system.service.gov.uk/patterns/payment-card-details/ | OGL v3.0 |
| S4 | GOV.UK — Passwords | https://design-system.service.gov.uk/patterns/passwords/ | OGL v3.0 |
| S5 | GOV.UK — Check answers | https://design-system.service.gov.uk/patterns/check-answers/ | OGL v3.0 |
| S6 | GOV.UK — Confirmation pages | https://design-system.service.gov.uk/patterns/confirmation-pages/ | OGL v3.0 |
| S7 | GOV.UK — Page not found pages | https://design-system.service.gov.uk/patterns/page-not-found-pages/ | OGL v3.0 |
| S8 | GOV.UK — There is a problem with the service pages | https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/ | OGL v3.0 |
| S9 | GOV.UK — Service unavailable pages | https://design-system.service.gov.uk/patterns/service-unavailable-pages/ | OGL v3.0 |
| S10 | GOV.UK — Cookie banner | https://design-system.service.gov.uk/components/cookie-banner/ | OGL v3.0 |
| S11 | GOV.UK — Cookies page | https://design-system.service.gov.uk/patterns/cookies-page/ | OGL v3.0 |
| S12 | GOV.UK — File upload | https://design-system.service.gov.uk/components/file-upload/ | OGL v3.0 |
| S13 | GOV.UK — Question pages | https://design-system.service.gov.uk/patterns/question-pages/ | OGL v3.0 |
| S14 | GOV.UK — Email addresses | https://design-system.service.gov.uk/patterns/email-addresses/ | OGL v3.0 |
| S15 | GOV.UK — Addresses | https://design-system.service.gov.uk/patterns/addresses/ | OGL v3.0 |
| S16 | GOV.UK — Names | https://design-system.service.gov.uk/patterns/names/ | OGL v3.0 |
| S17 | GOV.UK — Phone numbers (예전 주소 /patterns/telephone-numbers/ 로 열람) | https://design-system.service.gov.uk/patterns/phone-numbers/ | OGL v3.0 |
| S18 | GOV.UK — Task list | https://design-system.service.gov.uk/components/task-list/ | OGL v3.0 |
| S19 | GOV.UK — Confirm an email address | https://design-system.service.gov.uk/patterns/confirm-an-email-address/ | OGL v3.0 |
| S20 | GOV.UK — Confirm a phone number | https://design-system.service.gov.uk/patterns/confirm-a-phone-number/ | OGL v3.0 |
| S21 | GOV.UK — Create accounts | https://design-system.service.gov.uk/patterns/create-accounts/ | OGL v3.0 |
| W1 | web.dev — Sign-in form best practices | https://web.dev/articles/sign-in-form-best-practices | Google 개발자 사이트 정책: 본문 CC BY 4.0, 코드 Apache 2.0 (https://developers.google.com/site-policies 에서 확인. 기사 본문 추출본에는 라이선스 문구가 보이지 않았음) |
| W2 | web.dev — Sign-up form best practices | https://web.dev/articles/sign-up-form-best-practices | 위와 같음 |
| W3 | web.dev — Payment and address form best practices | https://web.dev/articles/payment-and-address-form-best-practices | 위와 같음 |
| W4 | web.dev — SMS OTP form best practices | https://web.dev/articles/sms-otp-form | 위와 같음 |
| W5 | web.dev — Sign in with a passkey through form autofill | https://web.dev/articles/passkey-form-autofill | 위와 같음 |
| W6 | web.dev — Permissions best practices for the web | https://web.dev/articles/permissions-best-practices | 위와 같음 (게시일 확인하지 못함) |
| W7 | web.dev — Push notification permissions UX | https://web.dev/articles/push-notifications-permissions-ux | 위와 같음 |
| W8 | Chrome for Developers — Edge-to-edge (Bramus, 2025-02-28) | https://developer.chrome.com/docs/css-ui/edge-to-edge | 위와 같음 |
| P1 | passkeys.dev — Bootstrapping (Use cases) | https://passkeys.dev/docs/use-cases/bootstrapping/ | CC BY-NC-ND 4.0 (페이지 하단 표기). 비영리·변경 금지 조건이 있으므로 요약·링크만 하고 문장을 옮기지 않음 |
| A1–A19 | Apple Human Interface Guidelines (각 항목) — onboarding, loading, searching, settings, entering-data, feedback, managing-accounts, managing-notifications, ratings-and-reviews, modality, privacy, launching, offering-help, activity-views, file-management, alerts, apple-pay, notifications, charting-data | https://developer.apple.com/design/human-interface-guidelines/{항목} (JSON: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/{항목}.json 으로 열람) | Apple 저작물. 공개 재사용 라이선스를 확인하지 못함. 요약·링크만 사용 |
| M1 | Android Developers — Snackbar (Compose, Material 3) | https://developer.android.com/develop/ui/compose/components/snackbar | 본문 CC BY 4.0 / 코드 Apache 2.0 (Google 사이트 정책) |
| M2 | Android Developers — Progress indicators (Compose, Material 3) | https://developer.android.com/develop/ui/compose/components/progress | 위와 같음 |
| M3 | Android Developers — Search bar (Compose, Material 3) | https://developer.android.com/develop/ui/compose/components/search-bar | 위와 같음 |
| M4 | Android Developers — Badges (Compose, Material 3) | https://developer.android.com/develop/ui/compose/components/badges | 위와 같음 |
| M5 | material-web 저장소 문서 — Progress | https://raw.githubusercontent.com/material-components/material-web/main/docs/components/progress.md | 문서 안 라이선스 표기 확인하지 못함 |
| M6 | Android Developers — Notification runtime permission | https://developer.android.com/develop/ui/views/notifications/notification-permission | 본문 CC BY 4.0 / 코드 Apache 2.0 |
| M7 | Android Developers — In-app updates | https://developer.android.com/guide/playcore/in-app-updates | 본문 CC BY 4.0. 라이브러리 사용은 Play Core SDK 약관 |
| N1 | NN/g — Progress Indicators Make a Slow System Less Insufferable (Katie Sherwin, 2014-10-26) | https://www.nngroup.com/articles/progress-indicators/ | "Copyright © 1998-2026 Nielsen Norman Group, All Rights Reserved." 요약·링크만 |
| N2 | NN/g — Skeleton Screens 101 (Samhita Tankala, 2023-06-04, 2026-09-02 재검토) | https://www.nngroup.com/articles/skeleton-screens/ | 위와 같음 |
| N3 | NN/g — Designing Empty States in Complex Applications (Kate Kaplan, 2021-09-19) | https://www.nngroup.com/articles/empty-state-interface-design/ | 위와 같음 |
| N4 | NN/g — Error-Message Guidelines (Tim Neusesser, Evan Sunwall, 2023-05-14) | https://www.nngroup.com/articles/error-message-guidelines/ | 위와 같음 |
| N5 | NN/g — Infinite Scrolling: When to Use It, When to Avoid It (Tim Neusesser, 2022-09-04) | https://www.nngroup.com/articles/infinite-scrolling-tips/ | 위와 같음 |
| N6 | NN/g — Data Tables: Four Major User Tasks (Page Laubheimer, 2022-04-03) | https://www.nngroup.com/articles/data-tables/ | 위와 같음 |
| N7 | NN/g — Indicators, Validations, and Notifications (Kim Flaherty, 2024-01-17) | https://www.nngroup.com/articles/indicators-validations-notifications/ | 위와 같음 |
| N8 | NN/g — Dashboards: Making Charts and Graphs Easier to Understand (Page Laubheimer, 2017-06-18) | https://www.nngroup.com/articles/dashboards-preattentive/ | 위와 같음 |
| N9 | NN/g — Mobile-App Onboarding (Alita Kendrick, 2020-06-21) | https://www.nngroup.com/articles/mobile-app-onboarding/ | 위와 같음 |
| N10 | NN/g — Filters vs. Facets (Kathryn Whitenton, 2014-03-16) | https://www.nngroup.com/articles/filters-vs-facets/ | 위와 같음 |
| N11 | NN/g — Wizards: Definition and Design Recommendations (Raluca Budiu, 2017-06-25) | https://www.nngroup.com/articles/wizards/ | 위와 같음 |
| N12 | NN/g — "No Results" SERPs (Kathryn Whitenton, 2014-01-05) | https://www.nngroup.com/articles/search-no-results-serp/ | 위와 같음 |
| N13 | NN/g — Comparison Tables for Products, Services, and Features (Kate Moran, Taylor Dykes, 2024-02-09) | https://www.nngroup.com/articles/comparison-tables/ | 위와 같음 |
| N14 | NN/g — The User Experience of Chatbots (Raluca Budiu, 2018-11-25) | https://www.nngroup.com/articles/chatbots/ | 위와 같음 |
| B1 | Baymard — Checkout Optimization: Form Fields (Edward Scott, 2024-06-26) | https://baymard.com/blog/checkout-flow-average-form-fields | © Baymard Institute 2026. 공개 기사지만 재사용 허락 없음. 요약·링크만 |
| B2 | Baymard — Cart Abandonment Rate Statistics (2026-10-28 갱신) | https://baymard.com/lists/cart-abandonment-rate | 위와 같음 |
| B3 | Baymard — Order Confirmation Page (Jamie Holst, 2023-11-08) | https://baymard.com/blog/order-confirmation-page | 위와 같음 |
| B4 | Baymard — Ratings Distribution Summary (Edward Scott, 2017-08-08, 2025 갱신) | https://baymard.com/blog/user-ratings-distribution-summary | 위와 같음 |
| B5 | Baymard — Retain Data in Sensitive Credit Card Fields after Validation Errors (Sonia Sousa, 2024-02-06) | https://baymard.com/research-articles/preserve-card-details-on-error | 위와 같음 |
| B6 | Baymard — Adaptive Validation Error Messages (Edward Scott, 2023-12-14) | https://baymard.com/blog/adaptive-validation-error-messages | 위와 같음 |
| B7 | Baymard — 결제 관련 기사 목록 페이지 (linear checkout 기사 주소로 열었으나 본문 대신 목록이 보임) | https://baymard.com/blog/checkout-process-should-be-linear | 위와 같음. 제목·요약 문장만 확인 |
| X1 | Stripe Docs — Stripe Elements | https://docs.stripe.com/payments/elements | Stripe 문서. 재사용 라이선스 확인하지 못함 |
| X2 | Stripe Docs — Payment Element integration best practices | https://docs.stripe.com/payments/payment-element/best-practices | 위와 같음 |
| X3 | MDN — env() | https://developer.mozilla.org/en-US/docs/Web/CSS/env | MDN 본문 라이선스는 추출본에서 확인하지 못함 |
| X4 | MDN — enterkeyhint | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/enterkeyhint | 위와 같음 |
| X5 | MDN — inputmode | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode | 위와 같음 |
| G1 | W3C — Understanding SC 3.3.8 Accessible Authentication (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html | W3C 문서 라이선스(허용적, 출처 표시). 페이지가 W3C Software License와 "Permission to Use WAI Material" 링크를 둠 |
| G2 | W3C — Understanding SC 3.3.7 Redundant Entry | https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html | 위와 같음 |
| G3 | W3C — Understanding SC 2.5.8 Target Size (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | 위와 같음 |
| G4 | W3C — Understanding SC 4.1.3 Status Messages | https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html | 위와 같음 |
| G5 | W3C — Understanding SC 2.4.11 Focus Not Obscured (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html | 위와 같음 |
| G6 | W3C — Understanding SC 3.2.6 Consistent Help | https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html | 위와 같음 |
| G7 | W3C WAI-ARIA APG — Dialog (Modal) Pattern | https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ | 위와 같음 |

Material 3 공식 사이트(m3.material.io)는 자바스크립트로만 내용을 그려서 본문을 읽지 못했습니다. 그래서 Material 3 근거는 Android Developers의 Compose Material 3 문서(M1–M4)와 material-web 저장소 문서(M5)로 대신했습니다.

---

## 공통 규칙 (여러 화면에 함께 적용)

화면별 절에서 반복하지 않도록 여러 곳에 걸치는 규칙을 먼저 모았습니다.

1. **오류 요약 + 필드 옆 오류, 둘 다.** 검증 오류가 하나라도 있으면 페이지 맨 위(브레드크럼·뒤로 링크 아래, h1 위)에 오류 요약을 두고 키보드 포커스를 그리로 옮깁니다. 요약의 각 항목은 해당 입력으로 가는 링크이고, 문구는 필드 옆 오류와 똑같아야 합니다. 문서 `<title>` 앞에 "Error:"(한국어라면 "오류:")를 붙입니다. [S1][S2]
2. **검증 시점.** GOV.UK는 계속/제출을 누를 때 검증하고, 입력 중 검증은 피하라고 합니다(글자 수 세기처럼 연구로 이득이 확인된 경우만 예외). 서버 검증은 항상 합니다. [S2] 반대로 web.dev와 Apple HIG는 입력 직후 바로 알려 주라고 합니다. [W1][W3][A5] NN/g는 둘을 절충합니다. 빈 필드를 지나쳤다는 이유만으로 오류를 띄우지 말고, 처음에 자주 틀리는 필드에만 실시간 검사를 고려하라고 합니다. [N4] → **KIT 제안:** 기본은 "필드를 벗어날 때(blur) 형식 검사 + 제출 시 전체 검사"로 두고, 빈 값 오류는 제출 때만 띄웁니다.
3. **입력 보존.** 오류가 나도 입력한 값을 지우지 않습니다. [S2][N4] 카드 번호도 지우지 않아야 합니다. Baymard 벤치마크에서 34%의 사이트가 오류 뒤 카드 번호를 지웠습니다. PCI 문제는 클라이언트 단 사전 검증이나 결제사 토큰으로 피할 수 있습니다. [B5] 단, 로그인 실패 뒤의 비밀번호는 다시 채우지 않습니다. [S4]
4. **오류 문구.** 무엇이 잘못됐고 어떻게 고치는지 구체적으로 씁니다. "잘못된", "유효하지 않은" 같은 탓하는 말, 유머, 오류 코드를 피합니다. [N4][A16] 오류 원인에 따라 바뀌는 적응형 문구를 씁니다(복잡한 필드는 4–7가지). 98%의 사이트가 일반 문구 하나만 쓰고 있었습니다. [B6]
5. **색만으로 알리지 않기.** 색과 함께 아이콘·글자를 씁니다. [N4][A6]
6. **상태 메시지는 스크린 리더에 들리게.** 포커스를 옮기지 않는 알림(검색 결과 수, 장바구니 담김, 저장됨 토스트)은 `role="status"`, 오류성 경고는 `role="alert"`, 순차 기록은 `role="log"`로 둡니다. [G4]
7. **터치 대상 크기.** WCAG 최소 24×24 CSS px(간격 예외 있음). 44×44는 AAA 기준입니다. [G3] web.dev는 로그인 폼에서 44×44 이상을 권합니다. [W1]
8. **포커스가 가려지지 않게.** 고정 헤더·하단 바·쿠키 배너가 포커스된 요소를 완전히 덮으면 WCAG 2.4.11 위반입니다. `scroll-padding`으로 피합니다. [G5]
9. **안전 영역.** `viewport-fit=cover`를 쓰면 하단 고정 요소에 `env(safe-area-inset-bottom)`을 반영합니다. Chrome은 `padding-bottom`에 동적 inset을 넣는 방식이 레이아웃을 반복 계산하게 만든다고 경고하고, `bottom: calc(env(safe-area-inset-bottom, 0px) - env(safe-area-max-inset-bottom))` + max-inset 패딩 조합을 권합니다(Chrome 135+). [W8][X3]
10. **모바일 키보드.** `type`으로 키보드 종류와 기본 검증을, `inputmode`로 키보드만 바꾸고(검증 없음), `enterkeyhint`(enter/done/go/next/previous/search/send)로 엔터 키 이름을 바꿉니다. [X4][X5] 카드 번호, 계좌 번호, 인증 코드처럼 숫자로 된 식별자에 `type="number"`를 쓰지 않습니다(증감 화살표가 생기고 앞자리 0이 사라질 수 있음). [W1][W3][W4]
11. **도움말 위치를 일정하게.** 고객센터, 채팅, FAQ 링크가 여러 화면에 나오면 다른 콘텐츠에 대한 상대적 순서를 같게 유지합니다. [G6]
12. **모달.** 열리면 포커스를 안으로 옮기고, Tab이 안에서만 돌고, Esc로 닫히고, 닫히면 연 요소로 포커스를 돌려 줍니다. 보이는 닫기 버튼과 `aria-labelledby` 제목이 있어야 합니다. [G7] 모달 위에 모달을 띄우지 않고, 알림창은 한 번에 하나만 띄웁니다. [A10]

---

## 1. 결제창 (checkout / payment)

**목적:** 주문 내용과 총액을 확인하고, 배송·결제 정보를 최소한으로 입력해 실수 없이 결제를 끝내게 합니다.

**필수 구성 요소**
- 결제 단계 표시: Stepper(단계 이름이 보이는 형태). 각 버튼에는 다음 단계 이름을 적습니다("결제로 진행"이지 "계속"이 아님). [W3]
- 주문 요약: Card + SummaryList(상품, 수량, 소계, 배송비, 세금, 할인, 총액). 결제 단계에서도 수량을 바꿀 수 있게 합니다. [W3]
- 연락처: TextField(email). Stripe는 이메일 칸 하나로 연락처 수집과 Link 인증을 함께 하는 Contact Details Element를 권합니다. [X2]
- 배송지: TextField 묶음 또는 TextArea(주소), Checkbox("청구지 = 배송지", 기본 선택). [W3][G2][B1]
- 결제 수단: RadioGroup 또는 Accordion. 결제 수단이 4개를 넘으면 Stripe는 아코디언 레이아웃을 권합니다. [X2]
- 간편결제 버튼(Apple Pay 등): 다른 결제 버튼보다 작지 않게, 스크롤 없이 보이게 둡니다. [A17]
- 카드 입력: TextField(카드 번호 한 칸), TextField(유효기간), TextField(보안 코드), TextField(카드 명의). 실물 카드에 적힌 순서대로 한 페이지에 둡니다. [S3]
- 쿠폰: 링크를 눌러야 열리는 Disclosure. 쿠폰 칸을 처음부터 펼쳐 두지 않습니다. [B1]
- 최종 버튼: Button(primary, 넓게). 누른 뒤에는 비활성화하고 버튼 안 Spinner를 보여 줍니다. [W1][W3]
- ErrorSummary, InlineError, Alert(결제 거절)

**autocomplete 값 (출처가 있는 것만)**

| 필드 | autocomplete | 기타 | 근거 |
|---|---|---|---|
| 이름(한 칸) | `name` | `spellcheck="false"` | [W3][S16] |
| 이름(나눔) | `given-name`, `family-name` | | [S16][W3] |
| 이메일 | `email` | `type="email"`, `spellcheck="false"`, 254자까지 허용 | [S14] |
| 전화 | `tel` | `type="tel"`, 공백·하이픈·괄호 허용, 입력 마스크 금지 | [S17] |
| 주소(한 칸) | `street-address` | TextArea | [S15][W3] |
| 주소(나눔) | `address-line1`, `address-line2`, `address-level2`(시·군·구), `postal-code` | 배송/청구가 같은 페이지에 있으면 `shipping address-line1`, `billing address-line1`처럼 앞에 붙임 | [S15][W3] |
| 카드 번호 | `cc-number` | `type="text"` + `inputmode="numeric"`, 공백 허용, 14~20자리 이상 허용 | [W3][S3] |
| 카드 명의 | `cc-name` | 다른 곳에 입력한 이름과 같다고 가정하지 않음 | [W3][S3] |
| 유효기간 | `cc-exp` 또는 `cc-exp-month` + `cc-exp-year` | 자동완성을 깨뜨리는 커스텀 날짜 위젯 금지 | [W3] |
| 보안 코드 | `cc-csc` | 라벨에 "CVV" 같은 약어를 쓰지 않음. 카드 종류에 맞게 힌트·아이콘을 바꿈(아멕스는 앞면) | [W3][S3] |

**상태**
- 기본: 비회원 결제가 기본. 계정 만들기는 결제 뒤(주문 완료 화면)에 제안합니다. [W3][W2][B1][A17]
- 입력 중: 카드 번호 앞자리로 카드사를 알아내 해당 로고를 강조하고 나머지는 흐리게 합니다. JS가 없으면 로고를 모두 보여 줍니다. [S3]
- 검증 오류: ErrorSummary + 필드 옆 오류. 카드 번호를 지우지 않습니다. [S1][B5]
- 결제 진행 중: 버튼 비활성화 + 버튼 안 Spinner. Apple Pay는 결제 시트가 진행 표시를 하므로 우리 쪽 스피너를 따로 띄우지 않습니다. [W1][A17]
- 결제 거절: Alert(오류)로 이유와 다른 결제 수단을 안내합니다. Apple Pay 시트 안 오류는 필드 단위로, 128자 이내로 씁니다. [A17]
- 성공: 주문 완료 화면(→ 18절)으로 이동합니다. 뒤로 가기로 결제가 다시 실행되면 안 됩니다. [S13]
- 오프라인: **KIT 제안:** 결제 버튼을 누를 때 연결이 없으면 Banner로 알리고 입력값은 유지합니다. 출처는 확인하지 못했습니다.

**모바일·웹뷰 주의점**
- 결제 단계에서는 내비게이션, 검색, 프로모션을 없애 이탈 지점을 줄입니다. [W3]
- 하단 고정 결제 버튼은 안전 영역을 반영합니다(공통 9). [W8]
- Stripe Payment Element는 내부에 iframe이 있으므로 그 위에 다시 iframe을 씌우지 않습니다. 일부 결제 수단은 다른 페이지로 이동해 확인하기 때문입니다. [X2] **KIT 제안:** 웹뷰 앱에서 외부 결제 페이지로 갔다가 돌아오는 경로(딥링크 복귀)를 반드시 시험합니다.

**접근성 주의점**
- 같은 정보를 다시 입력하게 하면 안 됩니다. 청구지 = 배송지 체크박스가 WCAG 3.3.7 예시입니다. [G2]
- 각 단계 버튼 이름에 다음 단계를 넣습니다. [W3]

**흔한 실수**
- 회원가입 강제. 장바구니 이탈 이유 4위(18%)입니다. 1위는 예상 밖 추가 비용(40%)이고, 그다음은 느린 배송(20%), 카드 정보 불신(19%), 너무 길고 복잡함(17%) 순입니다. 평균 이탈률은 70.22%입니다. [B2]
- 입력 칸이 너무 많음. 평균 11.3개지만 대부분 8개면 충분합니다. 이름은 한 칸, 주소 2줄째·쿠폰은 링크 뒤에 숨기고, 청구지는 기본으로 배송지와 같게 합니다. [B1]
- 카드사 선택 드롭다운. 번호로 감지하면 됩니다. [S3][W3]
- 이름에 라틴 문자만 허용. `\p{L}`로 유니코드 글자를 허용합니다. [W3]
- 숫자 식별자에 `type="number"`. [W3]

**근거 출처:** S1, S3, S13–S17, W1–W3, A17, B1, B2, B5, B7, X1, X2, G2

---

## 2. 로그인

**목적:** 이미 가입한 사람이 기억하거나 옮겨 적는 부담 없이 빠르게 들어오게 합니다.

**필수 구성 요소**
- `<form>` 하나에 로그인만 둡니다. [W1]
- TextField(아이디/이메일): `autocomplete="username"` + `type="email"`(이메일일 때). 패스키를 지원하면 `autocomplete="username webauthn"`. [W1][W5][P1]
- PasswordField: `type="password"`, `autocomplete="current-password"`, `id="current-password"`. [W1]
- 비밀번호 보기 토글: IconButton(`type="button"`), 비밀번호가 화면에 보인다는 뜻을 담은 `aria-label`. [W1]
- Button(primary): "로그인"처럼 동작을 적습니다("제출" 금지). [W1]
- Link("비밀번호를 잊으셨나요?"): 눈에 잘 띄게. [W1]
- Link("계정 만들기"): 페이지 위쪽에. [W1]
- 소셜/패스키 로그인 Button: 지금 기기에서 쓸 수 있는 방법만 보여 주고, 방법 이름을 버튼에 씁니다("Face ID로 로그인"). [A7]
- ErrorSummary, InlineError

**상태**
- 기본: 모바일 첫 화면에는 아이디, 비밀번호, 로그인 버튼만 둡니다. 두 단계(아이디 → 비밀번호)로 나눠도 됩니다. [W1]
- 패스키 자동완성: 페이지가 열리면 조건부 WebAuthn 요청(`mediation: 'conditional'`)을 걸어 둡니다. 사용자가 아이디 칸의 자동완성에서 패스키를 고르면 끝나고, 비밀번호를 고르면 기존 흐름대로 갑니다. [W5][P1]
- 제출 중: 버튼 비활성화 + 버튼 안 Spinner. 단, 입력이 비어 있다는 이유로 미리 비활성화하지 않습니다. [W1]
- 실패: 아이디와 비밀번호 중 무엇이 틀렸는지 밝히지 않고, 비밀번호 칸은 비웁니다. 5~10회 시도를 허용한 뒤 잠금이나 추가 확인을 합니다. [S4] Baymard도 계정 존재 여부가 드러날 수 있으니 시도 횟수 제한이 어렵다면 로그인·재설정 화면에서는 적응형 오류 문구를 피하라고 합니다. [B6]
- 성공: 페이지 이동이나 History API로 성공을 감지할 수 있게 해야 비밀번호 관리자가 저장을 제안합니다. fetch를 쓰면 폼을 DOM에서 없앱니다. [W1]
- 성공 후: 비밀번호로 들어왔다면 패스키 만들기를 거절할 수 있는 화면으로 제안합니다. 다른 기기의 패스키로 들어왔다면(`authenticatorAttachment`가 `cross-platform`) 이 기기에도 만들기를 제안합니다. [W5][P1]

**모바일·웹뷰 주의점**
- 실제 기기에서 키보드가 로그인 버튼을 가리지 않는지 확인합니다. [W1]
- 모바일 글자는 데스크톱보다 크게(기사는 모바일 약 20px, 데스크톱 16px 예시), 입력 칸 테두리는 #ccc 이상으로 진하게 합니다. [W1]
- `autofocus`를 아이디 칸에 주면 패스키·저장된 비밀번호 목록이 바로 뜹니다. [W5] **KIT 제안:** 웹뷰에서는 키보드가 바로 올라오므로 화면 구성을 함께 확인합니다.
- **KIT 제안:** 웹뷰가 시스템 비밀번호 자동완성과 패스키를 지원하는지는 플랫폼마다 다르므로 앱 래퍼 단계에서 시험합니다(출처 확인하지 못함).

**접근성 주의점**
- 비밀번호 기억, 문자 옮겨 적기, 퍼즐을 강요하면 WCAG 3.3.8 위반입니다. 붙여넣기와 비밀번호 관리자 자동완성을 막으면 안 됩니다. 패스키(WebAuthn), OAuth, 이메일 링크는 허용되는 대안입니다. [G1]
- 글자 인식 CAPTCHA는 비인지적 대안이 있어야 합니다. 사물 인식형은 AA에서 허용됩니다. [G1] GOV.UK는 CAPTCHA를 아예 쓰지 말라고 합니다. [S21]
- 라벨은 입력 칸 위에, `for`로 연결합니다. placeholder를 라벨 대신 쓰지 않습니다. [W1]

**흔한 실수**
- 붙여넣기 차단. [S4][G1]
- 로그인과 회원가입 폼에 같은 `name`/`id`를 씀. 서로 달라야 합니다. [W1][W2]
- 기기 비밀번호와 헷갈리게 "passcode"라고 부름. [A7]
- 생체 인증 사용 여부를 앱 안 설정으로 따로 둠. 시스템이 관리합니다. [A7]

**근거 출처:** S4, S21, W1, W5, P1, A7, B6, G1

---

## 3. 회원가입

**목적:** 꼭 필요할 때만, 최소 정보로 계정을 만들게 합니다.

**필수 구성 요소**
- 계정이 왜 필요한지 짧게 설명하는 문구. [A7]
- TextField(이메일): `autocomplete="email"` 또는 `username`, `type="email"`. [W2][S14]
- PasswordField: `autocomplete="new-password"`, `id="new-password"`. [W1][W2]
- 비밀번호 규칙 안내: HelperText를 `aria-describedby`로 연결합니다. [W1]
- 비밀번호 보기 토글(로그인과 같음). [W1]
- 소셜 로그인 Button(Google, Apple 등). [W2][A7]
- 약관·개인정보처리방침 Link. [W1]
- Button("계정 만들기"). GOV.UK는 "Register", "Sign up" 대신 "Create an account"를 쓰고, 라벨도 "Create a password"처럼 새로 만든다는 것을 드러내라고 합니다. [S21]

**상태**
- 기본: 화면을 가입에만 집중시키고, 다른 링크나 내용을 두지 않습니다. 가입과 로그인을 확실히 구분합니다(나란히 두는 것만으로는 부족). [S21]
- 입력 중: 비밀번호가 유출 목록에 있으면 구체적인 이유와 함께 거절합니다. 입력 직후 검증합니다. [W2]
- 오류: ErrorSummary + InlineError(공통 1).
- 이메일 확인 대기: 보낸 주소를 보여 주고, 다시 보내기와 주소 바꾸기를 제공합니다. 링크는 유효기간이 있고, 한 번 쓰거나 새 링크가 나가거나 주소가 바뀌면 만료됩니다. 만료된 링크를 열면 이유를 설명합니다. [S19]
- 성공: 활성화 완료 화면. [S19]

**비밀번호 규칙 (출처가 있는 것)**
- 최소 8자 이상, 최대 길이 제한 없음, 흔한 비밀번호 차단, 규칙은 모든 곳에서 같게. [S4]
- 비밀번호 관리자가 만든 강한 비밀번호를 막는 규칙 금지, 주기적 변경 강요 금지, `/.well-known/change-password` 지원. [W2]
- 비밀번호 확인 칸(두 번 입력): web.dev 로그인 기사는 이메일이나 비밀번호를 두 번 입력하게 하지 말라고 합니다. [W1] WCAG 3.3.7은 숨겨진 새 비밀번호를 다시 입력하게 하는 것을 보안상 예외로 허용합니다. [G2] → **KIT 제안:** 보기 토글을 주고 확인 칸은 두지 않습니다.

**모바일·웹뷰 주의점**
- 맞는 `type`을 써야 맞는 키보드가 뜹니다. [W2]
- 아이디(username)는 꼭 필요할 때만 받고, 받는다면 유니코드 글자를 허용하고 나중에 바꿀 수 있게 합니다. [W2]

**접근성 주의점**
- WCAG 3.3.8은 기존 계정 로그인만 다루고 계정 생성은 범위 밖입니다. 그래도 붙여넣기는 허용합니다. [G1][W2]
- CAPTCHA를 쓰지 않습니다. [S21]

**흔한 실수**
- 필요 없는데 계정을 요구함. 계정은 이탈을 늘립니다. 한 번 쓰고 마는 거래라면 참조 번호 + 이름/이메일로 대신합니다. [S21][W2]
- 가입 때 필요 없는 정보(주소 등)까지 받음. [W2]
- 연락처를 두 번 입력시킴. 확인 코드를 보냅니다. [W2]

**근거 출처:** S4, S14, S19, S21, W1, W2, A7, G1, G2

---

## 4. 비밀번호 재설정 / OTP(인증 코드) 확인

**목적:** 계정 접근을 안전하게 되찾게 하고, 코드 입력을 쉽게 만듭니다.

**필수 구성 요소**
- 재설정 요청: TextField(이메일, `autocomplete="email"` 또는 `username`), Button.
- 코드 입력: **칸 하나**의 TextField. `type="text"`, `inputmode="numeric"`, `autocomplete="one-time-code"`, 필요하면 `pattern="\d{6}"`. [W4][S20]
- 라벨: GOV.UK는 "OTP" 대신 "Security code(보안 코드)"라고 부릅니다. [S20]
- Link("문자를 받지 못하셨나요?") → 새 코드 요청 화면. [S20]
- 새 비밀번호: PasswordField(`autocomplete="new-password"`). 설정이 끝나면 폼을 지우거나 숨겨 브라우저가 변경을 기록하게 합니다. [W1]

**상태**
- 코드 발송 완료: 보낸 곳(마스킹)과 재발송 방법을 보여 줍니다. GOV.UK는 로그인 중에는 전화번호를 보여 주지 말라고 합니다. [S20]
- 입력 중: 공백, 하이픈을 허용합니다. [S20]
- 오류(GOV.UK 예): 틀린 코드, 만료("새 코드를 보냈습니다"), 자릿수 부족·초과, 숫자 아님을 서로 다른 문구로 알립니다. 10번 틀리면 시간 지연을 둡니다. [S20]
- 만료: GOV.UK 예시는 5자리 코드, 15분 유효입니다. 새 코드를 보내도 이전 코드는 원래 유효시간까지 쓸 수 있습니다. [S20]
- 기기 접근 불가: "휴대폰을 쓸 수 없어요" 같은 지원 경로. [S20]

**모바일·웹뷰 주의점**
- iOS/macOS Safari는 `one-time-code`가 있으면 받은 문자의 코드를 제안합니다. [W4]
- 문자 마지막 줄을 `@도메인 #코드` 형식으로 보내면 코드가 그 도메인에만 묶여 피싱에 강해지고, WebOTP API로 자동 입력할 수 있습니다(HTTPS 필요, `'OTPCredential' in window`로 지원 확인). [W4]
- **KIT 제안:** 웹뷰가 WebOTP를 지원하지 않을 수 있으므로 `one-time-code`와 수동 입력을 기본으로 둡니다.

**접근성 주의점**
- 숫자 한 자리씩 칸을 나누고, 붙여넣으면 첫 칸에만 들어가는 방식은 WCAG 3.3.8 실패 사례입니다. 코드는 한 칸에 붙여넣거나 자동완성할 수 있어야 합니다. [G1]
- 오류 문구는 `role="alert"`이 아니라 ErrorSummary + 필드 연결로 처리합니다(공통 1). 다만 포커스를 옮기지 않는 즉시 검증 메시지라면 `role="alert"`을 씁니다. [G4]

**흔한 실수**
- 자릿수만큼 칸을 나눈 OTP 입력. [G1]
- 코드에 `type="number"`. 앞자리 0이 사라질 수 있습니다. [W4]
- 계정 존재 여부를 드러내는 재설정 문구(로그인과 같은 이유). [S4][B6]

**근거 출처:** S4, S20, W1, W4, G1, G4, B6

---

## 5. 로더 (전체 · 부분 · 버튼 안)

**목적:** 시스템이 일하고 있다는 것과 얼마나 걸릴지를 알려 줍니다.

**시간 기준 (NN/g)**

| 대기 시간 | 표시 | 근거 |
|---|---|---|
| 약 1초 미만 | 표시하지 않음. 잠깐 번쩍이는 자리표시는 오히려 거슬림 | [N1][N2] |
| 약 2~10초 | 반복 애니메이션(Spinner) + 무엇을 하는지 글자("댓글 불러오는 중…") | [N1] |
| 10초 미만, 페이지 전체 | Skeleton(콘텐츠 모양) | [N2] |
| 10초 초과 | 진행률(ProgressBar, %) + 남은 시간 추정, 길면 중단 방법 | [N1][N2] |
| 업로드·다운로드·변환 | ProgressBar. Skeleton 금지 | [N2] |

1~2초 구간은 NN/g 기사에서 따로 정하지 않았습니다. Apple은 "한두 순간 이상" 걸리면 진행 표시를 보여 주라고 합니다. [A2]

**필수 구성 요소**
- Skeleton: 최종 화면과 같은 모양의 회색 도형(글자 자리는 막대, 이미지 자리는 상자). 헤더·푸터만 그리는 frame 방식은 쓰지 않습니다. 반짝이는 애니메이션은 선택 사항이며 주의를 흩뜨리거나 접근성 문제가 될 수 있습니다. [N2]
- Spinner(원형, 무한): 모듈 하나(카드, 동영상)용. [N2] Material 3에서 원형 표시는 로딩 중인 컨테이너(버튼, 카드)의 가운데에 둡니다. [M2]
- ProgressBar(선형, 확정형/무한형): 끝을 알면 확정형, 모르면 무한형. [A2][M2][M5]
- 버튼 안 Spinner: 클릭하자마자 시각 반응을 주고, 첫 클릭을 받았다는 걸 보여 줍니다("두 번 누르지 마세요" 문구 대신). [N1] 제출 뒤 버튼 비활성화. [W1]

**상태**
- 로딩 / 부분 로딩(나머지는 계속 쓸 수 있게) / 완료 / 실패(→ 7절) / 시간 초과.
- 빈 화면과 구분: 로딩 중에 "데이터 없음"을 보여 주면 안 됩니다. [N3]

**모바일·웹뷰 주의점**
- 앱 실행 화면(launch screen)은 첫 화면과 거의 같게, 글자·로고·광고 없이 둡니다. 스플래시는 꼭 필요할 때만 짧게. [A12]
- 실행 직후 이전 상태(스크롤 위치 등)를 복원합니다. [A12]
- 큰 데이터는 백그라운드에서 받고, 기다리는 동안 다른 것을 할 수 있게 합니다. [A2]

**접근성 주의점**
- ProgressBar에 무엇의 진행인지 `aria-label`("다운로드 진행률")을 줍니다. [M5]
- 진행·대기 상태는 상태 메시지로 전달합니다(공통 6). [G4]
- 반짝임 애니메이션은 `prefers-reduced-motion`을 존중합니다(**KIT 제안**, NN/g의 접근성 우려를 반영).

**흔한 실수**
- 정적인 "로딩 중…" 글자만 표시. [N1]
- Skeleton을 성능 개선 대신 씀. [N2]
- 빠른 응답에도 Skeleton을 번쩍임. [N2]
- 비어 있는 화면. 앱이 고장났다고 생각하게 만듭니다. [A2][N3]

**근거 출처:** N1, N2, N3, A2, A12, M2, M5, W1, G4

---

## 6. 빈 화면 (Empty state)

**목적:** 비어 있는 이유를 알리고, 다음에 할 일로 바로 이어 줍니다.

**필수 구성 요소**
- EmptyState: 제목(상태 설명) + 설명(무엇이 여기 나오는지, 어떻게 채우는지) + 주요 Button(만들기/추가) + 보조 Link(문서, 예시 데이터). [N3]
- 선택: 일러스트. **KIT 제안:** 장식 이미지는 `alt=""`.

**종류별 상태**
- 처음 사용(아직 아무것도 없음): 기능 설명 + 만들기 버튼. 예: "즐겨찾기에 별표를 하면 여기에 보입니다." [N3]
- 검색 결과 없음: 결과가 없다는 것을 분명히, 검색어를 다시 보여 주고, 고칠 수 있는 검색창, 철자 교정, 비슷한 검색어 제안. 사용자를 놀리는 유머 금지. [N12]
- 필터 결과 없음: **KIT 제안:** 적용된 필터를 보여 주고 "필터 지우기"를 둡니다(NN/g 데이터 표 기사의 "필터 적용 상태를 보이게" 원칙에서 끌어옴 [N6]).
- 모두 처리함(알림 0건 등): **KIT 제안:** 긍정적 완료 문구. 출처 확인하지 못함.
- 오류로 비어 있음: 빈 화면이 아니라 오류 화면(→ 7절). [N3]

**모바일·웹뷰 주의점**
- **KIT 제안:** 버튼이 하단 탭바나 안전 영역에 가리지 않게 화면 가운데 위쪽에 둡니다.

**접근성 주의점**
- 상태 문구를 상태 메시지로 알립니다("결과 0건"). [G4]

**흔한 실수**
- 완전히 빈 패널. 고장인지 로딩 중인지 모릅니다. [N3]
- 로딩 중에 "기록 없음"을 먼저 띄움. [N3]
- "요청을 보내세요"처럼 어디서 하는지 빠진 안내. [N3]

**근거 출처:** N3, N6, N12, G4

---

## 7. 오류 화면 (404 · 500 · 서비스 중단 · 오프라인 · 권한 없음)

**목적:** 무엇이 잘못됐는지, 입력한 내용이 어떻게 됐는지, 이제 무엇을 하면 되는지 알려 줍니다.

**필수 구성 요소**
- 제목(h1), 짧은 설명 문단, 다음 행동 Link/Button, (도움이 될 때만) 연락처. [S7][S8][S9]
- 앱 안 일시적 오류: Alert/Banner(인라인). 중요하고 행동이 필요한 경우에만 Dialog. [N4][A16]

**종류별 내용 (GOV.UK)**

| 종류 | 제목 | 꼭 넣을 것 | 넣지 말 것 |
|---|---|---|---|
| 404 | "페이지를 찾을 수 없습니다" | 찾는 페이지가 없다는 설명, 필요하면 연락처 | 브레드크럼, "404"·"bad request" 같은 기술 용어, "앗" 같은 가벼운 말, 빨간 경고 글자, 사용자 탓 |
| 서비스 문제(500 계열) | "죄송합니다. 서비스에 문제가 있습니다" | 나중에 다시 시도하라는 안내, **입력한 답이 저장됐는지**(저장됐다면 얼마나 보관하는지, 아니면 처음부터 다시 해야 한다는 것), 다른 경로 | 브레드크럼, 오류 코드, "기술적 문제" 같은 표현, 빨간 글자 |
| 서비스 중단(의도적) | "죄송합니다. 서비스를 이용할 수 없습니다" | 다시 열리는 날짜·시간, 입력 데이터 처리, 대체 서비스 | "점검", "개선" 같은 막연한 말, 브레드크럼, 빨간 글자 |

근거: [S7][S8][S9]. 서비스 문제 화면은 잠깐만 쓰고, 고치는 데 오래 걸리면 서비스 중단 화면으로 바꿉니다. [S8]

- 오프라인: 앱 안에서는 Toast/Snackbar로 "오프라인 상태입니다"를 알리는 것이 Material의 예시 용도입니다. [M1] Apple은 실행 시 알림창 대신 캐시·자리표시 데이터를 보여 주고 눈에 덜 띄는 표시를 붙이라고 합니다. [A16]
- 권한 없음: GOV.UK는 자격·권한 확인에 검증 오류를 쓰지 말고, 할 수 있는 일을 설명하는 별도 페이지로 보내라고 합니다. [S2] 그 밖의 권한 없음(403) 화면 출처는 확인하지 못했습니다.

**모바일·웹뷰 주의점**
- **KIT 제안:** 웹뷰 앱은 네트워크 실패 시 브라우저 기본 오류 페이지가 그대로 보이지 않게, 앱 셸에서 오프라인 화면을 그립니다. 출처 확인하지 못함.

**접근성 주의점**
- Apple: 알림창 제목은 무슨 일이 왜 일어났는지 분명히 쓰고, "오류", "오류 329347" 같은 모호한 제목을 쓰지 않습니다. 버튼은 동작을 쓰고 "예/아니요"를 피합니다. [A16]
- 문제가 생기면 왜 실행할 수 없는지 설명합니다. [A6]

**흔한 실수**
- 일반적인 "오류가 발생했습니다". [N4]
- 입력 데이터가 사라졌는지 말하지 않음. [S8][S9]
- 링크 깨짐. 모든 링크와 리디렉션을 시험합니다. [S7]

**근거 출처:** S2, S7, S8, S9, N4, A6, A16, M1

---

## 8. 온보딩

**목적:** 처음 온 사람이 바로 가치를 경험하게 합니다. 가르치는 것은 최소한으로.

**필수 구성 요소**
- (필요할 때만) 짧은 소개 단계: Carousel/Stepper + 잘 보이는 "건너뛰기" Button. 카드 수는 최소, 카드 하나에 개념 하나. [N9]
- 맥락 속 팁: Popover/Tooltip/인라인 Tip. 해당 기능 근처에서, 쉽게 닫을 수 있게. [A1][A13][N9]
- 권한 요청 전 설명 화면(→ 11절의 푸시 권한 참고).

**상태**
- 첫 실행 / 건너뜀 / 완료 / 나중에 다시 보기(도움말이나 설정에서 찾을 수 있게). 건너뛴 튜토리얼을 자동으로 다시 띄우지 않습니다. [A1]

**규칙**
- 보여 주기보다 직접 해 보게 합니다. [A1]
- 기기·시스템 사용법이나 표준 아이콘을 가르치지 않습니다. [A1][N9][A13]
- 필수가 아닌 설정·꾸미기(테마 색 등)는 미루고 좋은 기본값을 줍니다. [A1][N9]
- 큰 다운로드가 온보딩을 막지 않게 합니다. [A1]
- 평가 요청이나 구매 요청은 사용자가 앱을 써 본 뒤에. [A1]
- NN/g: 온보딩 없이 먼저 시험하고, 프로토타입으로 효과가 측정될 때만 넣습니다. 카드형 튜토리얼은 과제 수행을 개선하지 못했습니다. [N9]

**모바일·웹뷰 주의점**
- 실행 화면은 온보딩이 아닙니다(→ 5절). [A12]
- **KIT 제안:** 전체 화면 슬라이드는 안전 영역과 하단 버튼 위치를 확인합니다.

**접근성 주의점**
- 팁 문구는 한두 문장, 행동 중심으로. 이미 기능을 쓴 사람에게는 보여 주지 않고, 여러 팁은 간격을 둡니다(예: 24시간에 한 번). [A13]

**흔한 실수**
- 첫 실행 때 기능 홍보. [N9]
- 나쁜 디자인을 온보딩으로 메우기. [N9]
- 이유 없이 개인 정보 묻기. [N9]
- 실행 화면에 약관·라이선스 늘어놓기. [A1]

**근거 출처:** A1, A12, A13, N9

---

## 9. 설정

**목적:** 기본값으로 충분하지 않은 사람만 바꿀 수 있게, 적은 수의 옵션을 찾기 쉽게 둡니다.

**필수 구성 요소**
- 그룹별 List + ListItem(제목, 현재 값), Switch(켜기/끄기), RadioGroup/Select(선택), 하위 화면으로 가는 Link.
- 계정 영역: 로그아웃, 계정 삭제(→ 17절).
- 알림 설정: 마케팅 수신 동의를 바꿀 수 있는 곳이 앱 안에 있어야 합니다. [A8]

**규칙**
- 좋은 기본값을 주고 설정 수를 줄입니다. [A4]
- 시스템이 알 수 있는 것은 묻지 않습니다(다크 모드 등). [A4]
- 시스템 설정(접근성, 스크롤 동작, 인증 방법)을 앱 안에 중복하지 않습니다. [A4][A7]
- 특정 화면에만 해당하는 옵션(보기 방식, 정렬, 필터)은 그 화면 안에 둡니다. [A4]

**상태**
- 기본 / 저장 중 / 저장됨(Toast 또는 Snackbar, Material 예시 용도 [M1]) / 실패(Alert) / 시스템 권한 꺼짐(시스템 설정으로 가는 Button [A4][W6]).
- GOV.UK 쿠키 설정 예: 저장 후 성공 알림 배너 + 원래 보던 페이지로 돌아가는 링크. [S11]

**모바일·웹뷰 주의점**
- **KIT 제안:** Switch는 누르는 즉시 반영, 텍스트 입력이 있는 설정은 저장 버튼. 출처 확인하지 못함.

**접근성 주의점**
- 저장 결과를 상태 메시지로 알립니다. [G4]

**흔한 실수**
- 너무 많은 설정. [A4]
- 생체 인증 같은 시스템 기능을 앱 설정에 복제. [A4][A7]

**근거 출처:** A4, A7, A8, M1, S11, W6, G4

---

## 10. 검색 (즉시 검색 · 결과 · 필터)

**목적:** 원하는 것을 적은 입력으로 찾게 합니다.

**필수 구성 요소**
- SearchField(`type="search"` 또는 `inputmode="search"`, `enterkeyhint="search"`). [X4][X5]
- 범위 표시: 플레이스홀더, 범위 막대(SegmentedControl), 제목 중 하나로 지금 무엇을 검색하는지 보여 줍니다. [A3]
- 제안 목록(Combobox/Listbox): 입력 전에는 최근 검색어, 입력 중에는 예측 제안. [A3] Material 3 검색 막대는 펼침/접힘 상태로 제안이나 걸러진 결과를 보여 줍니다. [M3]
- 최근 검색 지우기 Button(개인정보). [A3]
- 결과 목록 + 결과 수 표시 + 정렬 Select + 필터(Chip/FilterChip, Sheet).
- 결과 없음 EmptyState(→ 6절). [N12]

**상태**
- 입력 전(최근/인기) / 입력 중(제안) / 결과 로딩(부분 Spinner 또는 Skeleton) / 결과 / 결과 없음 / 오류.

**필터 규칙**
- 필터는 사용자가 실제로 신경 쓰는 기준이어야 합니다. 여러 측면의 패싯은 만들고 유지하는 비용이 크므로 필요가 확인될 때만. [N10]
- 필터가 적용 중이라는 것을 눈에 보이게 합니다. [N6]
- 적용 방식(즉시 vs 일괄 적용), 항목별 개수, "모두 지우기" 규칙은 출처에서 확인하지 못했습니다.

**모바일·웹뷰 주의점**
- 검색이 중요하면 눈에 잘 띄는 자리에 둡니다(하단 도구막대, 전용 탭). [A3]
- **KIT 제안:** 모바일 필터는 하단 Sheet + "결과 n개 보기" 버튼.

**접근성 주의점**
- 결과 수("결과 5건")는 상태 메시지로 알립니다. 결과 목록 자체는 상태 메시지가 아닙니다. [G4]
- Material 3 Compose 예시는 검색 막대를 다른 요소보다 먼저 읽도록 순서를 지정합니다. [M3]

**흔한 실수**
- 결과 없음 화면이 막다른 길. [N12]
- 검색 기록을 지울 방법이 없음. [A3]

**근거 출처:** A3, M3, N6, N10, N12, X4, X5, G4

---

## 11. 알림 (알림 센터 · 토스트 · 배지 · 푸시 권한 요청)

**목적:** 중요도에 맞는 방식으로 알립니다. 사소한 것은 조용히, 급한 것만 방해합니다.

**어떤 부품을 언제 (NN/g, Apple)**

| 부품 | 쓰는 경우 | 쓰지 않는 경우 | 근거 |
|---|---|---|---|
| 인디케이터(Badge, 굵은 글자) | 바뀐 것에 주의를 끔. 맥락적, 조건부, 수동적 | 행동이 필요한 정보 | [N7] |
| Toast/Snackbar | 몇 초 뒤 사라지는 수동 알림. 실행 확인 + 되돌리기, 오프라인, 저장 완료 | 오류(놓치기 쉬움), 중요한 정보 | [N7][M1] |
| Banner(인라인 알림) | 화면 단위의 상태·경고 | | [N4] |
| Dialog/AlertDialog | 심각하고 행동이 필요한 경우만 | 단순 정보 전달, 앱 실행 직후 | [N4][A16][A6] |
| 알림 센터(목록) | 지난 알림 모아 보기 | | (출처 확인하지 못함) |

**필수 구성 요소**
- Toast/Snackbar: 짧은 문구 + 선택적 동작 1개("되돌리기"). 지속 시간은 짧게(기본) 또는 사용자가 닫을 때까지 둘 수 있습니다. [M1]
- Badge: 읽지 않은 개수만. 날씨, 날짜, 점수 같은 다른 정보에 쓰지 않습니다. 확인하면 바로 개수를 줄입니다. 배지처럼 보이는 가짜 그림을 만들지 않습니다. [A18] Material 3 Badge는 숫자형과 점형이 있고, 개수가 0이면 숨깁니다. [M4]
- 알림 센터: List + 읽음/안 읽음 인디케이터 + EmptyState.
- 푸시 권한 사전 안내: Dialog 또는 인라인 Card(설명 + 계속 버튼).

**푸시 권한 요청 규칙**
- 페이지를 열자마자 묻지 않습니다. 사용자 상호작용 뒤에 물어야 허용률이 높습니다(상호작용 없이 12% vs 뒤에 30%). [W6][W7]
- 가치가 분명한 순간에 묻습니다(주문 뒤 배송 알림, 재입고, 알림 벨 탭). [W7][M6]
- 이중 허락: 우리 쪽 설명 화면에서 "예"를 고른 경우에만 브라우저/OS 요청을 띄우고, "아니요"를 고르면 존중합니다. [W7][W6]
- Apple 사전 안내 화면 규칙: 버튼은 하나("계속"), "허용" 같은 말을 쓰지 않고, 취소 버튼도 두지 않으며(법적 동의가 필요한 경우 제외), 시스템 알림창을 흉내 내지 않습니다. [A11]
- 거부되면 다시 묻지 않습니다. 브라우저에서 다시 켜는 방법을 안내하고, 켜기/끄기 토글을 설정에 항상 둡니다. [W6][W7]
- 이메일 같은 대안을 줍니다. [W6]
- Android 13+는 새 설치 앱의 알림이 기본으로 꺼져 있습니다. 사용자 동작(벨 탭, 팔로우, 주문)에 맞춰 요청하고, 보내기 전에 `areNotificationsEnabled()`로 확인합니다. [M6]
- 마케팅 알림은 명시적 동의 없이 보내지 않고, 앱 안에서 동의를 바꿀 수 있어야 합니다. [A8]

**알림 내용**
- 짧고 유익하게, 중복 금지, 민감 정보 제외(누가 볼지 모름), 지금 보고 있는 콘텐츠는 알리지 않고 화면 안에서 조용히 갱신, 오류는 알림 대신 알림창으로. [A18]
- 긴급도를 정직하게(마케팅에 Time Sensitive 금지). [A8]

**모바일·웹뷰 주의점**
- **KIT 제안:** Toast는 하단 탭바와 안전 영역 위에 띄웁니다. 키보드가 올라와 있으면 키보드 위로.
- 웹뷰 앱의 푸시는 OS 권한(Android POST_NOTIFICATIONS, iOS)을 따르므로 웹 API가 아니라 앱 래퍼에서 처리합니다. [M6]

**접근성 주의점**
- Toast는 `role="status"`로 읽히게 합니다("앨범에 저장됨" 예시). [G4]
- 사라지는 Toast 안에 꼭 필요한 동작을 두지 않습니다. **KIT 제안:** 되돌리기가 있다면 다른 경로(휴지통 등)도 제공. 
- 소리만으로 중요한 정보를 전하지 않습니다. [A18] 색·글자·소리·햅틱을 함께 씁니다. [A6]
- 고정 알림이 포커스를 가리면 안 됩니다. 행동이 필요 없는 알림은 포커스를 잃으면 닫습니다. [G5]

**흔한 실수**
- 오류를 Toast로 띄움. [N7]
- 앱 실행 직후 권한 요청. [A11][W7]
- 배지를 다른 정보에 씀. [A18]

**근거 출처:** N4, N7, M1, M4, M6, A6, A8, A11, A16, A18, W6, W7, G4, G5

---

## 12. 대시보드

**목적:** 한 화면에서 핵심 상태를 한눈에 보고 바로 행동하게 합니다.

**필수 구성 요소**
- StatTile/KPI Card(숫자 + 비교값), Chart(막대·선), 기간 선택 SegmentedControl/DateRangePicker, 최근 항목 List/Table, 카드별 Skeleton/Spinner, 카드별 EmptyState.

**규칙**
- 대시보드는 한 가지 일(중요 정보 전달)을 위한 한 화면입니다. 복잡한 탐색용이 아닙니다. 운영용(실시간)과 분석용을 구분합니다. [N8]
- 양은 길이와 2D 위치로(막대, 선, 산점도). 면적·각도(원형, 도넛, 게이지)와 3D는 피합니다. 색으로 크기를 나타내지 않습니다. 범주는 색 + 모양으로. [N8]
- 차트가 꼭 필요한지 먼저 묻습니다. 그냥 찾아볼 데이터라면 검색·정렬 가능한 목록이 낫습니다. 익숙한 차트를 쓰고, 제목·주석으로 핵심을 말하고, 차트끼리 일관되게. [A19]

**상태**
- 카드별 로딩: 모듈 하나는 Spinner(2~10초). [N2]
- 데이터 없음(아직 연결 안 됨): 설정으로 가는 경로가 있는 EmptyState. [N3]
- 부분 실패: **KIT 제안:** 실패한 카드만 오류와 다시 시도 버튼을 보여 주고, 나머지는 그대로 둡니다.

**모바일·웹뷰 주의점**
- **KIT 제안:** 좁은 화면에서는 KPI를 2열, 차트는 1열로 쌓고 범례는 차트 아래로.

**접근성 주의점**
- 모든 차트에 값과 구성 요소를 설명하는 접근성 라벨을 줍니다. 시각적 제목만으로는 부족합니다. [A19]
- 색에 의존하지 않기(색약). [N8]

**흔한 실수**
- 게이지·원형 차트 남용. [N8]
- 차트 하나에 너무 많은 데이터. [A19]

**근거 출처:** N2, N3, N8, A19

---

## 13. 표 · 목록 (정렬 · 필터 · 페이지 나누기 · 무한 스크롤 · 대량 선택)

**목적:** 기록을 찾고, 비교하고, 한 건을 보고 고치고, 여러 건에 동작을 실행하게 합니다(NN/g의 네 가지 과제). [N6]

**필수 구성 요소**
- Table: 첫 열은 사람이 읽을 수 있는 이름(자동 ID 아님), 중요도 순 열 배치, 관련 열은 붙여서. [N6]
- 고정 헤더 행 + 고정 첫 열(화면보다 클 때), 옅은 그림자로 떠 있는 느낌. [N6]
- 행 추적: 옅은 테두리, 줄무늬, 호버 강조. [N6]
- 정렬 가능한 열 머리(SortButton). [N6]
- 필터 + 적용 상태 표시. [N6]
- 열 숨기기/순서 바꾸기 메뉴(드래그만으로 하지 않음) + 숨긴 열 개수 표시. [N6]
- 선택 Checkbox + 전체 선택 + 표 위/아래 일괄 작업 Toolbar. [N6]
- 한 건 편집: 좁은 표만 제자리 편집, 아니면 비모달 측면 패널(Sheet/Drawer). 모달은 다른 행을 가리므로 피합니다. [N6]
- Pagination 또는 "더 보기" Button 또는 무한 스크롤.

**페이지 나누기 vs 더 보기 vs 무한 스크롤 (NN/g)**
- 무한 스크롤: 목적 없이 훑어보는 같은 종류 콘텐츠(피드, 뉴스)에 맞습니다. 특정 항목 찾기, 긴 목록 비교, 상위 결과만 확인하는 일에는 맞지 않습니다. 저대역폭 사용자, 접근성이 필요한 잦은 사용자에게도 피합니다. [N5]
- 더 보기 버튼: 흐름을 끊어 푸터에 닿을 수 있게 합니다. [N5]
- 페이지 나누기: 뒤로 가기 때 작은 단위로 돌아오고, 페이지 번호가 위치 기준점이 됩니다. [N5]
- 본 개수 / 전체 개수를 보여 줍니다. [N5]

**상태**
- 로딩(Skeleton 행) / 비어 있음 / 필터 결과 없음 / 선택 중(선택 개수 표시) / 일괄 작업 진행(ProgressBar: "50개 중 3번째 갱신 중" [N1]) / 부분 실패.

**모바일·웹뷰 주의점**
- 무한 스크롤에서 뒤로 가기 때 위치를 저장해 둡니다. [N5]
- **KIT 제안:** 좁은 화면에서는 표를 카드 목록으로 바꾸고 일괄 작업 바는 하단 고정(안전 영역 반영).

**접근성 주의점**
- 무한 스크롤은 키보드 사용자가 끝까지 Tab해야 하고, 스크린 리더는 첫 묶음만 봅니다. `role="feed"`를 쓰면 탐색과 건너뛰기가 가능합니다. [N5]
- 행 동작을 호버 때만 보이는 메뉴에 숨기지 않습니다. [N6]

**흔한 실수**
- 행 안에 단일 동작 버튼을 많이 넣음. [N6]
- 모달로 깊은 편집. [N6]
- 무한 스크롤 때문에 푸터에 닿지 못함. [N5]

**근거 출처:** N1, N5, N6

---

## 14. 폼 (검증 · 오류 요약 · 여러 단계)

**목적:** 필요한 정보만, 실수 없이, 쉽게 고칠 수 있게 받습니다.

**필수 구성 요소**
- Form, Label(입력 위), TextField/Select/Radio/Checkbox, HelperText(`aria-describedby`), InlineError, ErrorSummary. [W1][S1]
- 여러 단계: BackLink(맨 위), Button("계속"), 선택적 진행 표시("9개 중 3번째 질문"), 확인 페이지(SummaryList + 항목별 "변경" Link), 제출 Button. [S13][S5]
- 긴 폼: TaskList(완료/미완료 상태). [S18]

**규칙**
- 한 페이지에 한 가지 질문부터 시작. 질문이 하나면 `<label>`/`<legend>`를 페이지 제목으로 씁니다. [S13]
- "계속" 버튼은 왼쪽 정렬. "다음"이 아니라 "계속". [S13] (NN/g 마법사 기사는 반대로 다음 단계 이름을 버튼에 쓰라고 합니다 [N11]. web.dev도 결제에서는 다음 단계 이름을 권합니다 [W3].)
- 진행 표시는 먼저 없이 시험하고, 넣는다면 "9개 중 3번째" 형식. 모든 질문을 나열하고 이전 질문으로 이동할 수 있는 방식은 피합니다. [S13] NN/g는 반대로 전체 단계 목록과 현재 위치를 보여 주고 순서를 강제하라고 합니다. [N11] → 서비스 성격에 따라 고릅니다.
- 같은 정보를 두 번 묻지 않습니다. [S13][G2]
- 필수 데이터는 미리 알 수 있게. Apple은 필수 값이 채워질 때까지 다음 버튼을 비활성화하라고 합니다. [A5] web.dev는 입력이 덜 됐다고 제출 버튼을 비활성화하지 말라고 합니다. [W1][W3] → **KIT 제안:** 웹 폼은 web.dev·GOV.UK 방식(활성 유지 + 제출 시 오류 요약)을 기본으로.
- 가능하면 미리 채우고, 타이핑 대신 선택지를 줍니다. [A5]
- 번호·코드 앞뒤의 공백, 하이픈, 괄호는 무시하고 받습니다. [S2]
- HTML5 브라우저 기본 검증에 기대지 않고 `novalidate`를 붙입니다. [S2] (web.dev는 `required`와 제약 속성 사용을 권함 [W1][W3] — 출처끼리 다름. **KIT 제안:** 속성은 자동완성·키보드를 위해 두되, 오류 표시는 KIT의 ErrorSummary로 통일하고 `novalidate`로 브라우저 말풍선은 끕니다.)
- 확인 페이지: 섹션별 묶음, 건너뛴 선택 질문은 "입력하지 않음", "변경" 링크에 무엇을 바꾸는지 숨김 글자("이름 변경"), 변경 후 확인 페이지로 돌아옴, 제출 버튼은 "동의하고 보내기"처럼 결과를 말함. [S5]
- 중간 저장 후 재개: 복잡하고 중요한 과정이라면 제공합니다. [N11][S18]

**상태**
- 기본 / 입력 중 / 필드 오류 / 제출 중 / 제출 실패(서버) / 성공(→ 18절 확인 화면) / 임시 저장됨.

**모바일·웹뷰 주의점**
- 필드마다 `enterkeyhint="next"`, 마지막은 `done`/`go`. [X4]
- **KIT 제안:** 하단 고정 "계속" 버튼은 키보드가 열렸을 때 가려지지 않는지 실제 기기에서 확인(로그인 폼과 같은 이유 [W1]).

**접근성 주의점**
- 오류 요약 포커스 이동, 제목 "오류:" 접두어. [S1][S2]
- 브라우저 뒤로 가기를 막지 않습니다. 결제처럼 한 번만 해야 하는 일을 다시 실행하지 않도록 적절한 안내를 보여 줍니다. [S13]

**흔한 실수**
- 사용자가 아직 입력 중인데 오류를 띄움. [S2][N4]
- 필수/선택 표시 방식이 화면마다 다름. 일반 규칙은 출처에서 확인하지 못했습니다. 참고로 GOV.UK 이름 패턴은 중간 이름을 선택 항목으로 두되 라벨에 "(선택)"을 붙이지 말라고 하고 [S16], 확인 페이지에서는 건너뛴 선택 질문을 "입력하지 않음"으로 보여 줍니다. [S5]
- 자격 확인을 검증 오류로 처리. [S2]

**근거 출처:** S1, S2, S5, S13, S16, S18, W1, W3, A5, N4, N11, G2, X4

---

## 15. 랜딩 구역 (히어로 · 기능 · 가격표 · 후기 · FAQ · CTA · 푸터)

**목적:** 무엇인지, 누구에게 좋은지, 얼마인지, 믿을 만한지 알리고 다음 행동으로 잇습니다.

**출처로 확인한 것**
- **가격표(비교 표):** 여러 속성을 비교해야 할 때만 씁니다. 항목은 5개 이하(동적 표는 3~4개, 모바일은 2개). 모든 요금제에 모든 속성 값을 채우고, 같은 기능을 다르게 보이게 하는 장난스러운 문구를 피하고, "차이만 보기" 토글과 고정 헤더를 둡니다. 요금제는 열, 속성은 행. 모바일에서는 탭으로 바꿀 수 있지만 나란히 비교가 어려워집니다. [N13]
- **후기:** 별점 분포 요약(→ 24절)이 개별 후기보다 많이 쓰입니다. [B4]
- **푸터:** 쿠키 정책 링크(필수 쿠키만 쓸 때도). [S10][S11] 도움말 링크 위치는 페이지마다 같은 순서로. [G6]
- **CTA 버튼 문구:** 동작을 적습니다(로그인 폼 기준). [W1]
- **로그인 진입:** 모호한 아이콘이나 숨은 메뉴가 아니라 "로그인" 글자 버튼으로. [W2]

**확인하지 못한 것:** 히어로, 기능 소개, 후기 블록, FAQ 블록, CTA 배치에 대한 공개 근거는 찾지 못했습니다. NN/g FAQ 기사 주소는 404였고, 관련 보고서는 유료입니다.

**필수 구성 요소 (KIT 제안)**
- Hero(제목, 부제, 주요 Button 1개 + 보조 Link), FeatureGrid(Card), PricingTable(Table/Tabs), TestimonialCard, FAQ(Accordion), CTASection, Footer(약관, 개인정보, 쿠키, 연락처).

**모바일·웹뷰 주의점**
- 앱 안 웹뷰에서는 랜딩이 거의 필요 없습니다. **KIT 제안:** 앱 빌드에서는 랜딩 섹션을 숨기는 플래그를 둡니다.

**접근성 주의점**
- 고정 헤더·하단 CTA가 포커스를 가리지 않게. [G5]
- 비교 표는 체크 표시와 속성을 맞춰 읽기 쉽게(행 구분선, 음영). [N13]

**흔한 실수**
- 요금제 6개 이상을 한 표에. [N13]
- 속성 값이 빠진 요금제. [N13]

**근거 출처:** N13, B4, S10, S11, W1, W2, G5, G6

---

## 16. 프로필 / 계정

**목적:** 자기 정보를 보고 바꾸고, 보안을 관리하고, 원하면 계정을 지울 수 있게 합니다.

**필수 구성 요소**
- Avatar, 정보 SummaryList + "변경" Link, 이메일/전화 변경(확인 코드 다시 보내기), 비밀번호 변경(`new-password`), 패스키 관리 목록, 로그인 기록, 로그아웃 Button, 계정 삭제 Button(위험).

**규칙**
- 계정 정보와 비밀번호 변경을 찾기 쉽게, 계정 삭제도 쉽게. [W2]
- 주기적 비밀번호 변경 대신 이상 활동 감시와 로그인 기록. [W2]
- 결제·계정 변경 같은 민감한 동작 전에는 다시 인증. [W2]
- 이름을 바꿀 수 있게. [S16]
- 계정 삭제(Apple): 비활성화가 아니라 삭제, 앱 안에서 시작할 수 있게(안 되면 삭제 웹 페이지로 바로 연결, 약관 속에 묻지 않음), 법적 보관 데이터 설명, 예약 삭제를 둔다면 즉시 삭제도 함께, 완료 시점 안내와 완료 알림, 구독은 계정을 지워도 자동 갱신된다는 것과 해지 방법 설명. [A7]
- 패스키 목록은 Signal API로 서버와 맞춥니다. 서버에 없는 패스키는 `signalUnknownCredential()`로 정리합니다. [W5]
- 계정 전환을 쉽게. [W2]

**상태**
- 보기 / 편집 / 저장 중 / 저장됨 / 확인 대기(새 이메일) / 재인증 필요 / 삭제 확인 / 삭제 예약됨.

**모바일·웹뷰 주의점**
- **KIT 제안:** 앱 스토어 정책상 앱 안 계정 삭제 경로가 요구되므로(Apple HIG 근거 [A7]), 웹뷰 앱에서도 삭제 화면이 앱 안에서 열리는지 확인합니다.

**접근성 주의점**
- 삭제 확인: 되돌릴 수 없는 파괴적 동작이므로 확인 알림창을 띄우고, 취소 버튼을 기본값으로 두지 않으며, 사용자가 일부러 고른 동작이라면 확인 버튼에 파괴 스타일을 꼭 쓰지 않아도 됩니다. [A16]
- 변경 링크에 숨김 글자로 대상 이름을 붙입니다. [S5]

**흔한 실수**
- 삭제 링크를 개인정보처리방침 속에 묻음. [A7]
- 웹과 앱의 삭제 절차 길이가 다름. [A7]

**근거 출처:** A7, A16, W2, W5, S5, S16

---

## 17. 장바구니

**목적:** 담은 상품과 총비용을 확인하고 수정한 뒤 결제로 넘어가게 합니다.

**필수 구성 요소**
- 상품 행(Image, 이름, 옵션, 가격, QuantityStepper, 삭제 IconButton), 소계/배송비/세금/총액 SummaryList, 쿠폰(링크 뒤에 숨김 [B1]), 결제 Button(primary), 간편결제 버튼(Apple Pay 등, 여러 상품 장바구니에서 바로 결제 시트 [A17]), 할부 안내(Stripe Payment Method Messaging Element는 상품·장바구니·결제 페이지에 쓸 수 있음 [X2]), EmptyState(빈 장바구니), Badge(헤더 아이콘의 개수 [M4]).

**상태**
- 비어 있음 / 담김 / 수량 변경 중 / 품절·재고 부족 / 가격 변동 / 삭제 후 되돌리기(Snackbar의 대표 용도 [M1]).

**규칙**
- 예상 밖 추가 비용(배송비·세금·수수료)이 이탈 이유 1위(40%)입니다. 총비용을 결제 전에 분명히 보여 줍니다. [B2]
- 비회원 결제를 가장 눈에 띄게. 47%의 사이트가 그러지 않았다는 Baymard 목록 요약이 있습니다. [B7]
- 장바구니 내용과 무관한 추천은 신뢰를 떨어뜨린다는 Baymard 글 요약을 검색 결과에서 봤지만 본문은 확인하지 못했습니다.

**모바일·웹뷰 주의점**
- 하단 고정 결제 버튼 + 총액, 안전 영역 반영(공통 9). [W8]
- 수량 입력은 `inputmode="numeric"`. [X5]

**접근성 주의점**
- "장바구니에 담김", "장바구니 5개" 같은 갱신은 상태 메시지로. [G4]
- 수량 ±버튼은 24×24 이상(공통 7). [G3]

**흔한 실수**
- 결제 단계에 가서야 배송비 공개. [B2]
- 삭제에 되돌리기 없음. **KIT 제안**(Snackbar 되돌리기 예시 [M1]).

**근거 출처:** B1, B2, B7, A17, X2, M1, M4, G3, G4, W8, X5

---

## 18. 주문 완료 / 확인 화면

**목적:** 거래가 끝났다는 것, 참조 번호, 다음에 일어날 일을 알립니다.

**필수 구성 요소**
- 완료 Panel(성공 색): "주문이 완료되었습니다". 패널 안에는 링크나 버튼을 넣지 않습니다(접근성 문제, 꼭 넣으면 대비 3:1 이상으로 조정). [S6]
- 참조(주문) 번호. [S6]
- 다음에 일어날 일과 시점(예상 도착일). [S6][B3][A17]
- 확인 이메일을 보냈다는 짧은 문장. [B3]
- 주문 요약. [B3]
- 연락처, 의견 Link, 다음에 필요할 만한 링크, 기록 저장(PDF 등). [S6]
- 선택: 원클릭 계정 만들기(이메일이 아이디라면 비밀번호 칸 하나), "주문에 추가" 교차 판매, 뉴스레터, 짧은 설문. 핵심 내용을 대체하면 안 됩니다. [B3][A17]
- 결제 수단 표시: "1234 (Apple Pay)"처럼. [A17]

**상태**
- 성공 / 결제 확인 대기(비동기 결제) / 북마크로 다시 열기(가능하면 다시 보이게, 안 되면 주문 조회·도움 링크) / 오류. [S6]

**규칙**
- 사용자는 확인 이메일이 올 때까지 페이지를 닫지 못하고 기다리기도 합니다. 확인 이메일 안내가 이것을 줄입니다. [B3] (검색 결과 요약에서 본 내용으로, 본문 기사에서는 "막다른 길" 문제로 표현됨.)
- 주문 검토 단계와 확인 단계를 헷갈리지 않게 합니다. 11.6%가 검토 화면을 완료로 착각하고 떠났다는 Baymard 수치를 검색 결과 요약에서 봤지만 본문은 확인하지 못했습니다.

**모바일·웹뷰 주의점**
- 뒤로 가기로 결제가 다시 실행되지 않게. [S13]
- **KIT 제안:** 웹뷰 앱은 완료 화면 진입 시 뒤로 가기 스택을 정리합니다.

**접근성 주의점**
- 페이지 제목(h1)과 `<title>`에 완료 사실을 넣습니다. **KIT 제안**(GOV.UK 오류 페이지의 제목 규칙과 같은 원리 [S7]).

**흔한 실수**
- 확인 화면이 주문 정보만 있는 막다른 길. [B3]
- 패널 안 버튼. [S6]

**근거 출처:** S6, S7, S13, B3, A17

---

## 19. 파일 업로드

**목적:** 꼭 필요한 파일만 쉽게 올리고, 실패하면 무엇을 고칠지 알려 줍니다.

**필수 구성 요소**
- FileUpload: "파일 선택" Button + 드래그 앤 드롭 영역(항상 보이는 넓은 영역). [S12]
- 라벨(예: "파일 올리기"), 허용 형식·크기 HelperText.
- 업로드 목록: 파일 이름, 크기, ProgressBar(업로드는 확정형 진행률 [N2][M2]), 취소/삭제 IconButton.
- 같은 과정에서 이미 올린 파일을 다시 쓸 수 있게. [S12]

**오류 문구 (GOV.UK 예를 한국어로 옮길 때의 틀)**
- 선택 안 함: "[항목]을 선택하세요"
- 형식: "선택한 파일은 [형식]이어야 합니다"
- 크기: "선택한 파일은 [크기]보다 작아야 합니다"
- 빈 파일, 바이러스, 암호 걸림, 업로드 실패("다시 시도하세요"), 개수 초과("한 번에 최대 [n]개"), 양식 불일치. [S12]

**상태**
- 비어 있음 / 끌어다 놓는 중(강조) / 업로드 중(진행률) / 완료(미리보기·목록) / 실패(파일별 오류 + 다시 시도) / 바이러스 검사 중.

**모바일·웹뷰 주의점**
- 시스템 파일 선택기를 씁니다. 직접 만든다면 가장 관련 있는 위치에서 열고, 지금 맥락에 맞는 파일만 보여 주고, 수정일·크기를 표시합니다. [A15]
- **KIT 제안:** 웹뷰에서 `<input type="file">`의 카메라·사진 선택(`capture`, `accept`)이 앱 래퍼에서 동작하는지 시험합니다. 출처 확인하지 못함.
- 공용 기기라면 업로드 파일 미리보기나 다운로드 링크를 보여 주기 전에 생각합니다. [S12]

**접근성 주의점**
- GOV.UK 개선 컴포넌트에서 `required`는 스크린 리더가 읽지 않으므로 쓰지 말라고 합니다. `name`, `accept`, `capture`, `multiple`은 원래 input에 남겨야 합니다. 버튼·상태 문구는 짧게. [S12]
- 진행률은 상태 메시지로. [G4]

**흔한 실수**
- 꼭 필요하지 않은 업로드 요구. [S12]
- 업로드에 Skeleton 사용. [N2]

**근거 출처:** S12, A15, N2, M2, G4

---

## 20. 채팅 / 메시지

**목적:** 실시간 대화를 주고받고, 실패한 메시지를 알아차리고 다시 보낼 수 있게 합니다.

**출처로 확인한 것 (주로 챗봇)**
- 봇이라는 것을 처음에 밝히고, 할 수 있는 일을 알립니다. [N14]
- 자유 입력과 탭할 수 있는 버튼을 함께 줍니다. 자주 쓰는 입력은 버튼으로 미리. 탭할 수 있는 요소는 그렇게 보이게. [N14]
- 긴 결과는 캐러셀 대신 정렬·필터가 되는 목록. [N14]
- 오타를 견디고, 앞 대화의 정보를 다시 묻지 않습니다. [N14]
- 이해하지 못하면 솔직히 말하고 사람 상담원·전화 같은 탈출구를 줍니다. [N14]
- 메시지 같은 순차 갱신은 `role="log"`. [G4]
- 사용자가 연 채팅 창이 포커스된 요소를 가리면 WCAG 2.4.11 위반이 될 수 있습니다. Esc나 스크롤로 가려진 요소를 드러낼 수 있으면 통과합니다. [G5]
- 엔터 키 표시는 `enterkeyhint="send"`. [X4]
- 직접 대화 알림은 Apple의 "communication" 알림 유형으로 분류합니다. [A8]

**필수 구성 요소 (KIT 제안)**
- MessageList(`role="log"`), MessageBubble(보냄/받음, 시간, 상태: 보내는 중/보냄/읽음/실패), Composer(TextArea + 첨부 IconButton + 보내기 IconButton), 타이핑 표시, 날짜 구분선, 새 메시지 Badge, 빠른 답 Chip.

**상태**
- 대화 없음(EmptyState) / 불러오는 중(이전 메시지 위쪽 Spinner) / 보내는 중 / 실패(다시 보내기) / 오프라인 / 상대가 입력 중.

**모바일·웹뷰 주의점**
- **KIT 제안:** 키보드가 올라오면 입력창이 키보드 바로 위에 붙고 목록은 맨 아래를 유지해야 합니다. VirtualKeyboard API의 `keyboard-inset-*` 변수가 있지만 [X3], 웹뷰별 동작은 확인하지 못했습니다.
- 입력창 아래 안전 영역(공통 9).

**흔한 실수**
- 확신에 찬 잘못된 답(봇). [N14]
- 실패한 메시지를 조용히 버림. **KIT 제안**, 출처 확인하지 못함.

**근거 출처:** N14, G4, G5, X3, X4, A8

---

## 21. 상세 페이지 (상품 · 콘텐츠 상세)

**목적:** 결정에 필요한 정보를 보여 주고 주요 행동(구매, 담기, 저장)으로 잇습니다.

**출처로 확인한 것**
- 상품 페이지에 Apple Pay 바로 구매 버튼을 둘 수 있습니다. 그 상품만 결제하고, 장바구니에 같은 상품이 있었다면 결제 뒤 빼 줍니다. 크기·색 같은 필수 옵션은 버튼에 닿기 전에 받고, 빠졌다면 버튼을 숨기지 말고 누른 뒤 해당 칸을 강조해 이동시킵니다. 장바구니 담기와 나란히 놓으면 Apple Pay를 오른쪽, 세로로 쌓으면 위에. [A17]
- 별점 분포 요약을 보여 주고 클릭으로 걸러지게(→ 24절). [B4]
- 할부 안내 요소를 상품 페이지에 둘 수 있습니다. [X2]
- 표 형태 데이터 편집은 비모달 패널로(관리 화면 상세). [N6]

**필수 구성 요소 (KIT 제안)**
- MediaGallery(이미지), 제목, 가격, 옵션 선택(RadioGroup/Select), QuantityStepper, 주요 Button(담기), 간편결제 버튼, 배송·반품 정보 Accordion, 리뷰 요약, 공유 IconButton(→ 23절), Breadcrumb(웹).

**상태**
- 로딩(페이지 전체 Skeleton [N2]) / 옵션 미선택 / 품절(재입고 알림 신청 — NN/g 오류 기사의 예 [N4]) / 담김(상태 메시지 [G4]).

**모바일·웹뷰 주의점**
- **KIT 제안:** 하단 고정 구매 바 + 안전 영역.

**접근성 주의점**
- 이미지 갤러리 대체 글자. **KIT 제안.**

**흔한 실수**
- 필수 옵션을 안 골랐다고 구매 버튼을 숨기거나 흐리게 함. [A17]

**확인하지 못한 것:** NN/g 캐러셀 기사(404), Baymard 상품 페이지 본문 지침(유료).

**근거 출처:** A17, B4, X2, N2, N4, N6, G4

---

## 22. 동의 · 약관 / 쿠키 배너

**목적:** 필수가 아닌 쿠키·추적·마케팅에 대해 사용자가 진짜로 고를 수 있게 합니다.

**필수 구성 요소 (GOV.UK 쿠키 배너)**
- `<body>` 시작 바로 뒤, 건너뛰기 링크보다 앞에 둡니다. [S10]
- 서비스 이름이 들어간 제목, `role="region"` + `aria-label`. [S10]
- "수락" / "거부" 버튼을 같은 모양·같은 종류로(예시가 그렇게 되어 있음, 명시 규칙은 아님). [S10]
- "쿠키 보기" 링크 → 쿠키 페이지. [S10]
- 선택 후 확인 메시지 + "숨기기" 버튼, 확인 메시지로 포커스 이동(`tabindex="-1"`, `role="alert"`). [S10]
- 쿠키 페이지: 쿠키별 이름·설명·만료·제3자, 범주별 예/아니요 Radio(처음 방문 시 모두 "아니요"), "쿠키 설정 저장" Button, 저장 후 성공 배너 + 원래 페이지로 돌아가는 링크. [S11]

**상태**
- 처음 방문(배너) / 수락함 / 거부함 / 설정 저장됨. 선택하면 1년간 저장하고 다시 띄우지 않습니다. 동의 전에는 필수 아닌 쿠키를 설정하지 않습니다. [S10]
- 필수 쿠키만 쓰면 배너 없이 쿠키 페이지(푸터 링크)만. [S10][S11]

**규칙**
- `position: fixed`로 고정하지 않습니다. 포커스된 요소를 가리지 않게. [S10][G5]
- 서버에서 필수 아닌 쿠키를 설정한다면 JS 없이도 동작하게 form으로. [S10]
- 쿠키 정책을 약관 속에 묻지 않습니다. 새로운 종류의 쿠키를 추가하면 다시 동의를 받습니다. [S11]
- 앱 추적: 추적 전에 시스템 알림을 먼저 띄우고, 권한을 주는 대가로 보상을 주거나 거부했다고 기능을 막지 않습니다. 법 때문에 필요한 동의 화면은 허용됩니다. [A11]
- 약관을 온보딩에 늘어놓지 않습니다. [A1]

**모바일·웹뷰 주의점**
- **KIT 제안:** 웹뷰 앱에서는 OS 추적 동의(iOS ATT)와 웹 쿠키 배너가 겹치지 않도록 앱 래퍼에서 한 번만 묻게 설계합니다. 출처 확인하지 못함.

**접근성 주의점**
- 고정 배너가 포커스를 완전히 가리면 실패. 모달로 만들거나 scroll-padding을 씁니다. [G5]
- 검색 엔진이 배너 글을 색인하지 않게 `data-nosnippet`. [S10]

**흔한 실수**
- 동의 전 분석 쿠키 설정. [S10][S11]
- "수락"만 크고 "거부"는 링크로 숨김. **KIT 제안**: GOV.UK 예시처럼 같은 모양.

**근거 출처:** S10, S11, A1, A11, G5

---

## 23. 공유

**목적:** 콘텐츠를 다른 앱·사람에게 쉽게 보냅니다.

**출처로 확인한 것 (Apple 공유 시트)**
- 공유 버튼은 시스템 공유 시트를 엽니다. 같은 일을 하는 다른 경로를 따로 만들지 않습니다. [A14]
- 인쇄 같은 시스템 동작을 중복하지 않습니다. 비슷한 기능이 필요하면 "거래 내역 인쇄"처럼 다른 이름을. [A14]
- 맞지 않는 동작은 빼고, 앱 고유 동작은 관련 있을 때만. 제목은 동사 하나나 짧은 동사구, 회사·제품 이름 없이. [A14]
- 공유 확장은 몇 단계 안에 끝나게, 확장 위에 모달을 또 띄우지 않습니다. [A14]

**필수 구성 요소 (KIT 제안)**
- ShareButton(IconButton, 시스템 공유 아이콘). 웹은 Web Share API를 먼저, 지원하지 않으면 Popover/Sheet로 "링크 복사" + 주요 채널.
- 링크 복사 성공 Toast(`role="status"` [G4]).

**모바일·웹뷰 주의점**
- **KIT 제안:** 웹뷰 앱은 웹 공유 대신 앱 래퍼에서 네이티브 공유 시트를 열도록 브리지합니다. Web Share API 문서는 확인하지 못했습니다.

**흔한 실수**
- 앱마다 다른 공유 아이콘·경로. [A14]

**근거 출처:** A14, G4

---

## 24. 평가 · 리뷰

**목적:** (요청) 앱이나 상품 평가를 적절한 때 받고, (표시) 리뷰를 믿을 만하게 보여 줍니다.

**평가 요청 (Apple)**
- 의미 있는 일을 끝낸 뒤 요청합니다. 첫 실행이나 온보딩 중에는 묻지 않습니다. 작업 중에 끼어들지 않고 자연스러운 쉬는 지점에서. 요청 간격은 최소 1~2주, 추가 사용 뒤에. 시스템 요청 창을 쓰고, 시스템은 1년에 앱당 3번까지만 보여 줍니다. [A9]
- 앱을 써 본 뒤에 평가·구매를 요청합니다. [A1]
- 보상을 주고 평가를 받는 것에 대한 규정은 이 페이지에서 확인하지 못했습니다.

**리뷰 표시 (Baymard)**
- 별점 분포 요약을 그래픽(가로 막대)으로. [B4]
- 각 막대를 누르면 해당 별점으로 걸러집니다(원하는 별점을 찾는 사람의 90%가 눌러 봄). [B4]
- 기본으로 펼쳐 둡니다(접어 두면 7%만 사용). [B4]
- 필터는 하나만 고르는 방식(라디오 논리). [B4]
- 평가가 5개 이하면 요약을 숨기는 것을 고려합니다. 적은 수의 높은 평균은 믿지 않습니다. [B4]
- 53%가 일부러 나쁜 리뷰를 찾아봤습니다. [B4]

**필수 구성 요소**
- RatingSummary(평균, 개수, 분포 막대 = 필터 버튼), ReviewList, ReviewCard(별점, 날짜, 내용), 정렬 Select, 리뷰 쓰기 Button + Form(Rating 입력 + TextArea).

**상태**
- 리뷰 없음(EmptyState + 첫 리뷰 쓰기) / 적음(분포 숨김) / 필터 적용 / 작성 중 / 제출됨.

**접근성 주의점**
- **KIT 제안:** 별점 입력은 Radio 그룹으로 구현(키보드로 고를 수 있게), 별점 표시는 "5점 만점에 4.3점"처럼 글자로.

**흔한 실수**
- 첫 실행 때 평가 요청. [A9]
- 분포 없이 평균만. [B4]

**근거 출처:** A1, A9, B4

---

## 25. 앱 업데이트 안내

**목적:** 새 버전을 알리고, 필요하면 업데이트하게 합니다. 중요도에 맞게 강도를 조절합니다.

**출처로 확인한 것 (Android in-app updates)**
- **유연 업데이트:** 백그라운드에서 받아 설치하고, 받는 동안 앱을 계속 쓸 수 있습니다. 핵심 기능과 무관한 새 기능을 권할 때. [M7]
- **즉시 업데이트:** 전체 화면으로 업데이트와 재시작을 요구합니다. 핵심 기능에 꼭 필요한 업데이트일 때. [M7]
- Apple HIG의 업데이트 안내 규칙은 찾지 못했습니다. 관련 원칙으로, 큰 자산은 백그라운드에서 받고 [A2], 알림창은 중요하고 행동이 필요할 때만 띄웁니다. [A16]

**필수 구성 요소 (KIT 제안)**
- 선택 업데이트: Banner 또는 Snackbar("새 버전이 있습니다" + "업데이트"). 다운로드가 끝나면 "다시 시작" 동작.
- 필수 업데이트: 전체 화면 Dialog/Page(닫기 없음) + 스토어로 가는 Button.
- 웹뷰 앱: 웹 콘텐츠 갱신(새로고침 안내)과 네이티브 셸 업데이트(스토어)를 구분합니다.

**상태**
- 업데이트 있음 / 받는 중(ProgressBar) / 설치 준비 완료 / 필수 업데이트 / 실패.

**흔한 실수**
- 사소한 업데이트에 강제 화면. [M7]의 구분과 [A16]의 원칙에서 끌어온 판단입니다.
- 실행 직후 알림창. [A16]

**근거 출처:** M7, A2, A16

---

## 확인하지 못한 것

- **Material 3 공식 사이트(m3.material.io):** 스낵바, 진행 표시, 배지 지침 페이지가 제목만 돌려줘서 본문을 읽지 못했습니다. m2.material.io도 마찬가지였습니다. 그래서 스낵바 표시 시간(초), 한 번에 하나 규칙, 글자 수 제한, 배지 최대 숫자(예: 999+) 같은 Material 고유 수치는 확인하지 못함. Android Developers Compose 문서로 대신한 내용은 Material 3 "지침"이 아니라 "구현 문서"입니다.
- **NN/g:** 토스트 기사(/articles/toast-notifications/), FAQ 기사(/articles/faq-ux-deliver-value/), 모바일 캐러셀 기사, 당겨서 새로고침 기사 주소는 404였습니다. FAQ 관련 지침은 유료 보고서라 확인하지 못함. 필터 기사(N10)는 정의 위주라 적용 필터 표시, 개수, 일괄/즉시 적용, "모두 지우기" 규칙은 확인하지 못함.
- **Baymard:** 카드 결제 거절 기사, 선형 결제 기사, CAPTCHA 기사는 본문 대신 목록·제목만 보였습니다. 목록에서 본 수치(복잡함 때문에 이탈 22%, 비회원 결제를 가장 눈에 띄게 하지 않는 사이트 47%, 계정 생성을 너무 일찍 요구하는 사이트 42%, CAPTCHA 실패율 8% / 대소문자 구분 시 29%)는 요약 문장이라 본문 근거로 쓰지 않았습니다. 특히 "복잡함 때문에 이탈" 수치는 B1 본문(17%)과 B7 목록 요약(22%), B2(17%)가 서로 다릅니다. 조사 시점 차이로 보이나 확인하지 못함. 주문 검토 단계 착각 11.6%, 확인 이메일을 기다리며 머무는 행동은 검색 결과 요약에서만 봤습니다. 상세 지침 대부분은 유료입니다.
- **Stripe:** Payment Element의 실시간 검증 방식, 오류 문구, 3DS 처리 화면, 접근성 동작은 두 문서에 구체적으로 나오지 않았습니다. "지역화된 폼과 내장 오류 처리"라는 한 줄만 확인함.
- **Apple HIG:** 업데이트 안내, 채팅, 권한 거부 후 처리 상세, 평가 보상 금지 규정은 확인하지 못함. 라이선스 조건 페이지는 열지 않았습니다.
- **web.dev:** 권한 모범 사례(W6)의 게시일, 기사 본문 안의 라이선스 문구(사이트 정책 페이지로 대신 확인).
- **MDN:** 페이지 라이선스 문구가 추출본에 없었습니다. `viewport-fit=cover`와 safe-area의 관계는 MDN이 아니라 Chrome 기사(W8)에서 확인함. `interactive-widget` 메타 속성과 웹뷰별 키보드 동작은 확인하지 못함.
- **화면별 공백:** 403(권한 없음) 페이지, 알림 센터 목록, 히어로·기능·후기·CTA 구역, 채팅 메시지 상태(보냄/읽음/실패), 공유의 웹 쪽 규칙(Web Share API), 별점 입력 컴포넌트 접근성은 공개 출처로 확인하지 못했습니다. 해당 칸은 **KIT 제안**으로 표시했습니다.
- **웹뷰 고유 동작:** 웹뷰 안에서 패스키, 비밀번호 자동완성, WebOTP, 파일 선택의 카메라 옵션, 푸시 권한이 어떻게 동작하는지는 공개 문서로 확인하지 못했습니다. 앱 래퍼 단계에서 실기기 시험이 필요합니다.
