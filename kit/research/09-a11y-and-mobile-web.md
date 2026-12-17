# 09. 접근성 기준 + 모바일 웹(웹뷰) 세부 사항

- 확인한 날짜: 2026-12-16
- 라이선스/이용 조건
  - **MDN 문서**: MDN 본문은 CC BY-SA 2.5 이상, 코드 예제는 CC0/공개 도메인으로 알려져 있으나 **이번에 MDN 라이선스 페이지를 직접 열어 확인하지는 않음**(확인하지 못함). 여기서는 내용을 요약만 하고 링크를 단다.
  - **WCAG 2.2**: W3C Recommendation(2024-12-12 판). 표기 "Copyright © 2020-2024 W3C. liability, trademark, **document use** rules apply" → W3C Document License(https://www.w3.org/copyright/document-license/). 원본 링크·저작권 표기·문서 상태를 붙이면 어떤 목적으로든 복제·배포 가능. **수정본·파생 문서는 원칙적으로 금지**(소프트웨어 구현과 그 문서용 파생물은 예외). 문서 안의 코드 예제는 W3C Software License.
  - **WAI-ARIA APG**: 페이지 하단 "Copyright © 2026 W3C. liability, trademark and **permissive license** rules apply" — permissive license 링크는 W3C Software License(https://www.w3.org/copyright/software-license/). WAI 자료 이용 안내(https://www.w3.org/WAI/about/using-wai-material/)는 대부분의 WAI 자료가 Document License라고 하지만 APG를 따로 지목하지는 않음.
  - **CSS-Tricks**(16px 확대 문제): 2차 출처, 개인 블로그 성격.

## 출처 URL

| 주제 | URL |
|---|---|
| env() | https://developer.mozilla.org/en-US/docs/Web/CSS/env |
| viewport meta | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport |
| 뷰포트 단위(svh/lvh/dvh) | https://developer.mozilla.org/en-US/docs/Web/CSS/length |
| touch-action | https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action |
| -webkit-tap-highlight-color | https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-tap-highlight-color |
| overscroll-behavior | https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior |
| inputmode | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode |
| enterkeyhint | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/enterkeyhint |
| autocomplete | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete |
| prefers-reduced-motion | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion |
| prefers-color-scheme | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme |
| :focus-visible | https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible |
| iOS 입력창 확대(16px) | https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/ (Chris Coyier, 2021-05-04) |
| WCAG 2.2 | https://www.w3.org/TR/WCAG22/ |
| APG 패턴 목록 | https://www.w3.org/WAI/ARIA/apg/patterns/ |

---

## A. 모바일 웹 / 웹뷰

### A-1. 안전 영역: `env(safe-area-inset-*)` + `viewport-fit=cover`

- `env()`: 브라우저가 정한 환경 변수를 CSS에 넣는 함수. **Baseline 널리 사용 가능(2020년 1월부터)**.
- `safe-area-inset-top/right/bottom/left`: 둥근 모서리·노치 같은 비사각 화면에서 잘리지 않는 안전 거리. 사각 화면이면 0.
- `safe-area-max-inset-*`: 브라우저 UI가 다 접혔을 때의 최댓값(고정값). `safe-area-inset-*`는 화면 상태에 따라 바뀜.
- 그 밖의 env 변수: `keyboard-inset-*`(VirtualKeyboard API, 화상 키보드 크기), `titlebar-area-*`(PWA 창 컨트롤 오버레이), `viewport-segment-*`(폴더블 화면 분할), `preferred-text-scale`(사용자 글자 배율).
- 두 번째 인자는 대체값: `padding-bottom: env(safe-area-inset-bottom, 0px)`.
- `viewport-fit` (viewport meta): `auto` / `contain`(화면 안 가장 큰 사각형에 맞춤) / `cover`(화면 전체를 채움). **`cover`를 쓰면 safe-area 변수로 중요한 내용이 잘리지 않게 하라고 MDN이 강하게 권함.** 즉 `viewport-fit=cover`를 켜야 노치 영역까지 쓰고, 그때 inset 값이 의미를 가짐.
- 새 항목: `<meta name="text-scale" content="scale">`로 OS 글자 크기에 비례하게 만들 수 있고, `env(preferred-text-scale)`보다 지원 범위가 넓다고 함. 둘을 같이 쓰면 두 번 커질 수 있다고 경고.

### A-2. 동적 뷰포트 단위: `svh` / `lvh` / `dvh`

- **sv\***(small): 브라우저 UI(주소창 등)가 다 펼쳐졌을 때 기준. 값이 고정이라 안정적. UI가 접히면 빈 공간이 생길 수 있음.
- **lv\***(large): UI가 다 접혔을 때 기준. 고정값. UI가 펼쳐지면 내용이 가려질 수 있음.
- **dv\***(dynamic): UI 변화에 따라 계속 바뀜. 스크롤 중 크기가 변해 **레이아웃이 흔들리고 성능이 떨어질 수 있다**고 MDN이 주의.
- 기존 `vh`는 현재 모든 브라우저에서 `lvh`와 같음 → 전체 화면 레이아웃에 `100vh`를 쓰면 주소창이 펼쳐질 때 아래가 가려짐.
- 같은 계열: `svw/lvw/dvw`, `svi/svb`, `svmin/svmax` 등.

### A-3. 화상 키보드: `interactive-widget` (viewport meta)

- `resizes-visual`(기본): 시각 뷰포트만 줄어듦, 레이아웃은 그대로.
- `resizes-content`: 레이아웃 뷰포트가 줄어듦 → 초기 컨테이닝 블록과 **뷰포트 단위 값도 바뀜**. 하단 고정 버튼을 키보드 위로 올리고 싶을 때.
- `overlays-content`: 둘 다 안 줄어듦, 키보드가 위에 덮음(이때 `env(keyboard-inset-*)`와 같이 쓰는 구성이 일반적이나 조합 예는 확인하지 못함).
- 참고: 같은 viewport meta 페이지에 `maximum-scale`, `minimum-scale`, `user-scalable`은 **iOS 10 이상에서 기본적으로 무시된다**고 적혀 있음 → 확대 금지로 입력창 확대를 막는 방법은 신뢰할 수 없고 접근성에도 나쁨.

### A-4. `touch-action`

- **Baseline 널리 사용 가능(2019년 9월부터)**.
- 값: `auto` / `none` / `manipulation`(이동·핀치 확대는 허용, 더블탭 확대 같은 비표준 제스처는 끔 → 탭 후 click 지연을 없애는 효과) / `pan-x`, `pan-y`, `pan-left/right/up/down` / `pinch-zoom`.
- 제스처가 시작될 때 요소와 조상 요소들의 값을 교집합으로 계산. 시작 후 바꿔도 진행 중인 제스처에는 영향 없음.
- **접근성 경고**: `touch-action: none`은 확대를 막아 저시력 사용자가 못 읽게 될 수 있음. 캔버스·슬라이더 손잡이처럼 꼭 필요한 곳에만.

### A-5. `-webkit-tap-highlight-color`

- **비표준** 속성. 링크를 탭하는 동안 덮이는 하이라이트 색. 초깃값 `black`(실제로는 반투명하게 보임 — 이 부분은 확인하지 못함).
- 키트에서 `transparent`로 끄고 자체 눌림 상태(state layer 등)를 그리는 경우가 많음. 끌 경우 대체 피드백 필수.

### A-6. `overscroll-behavior`

- 스크롤 컨테이너 끝에 닿았을 때의 동작. 값: `auto` / **`chain`**(바깥으로 이어지되 바운스는 없음 — MDN에 새로 보이는 값) / `contain`(바깥으로 안 이어짐, 바운스는 있을 수 있음) / `none`(둘 다 막음).
- 쓰임: 모달·시트 안 스크롤이 뒤 페이지로 번지는 것(scroll chaining) 막기, 브라우저 **당겨서 새로고침** 막기.
- 스크롤 컨테이너에만 적용됨. `overflow: hidden`인 요소는 항상 경계에 있는 것으로 취급.
- MDN 표시: 현재 **"Limited availability"(Baseline 아님)**. 이전에는 널리 지원됐던 속성인데 새 값(`chain`) 추가 때문에 표시가 바뀐 것으로 보이나 이유는 확인하지 못함. `contain`/`none`의 브라우저별 지원은 호환표를 따로 보지 않음.

### A-7. iOS 입력창 확대 방지(16px)

- MDN에서 근거 문서를 찾지 못함. CSS-Tricks(2021): iOS Safari는 입력창 글자 크기가 **15px 이하이면 포커스 때 화면을 확대**하고, 16px 이상이면 확대하지 않음.
- 확대 금지 meta로 막는 방법은 iOS 10+에서 무시되고 접근성에도 나쁨(위 A-3).
- → 키트 규칙: input/textarea/select 글자 크기 최소 16px(1rem).

### A-8. 입력 힌트: `inputmode` / `enterkeyhint` / `autocomplete`

- `inputmode`(**Baseline 2021년 12월부터**): 화상 키보드 종류 힌트. `none`, `text`(기본), `decimal`, `numeric`, `tel`, `search`, `email`, `url`. 검증은 하지 않으므로 값 형식이 꼭 필요하면 `type`을 맞춰 써야 함.
- `enterkeyhint`(**Baseline 널리 사용 가능**): 엔터 키 표시. `enter`, `done`, `go`, `next`, `previous`, `search`, `send`.
- `autocomplete`: 브라우저 자동 완성 토큰. 키트에서 특히 중요한 값:
  - 로그인: `username`, `current-password`, `new-password`, `one-time-code`(OTP), `webauthn`(마지막 토큰으로 붙이면 패스키 후보 표시)
  - 개인정보: `name`, `given-name`, `family-name`, `email`, `tel`, `bday`
  - 주소: `street-address`, `address-line1`, `address-line2`, `address-level1~4`, `postal-code`, `country`
  - 카드: `cc-name`, `cc-number`, `cc-exp`, `cc-csc`
  - 구역 접두어: `shipping`, `billing`, `home`, `work`, `mobile` 등
  - WCAG 3.3.7(중복 입력)·3.3.8(접근 가능한 인증)을 맞추는 데 직접 도움이 됨.

### A-9. 사용자 설정 미디어 쿼리·포커스

- `prefers-reduced-motion`(**Baseline 2020년 1월부터**): `no-preference` / `reduce`. 확대·이동 같은 큰 움직임은 전정기관 장애에 해로울 수 있다고 설명.
- `prefers-color-scheme`: 다크 모드 감지(페이지 열람, 세부 내용 옮기지 않음).
- `:focus-visible`(**Baseline 2022년 3월부터**): 브라우저가 "포커스를 보여줘야 한다"고 판단할 때만 일치 → 마우스 클릭 때는 링을 숨기고 키보드일 때만 보이게 할 수 있음.

---

## B. WCAG 2.2 핵심 성공 기준 (컴포넌트 관련)

| 번호 | 이름 | 수준 | 요점(요약) |
|---|---|---|---|
| 1.4.3 | Contrast (Minimum) | AA | 글자 대비 **4.5:1**, 큰 글자 **3:1**. 비활성 컴포넌트·장식·로고는 예외 |
| 1.4.11 | Non-text Contrast | AA | UI 컴포넌트의 경계·상태 표시, 이해에 필요한 그래픽은 인접 색과 **3:1** |
| 2.4.7 | Focus Visible | AA | 키보드로 조작 가능한 UI는 포커스 표시가 보이는 상태가 있어야 함 |
| 2.4.11 | Focus Not Obscured (Minimum) | AA, **2.2 신규** | 포커스 받은 요소가 작성자가 만든 콘텐츠(고정 헤더·하단 바·쿠키 배너 등)에 **완전히** 가려지면 안 됨 |
| 2.4.12 | Focus Not Obscured (Enhanced) | AAA, 신규 | 일부도 가려지면 안 됨 |
| 2.4.13 | Focus Appearance | AAA, 신규 | 포커스 표시 면적 ≥ 요소 둘레 2 CSS px 두께, 포커스 전후 대비 3:1 |
| 2.5.7 | Dragging Movements | AA, 신규 | 드래그로 하는 기능은 **드래그 없이 한 번의 포인터 동작**으로도 가능해야 함(정렬 목록·슬라이더·시트 크기 조절 등) |
| 2.5.8 | Target Size (Minimum) | AA, 신규 | 포인터 타깃 **최소 24×24 CSS px**. 예외: 24px 원을 그려도 이웃과 안 겹칠 만큼 떨어짐 / 같은 기능의 다른 컨트롤 존재 / 문장 안 링크 / 브라우저 기본 컨트롤 / 필수 표현. 슬라이더처럼 위치로 값을 고르는 것은 하나의 타깃으로 봄 |
| 2.5.5 | Target Size (Enhanced) | AAA | 44×44 CSS px |
| 3.3.7 | Redundant Entry | A, 신규 | 같은 과정에서 이미 입력한 정보는 자동으로 채우거나 고를 수 있게. 보안상 필요·정보가 바뀐 경우 예외 |
| 3.3.8 | Accessible Authentication (Minimum) | AA, 신규 | 인증 단계에 기억·퍼즐 같은 인지 기능 테스트를 요구하지 말 것. 대안 방법, 보조 수단(**비밀번호 관리자 허용, 붙여넣기 허용**), 사물 인식, 본인 콘텐츠 식별은 허용 |
| 2.3.3 | Animation from Interactions | AAA | 상호작용으로 생기는 움직임 애니메이션은 끌 수 있어야 함(필수 애니메이션 예외) |

키트 컴포넌트에 바로 연결되는 점:
- OTP/Pin 입력: `autocomplete="one-time-code"`, 붙여넣기 허용(3.3.8).
- 비밀번호 입력: 붙여넣기 막지 않기, `current-password`/`new-password`(3.3.8).
- 하단 고정 탭 바·토스트·스티키 헤더: 포커스 요소를 가리지 않게 `scroll-padding` 등으로 여유(2.4.11).
- 드래그 정렬·바텀시트 끌기·캐러셀: 버튼 대안 제공(2.5.7).
- 아이콘 버튼·칩 닫기 버튼: 시각 크기와 무관하게 히트 영역 ≥ 24px(가능하면 44px).
- 모션 토큰: `prefers-reduced-motion: reduce`일 때 이동·확대 애니메이션을 페이드나 즉시 전환으로(2.3.3).

## C. WAI-ARIA APG 패턴 목록 (30개)

Accordion, Alert, Alert and Message Dialogs, Breadcrumb, Button, Carousel, Checkbox, Combobox, Dialog (Modal), Disclosure (Show/Hide), Feed, Grid, Landmarks, Link, Listbox, Menu and Menubar, Menu Button, Meter, Radio Group, Slider, Slider (Multi-Thumb), Spinbutton, Switch, Table, Tabs, Toolbar, Tooltip, Tree View, Treegrid, Window Splitter

- Button 패턴 안에 **토글 버튼**(`aria-pressed`)과 메뉴 버튼 언급이 있음.
- Combobox 패턴의 예제에 **Date Picker Combobox**, **Select-Only Combobox**가 있음. Dialog (Modal) 패턴 예제에 **Date Picker Dialog**가 있음.
- APG에 없는 것: Toast(대신 Alert), Popover(대신 Disclosure·Dialog), Drawer/Sheet(Dialog로 처리), 페이지네이션, 스텝퍼, 아바타, 배지, 스켈레톤.

## 확인하지 못한 것

- MDN 콘텐츠 라이선스(이번에 라이선스 페이지를 열지 않음).
- `interactive-widget`의 브라우저별 지원 현황(특히 iOS Safari/WKWebView).
- `overscroll-behavior`가 "Limited availability"로 표시되는 정확한 이유와 `contain`/`none` 값의 iOS 지원 여부.
- `-webkit-tap-highlight-color` 기본 표시가 실제로 어떻게 보이는지(문서상 초깃값은 black).
- iOS 16px 확대 규칙의 1차 출처(Apple/WebKit 공식 문서). 현재 근거는 CSS-Tricks 2021 글뿐.
- WKWebView(앱 래핑) 고유 설정(예: 웹뷰 확대 정책, 키보드 처리)은 이번 범위에서 조사하지 않음.
- APG 각 패턴의 키보드 상호작용 세부 표(목록만 확인).
