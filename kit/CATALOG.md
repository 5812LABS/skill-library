# 5812 UI KIT · 목록

> 이 문서가 KIT 의 차림표다. 표마다 **목적 · 변형 · 상태 · 조합 규칙 · 우선순위 · 구현**을 적었다.
> - 우선순위: **P0** 앱을 내려면 꼭 필요 · **P1** 대부분의 서비스에 필요 · **P2** 필요해질 때
> - 상태: **설계만 됨** = 규칙만 있고 코드 없음 · **코드 일부** = 예제 안에만 있음 · **코드 있음** = `code/src/kit/` 에 있고 타입 검사·빌드·캡처를 거침 · **시험으로 확인함** = 그에 더해 `npm test`(실제 브라우저 흐름 시험)가 눌러서 확인함. 시험 목록은 [code/scripts/test.mjs](code/scripts/test.mjs)
> - 360~1366px 가로 넘침 시험은 모든 상황 화면에 걸려 있다. 이 시험만으로는 '시험으로 확인함'으로 올리지 않았다.
> - 헤드리스 층: Tooltip · Popover · DropdownMenu · Combobox · Accordion 은 Base UI(@base-ui/react 1.9.0, MIT) 위에 KIT 모양을 입혔다. 나머지는 브라우저 기본 요소(`<dialog>`, `<select>`, `<details>`) 위에 직접 만들었다.
> - 다른 라이브러리와의 이름 대조 132행: [research/00-component-matrix.md](research/00-component-matrix.md). 상황별 근거 25개: [research/11-situational-patterns.md](research/11-situational-patterns.md)
> - 공통 상태 어휘: 기본 · 호버 · 누름 · 초점(키보드) · 비활성 · 진행 중(loading) · 오류 · 선택됨. 모든 컴포넌트는 `className` 을 받고, 바깥 여백을 갖지 않는다([SYSTEM.md 5장](SYSTEM.md#5-레고처럼-조합하는-규칙)).

---

## 1. 기본 요소 (CSS 유틸리티 · 훅)

| 이름 | 목적 | 변형 | 규칙 | 상태 |
|---|---|---|---|---|
| `depth-1~4` | 블록 높이(브랜드 서명). 45도 단색 면 | 2·3·5·8px | 한 화면 1~2곳. 떠 있는 층에 쓰지 않음. 오른쪽 위로 여유 공간 | 코드 있음 |
| `depth-press` | 누르면 면 속으로 들어감 | — | `depth-*` 와 같이 | 코드 있음 |
| `shadow-float-1~3` | 떠 있는 층(메뉴·대화상자·토스트) | 3단 | 블록과 섞지 않음 | 코드 있음 |
| `state-layer` | 호버·누름 덧씌움(현재 글자색 기반) | — | 채움 색 여러 벌 대신 이것 | 코드 있음 |
| `hit-area` | 보이는 크기는 작게, 누르는 범위 44px | — | 32px 이하 컨트롤에 | 코드 있음 |
| `chamfer`, `chamfer-sm` | 45도 깎은 모서리(장식) | 2단 | 그림·배지 장식만, 입력칸 금지 | 코드 있음 |
| `pt-safe`·`pb-safe`·`pb-safe-{n}`·`px-safe`·`bottom-safe` | 안전 영역 | 여백 더하기 | 위·아래 고정 요소에 필수 | 코드 있음 |
| `nums` | 고정폭 숫자 | — | 금액·시간·표의 숫자 | 코드 있음 |
| `calm:` 변형 | 움직임 줄일 때만 적용 | — | `calm:animate-none` 등 | 코드 있음 |
| `dark:` 변형 | 어두움(직접 지정 + 시스템) | — | 의미 토큰이면 거의 필요 없음 | 코드 있음 |
| `cn()` | 클래스 합치기 | — | 거짓 값 거름 | 코드 있음 |
| `useMotionTier` · `t` · `move()` | 움직임 등급·묶음 | full/lite/off | [MOTION.md](MOTION.md) | 코드 있음 |
| `useTheme` · `setTheme` | 테마 | system/light/dark | 전역 하나 | 코드 있음 |
| `useDelayed` | 짧은 기다림엔 로더를 안 보임 | 지연 ms | 400ms 기본 | 코드 있음 |
| `useOnline` | 연결 상태 | — | 오프라인 띠와 같이 | 코드 있음 |

## 2. 컴포넌트

### 2.1 행동

| 이름 | 목적 | 변형 | 상태 | 조합 규칙 | P | 상태 |
|---|---|---|---|---|---|---|
| **Button** | 행동 실행 | `variant` primary(블록) · secondary · soft · ghost · danger / `size` sm32 · md40 · lg48 · xl56 / `block` / `leading`·`trailing` | 기본·호버·누름·초점·비활성·진행 중(글자 유지 + 스피너, `aria-busy`, 다시 누름 막음) | primary 는 화면에 하나. 낱말은 동사("결제하기"). 모바일 주요 행동은 lg 이상 | P0 | 시험으로 확인함 |
| **IconButton** | 아이콘만 있는 행동 | Button 과 같음(정사각) | 같음 | `label` 필수(`aria-label`+`title`) | P0 | 코드 있음 |
| `buttonClasses()` | 링크를 버튼 모양으로 | — | — | 이동은 `<a>`, 실행은 `<button>` | P0 | 코드 있음 |
| **TextLink** | 글 안 이동 | `external`(새 창 표시 + 읽기용 "(새 창)") | 방문함·초점 | 밑줄 유지. 버튼 모양 이동은 `buttonClasses()` | P0 | 코드 있음 |
| ButtonGroup / SplitButton | 관련 행동 묶음 | — | — | 3개 넘으면 메뉴로 | P1 | 설계만 됨 |
| Toggle | 켜고 끄는 버튼 | — | `aria-pressed` | 서식 도구 등 | P1 | 설계만 됨 |
| CopyButton | 복사 | — | 복사됨(2초) | 토스트 대신 버튼 안에서 알림 | P2 | 설계만 됨 |

### 2.2 입력

| 이름 | 목적 | 변형 | 상태 | 조합 규칙 | P | 상태 |
|---|---|---|---|---|---|---|
| **Field** | 라벨·힌트·오류 뼈대 | `optional`(선택 표시) | 오류 시 `aria-invalid`·`aria-describedby` 연결 | 모든 입력은 Field 를 거친다. 라벨은 항상 보임(플레이스홀더 라벨 금지) | P0 | 시험으로 확인함 |
| **TextField** | 한 줄 입력 | `leading`·`trailing`, `type`·`inputMode`·`autoComplete` | 기본·초점·오류·비활성·읽기 전용 | 높이 lg(48), 글자 16px 이상. 오류는 원인 + 고칠 방법 | P0 | 시험으로 확인함 |
| **PasswordField** | 비밀번호 | 보기/숨기기 버튼 | 같음 | 붙여넣기 허용, `current-password`/`new-password` | P0 | 시험으로 확인함 |
| **Select** | 짧은 목록 고르기(기본 선택 상자) | — | 같음 | 모바일은 OS 선택기가 낫다 → 기본 `<select>` | P0 | 코드 있음 |
| **Checkbox** | 여러 개 고르기·동의 | `description` | 선택·미선택·비활성·오류 | 동의는 필수/선택을 글로 구분 | P0 | 코드 있음 |
| **Switch** | 즉시 적용되는 켜기/끄기 | `description` | 켜짐·꺼짐·비활성 | 저장 버튼이 필요한 설정엔 Checkbox | P0 | 코드 있음 |
| **RadioCards** | 하나 고르기(카드형) | `description`·`aside`(가격 등) | 선택됨(블록 depth-1)·비활성 | 2~5개. 더 많으면 Select. 화살표 키 이동 | P0 | 코드 있음 |
| **OtpField** | 인증 코드 | 자리수 | 입력 중·오류 | 실제로는 한 칸 입력(`one-time-code`, 자동 채움·붙여넣기), 겉모습만 칸 나눔 | P0 | 코드 있음 |
| **Textarea** | 여러 줄 | 자동 높이(`field-sizing`), `maxLength` 면 글자 수 | 같음 | Field 를 거친다. 글자 수는 힌트 자리에 | P0 | 코드 있음 |
| **SearchField** | 검색 | 크기 | 비우기 버튼, Esc 로 비움 | `type=search`, `enterkeyhint=search`, 이름표는 읽기용으로 남김 | P0 | 시험으로 확인함 |
| **Combobox** | 긴 목록에서 찾아 고르기 | 단일(문자열 목록) | 열림·결과 없음·고른 값 지우기 | Base UI 1.9.0 위에 KIT 모양. 5개 이하는 RadioCards, 20개 이하는 Select. 여러 개 고르기·서버 검색은 아직 | P0 | 시험으로 확인함 |
| Slider | 범위 값 | 단일·범위 | | 정확한 값은 숫자 입력 같이 | P1 | 설계만 됨 |
| NumberStepper | 수량 | | 최소·최대 | 장바구니 수량 | P1 | 설계만 됨 |
| DatePicker / Calendar | 날짜 | 단일·기간 | | 생년월일은 세 칸 입력이 낫다 | P1 | 설계만 됨 |
| FileUpload | 파일 올리기 | 끌어 놓기·버튼 | 올리는 중·실패·완료 | 모바일은 버튼(카메라·사진첩) | P1 | 설계만 됨 |
| TagsInput · Rating · TimePicker · ColorPicker | | | | 필요할 때 React Aria 등 | P2 | 설계만 됨 |

### 2.3 이동

| 이름 | 목적 | 변형 | 상태 | 조합 규칙 | P | 상태 |
|---|---|---|---|---|---|---|
| **Tabs** | 같은 화면 안 갈래 | 배지 | 선택됨(표시줄 미끄러짐) | 2~5개, 화살표·Home·End | P0 | 코드 있음 |
| **SegmentedControl** | 보기 방식·짧은 선택 | 2~4개 | 선택됨 | 즉시 바뀌는 선택에만(`radiogroup`) | P0 | 코드 있음 |
| **TopBar** | 화면 위 막대 | `leading`·`trailing` | 고정 | `pt-safe`, 제목 한 줄 | P0 | 코드 있음 |
| **BottomNav** | 앱 주요 갈래(웹뷰 탭 막대) | 3~5개, 배지 | 현재 위치 | `pb-safe`. 집중 흐름에서는 숨김 | P0 | 코드 있음 |
| **ListGroup · ListItem** | 설정·메뉴 목록 | `leading`·`trailing`·설명·위험 | 누름·비활성 | 묶음 제목, 이동이면 오른쪽 화살표 | P0 | 코드 있음 |
| **SkipNav** | 본문 바로가기 | 대상 id·글 | 초점 때만 보임 | AppShell 에 들어 있음 | P0 | 코드 있음 |
| **AppShell · ActionBar** | 앱 화면 뼈대(100dvh, 안전 영역, 아래 고정 행동 막대) | `top`·`bottom` | — | 집중 흐름(결제·가입)에서는 bottom 에 주요 버튼 하나만 | P0 | 코드 있음 |
| Breadcrumb · Pagination · Sidebar · Stepper | | | | 데스크톱 관리 화면·여러 단계 폼 | P1 | 설계만 됨 |
| NavigationRail · Command palette · ContextMenu | | | | | P2 | 설계만 됨 |

### 2.4 겹침 층

| 이름 | 목적 | 변형 | 상태 | 조합 규칙 | P | 상태 |
|---|---|---|---|---|---|---|
| **Dialog** | 확인·짧은 입력 | `role` dialog · alertdialog, `footer` | 열림·닫힘 | 브라우저 `<dialog>`: 초점 가둠·Esc·뒤 화면 비활성. 되돌릴 수 없는 행동은 alertdialog + 위험 버튼 | P0 | 시험으로 확인함 |
| **Sheet** | 모바일 아래 시트(행동 목록·짧은 흐름) | 높이 자동, 손잡이 | 열림·끄는 중 | 끌어 닫기 + 닫기 버튼(끌기 대체 수단). `pb-safe` | P0 | 시험으로 확인함 |
| **Toaster · toast()** | 짧은 결과 알림 | tone, 설명, 행동 버튼 | 쌓임(3개) | **오류에 쓰지 않음**(오류는 그 자리에). `aria-live=polite` | P0 | 시험으로 확인함 |
| **Tooltip · TooltipProvider** | 아이콘 버튼 이름 보충 | `side` | 열림(지연)·닫힘 | Base UI. 터치에서는 뜨지 않으니 툴팁에만 있는 정보 금지. 트리거에 같은 뜻의 `aria-label` | P0 | 코드 있음 |
| **Popover** | 누른 자리 옆 짧은 내용·작은 폼 | `side`·`align` | 열림·닫힘(Esc·바깥 누름) | Base UI. 확대 기준점은 누른 버튼 쪽 | P0 | 코드 있음 |
| **DropdownMenu** | 버튼 하나에 딸린 행동 목록 | 아이콘·단축키·위험·구분선 | 강조(화살표)·비활성 | Base UI. 위험 행동은 맨 아래 구분선 뒤. 휴대폰에서 5개 넘으면 Sheet | P0 | 시험으로 확인함 |
| **ResponsiveSheet** | 같은 내용을 넓으면 대화상자, 좁으면 아래 시트로 | 48rem 기준 | 열린 동안 모양 고정 | Dialog·Sheet 를 그대로 쓴다(초점 가둠·Esc 같음) | P1 | 시험으로 확인함 |
| Drawer(옆) | 데스크톱 보조 패널 | | | | P1 | 설계만 됨 |

### 2.5 보여 주기

| 이름 | 목적 | 변형 | 상태 | 조합 규칙 | P | 상태 |
|---|---|---|---|---|---|---|
| **Card** | 내용 묶음 | `tone` plain · block(depth-3) · sunken | 누를 수 있으면 `state-layer` | block 은 화면에 하나 | P0 | 코드 있음 |
| **Badge** | 상태·개수 | tone 6가지, `dot` | | 글자로도 뜻 전달(색만 쓰지 않음) | P0 | 코드 있음 |
| **Avatar** | 사람 | 크기, 사진 없으면 첫 글자 | | 이름은 `alt` | P0 | 코드 있음 |
| **Divider** | 구분 | 글자 포함 | | | P0 | 코드 있음 |
| **Stat** | 숫자 요약 | 증감 | 오름·내림(화살표 + 글) | `nums` | P1 | 코드 있음 |
| **BrandCube** | 브랜드 기호 | 크기 | | 로고 대체가 아님(장식) | — | 코드 있음 |
| **Tag** | 필터(누름)·고른 값(지움) | `selected`·`onToggle` / `onRemove` | 선택됨(`aria-pressed`) | 지우기 버튼 이름은 "{값} 지우기" | P0 | 코드 있음 |
| **Accordion** | 접고 펼치기 | 하나만·여러 개, 제목 단계 | 열림·닫힘 | Base UI. 닫힌 내용도 찾기(Ctrl+F)로 찾게 `hiddenUntilFound`. 결제창 요약은 `<details>` 그대로 | P0 | 코드 있음 |
| **Table** | 표 | 정렬(오름→내림→없음)·여러 행 고르기·행 누름 | 빈·로딩(스켈레톤)·오류 | 놓인 자리가 672px 보다 좁으면 카드 목록(컨테이너 쿼리). 수천 행·서버 정렬은 DataTable | P0 | 시험으로 확인함 |
| DataTable | 정렬·필터·선택 | | | TanStack Table 권장 | P1 | 설계만 됨 |
| Carousel | 넘겨 보기 | | | 온보딩 구현에서 뽑아냄 | P1 | 코드 일부 |
| Chart | 차트 | | | dataviz 규칙 별도 | P2 | 설계만 됨 |
| Timeline · TreeView · Kbd · Code · Image/Lightbox | | | | | P2 | 설계만 됨 |

### 2.6 피드백

| 이름 | 목적 | 변형 | 상태 | 조합 규칙 | P | 상태 |
|---|---|---|---|---|---|---|
| **Spinner** | 짧은 기다림(2~10초) | 크기, 이름 | 움직임 off → 밝기 숨쉬기 | 1초 안이면 보이지 않음(`useDelayed`) | P0 | 코드 있음 |
| **Skeleton** | 모양을 아는 기다림 | 자유 모양 | 반짝임 / 정지 | 실제 배치와 같은 모양 | P0 | 코드 있음 |
| **Progress** | 진행률 | 값 있음·모름 | | 10초 넘으면 값 + 남은 단계 + 취소 | P0 | 코드 있음 |
| **Alert** | 화면 안 알림 | tone info·success·warning·danger, 제목·행동 | | 오류는 `role=alert` | P0 | 시험으로 확인함 |
| **EmptyState** | 빈 화면 | 그림·제목·설명·행동 | | 다음 행동 하나 제시 | P0 | 시험으로 확인함 |
| **ErrorSummary** | 폼 오류 요약 | 제목 | 나타날 때 초점 받음 | 각 줄이 그 칸으로 이동 | P0 | 시험으로 확인함 |

## 3. 패턴 (컴포넌트 몇 개를 묶은 반복 해법)

| 이름 | 무엇을 묶나 | 규칙 | P | 상태 |
|---|---|---|---|---|
| 폼 검증 흐름 | Field + ErrorSummary + 주요 버튼 | 제출 때 검증 → 요약 초점 → 칸 이동. 입력값 유지. 칸을 떠날 때는 형식만 가볍게 | P0 | 시험으로 확인함 (로그인·결제) |
| 기다림 단계 | useDelayed + Spinner/Skeleton/Progress | 1초 안: 없음 / 2~10초: 스피너 / 모양 앎: 스켈레톤 / 10초 넘음: 진행률 + 취소 | P0 | 코드 있음 |
| 버튼 안 진행 | Button `loading` | 글자 유지, 다시 누름 막기 | P0 | 시험으로 확인함 |
| 모바일 화면 뼈대 | TopBar + main + 아래 고정 행동 | `min-h-dvh`, `pb-safe-*` | P0 | 코드 있음 |
| 위험 행동 확인 | Dialog(alertdialog) | 무엇이 사라지는지 구체적으로, 버튼 낱말 = 행동 | P0 | 코드 있음 (계정 삭제) |
| 오프라인 띠 | useOnline + OfflineBanner | 위에 고정, 다시 연결되면 사라짐 | P1 | 코드 있음 |
| 테마·움직임 전환 | SegmentedControl + useTheme/useMotionTier | 설정 화면과 미리보기 머리 | P1 | 코드 있음 |
| 끌어 넘기기 | Motion drag + 이전/다음 버튼 | 끌기 대체 수단 필수 | P1 | 코드 있음 (온보딩) |

## 4. 상황별 구성

`code/src/kit/patterns/` 에 있는 것은 예시 데이터를 품고 있어 그대로 그려진다. 캡처: `code/screenshots/`.

| 상황 | 구성(블록) | 핵심 규칙(근거 11번 문서) | P | 상태 · 캡처 |
|---|---|---|---|---|
| **로그인 / 가입** | SegmentedControl(로그인·가입) + TextField(`username webauthn`) + PasswordField + ErrorSummary + 서버 거절 안내(Alert) + 패스키 버튼 + 주요 버튼 | 아이디 칸 하나로 시작, 붙여넣기 허용, 비밀번호 규칙은 미리 보임. 거절되면 어느 쪽이 틀렸는지 말하지 않고 남은 횟수와 재설정 길을 준다. 이메일은 남기고 비밀번호만 비움 | P0 | 시험으로 확인함 `AuthScreen` · 06, 07, 07b |
| **비밀번호 재설정 / OTP** | Sheet 3단계(이메일 → 코드 → 새 비밀번호) + OtpField | 한 시트 안에서 단계 전환, 코드 자동 채움(`one-time-code`), 다시 받기. 규칙(미구현): 계정 존재 여부를 드러내지 않는 문구, 다시 받기 대기 시간 | P0 | 코드 있음 `AuthScreen` 안 · 캡처 없음 |
| **결제창** | 연락처·배송(`shipping …` autocomplete) + RadioCards(결제 수단) + 카드 칸(`cc-*`, 자동 띄어쓰기) + 주문 요약(모바일 `<details>`, 데스크톱 옆 고정) + 아래 고정 결제 막대(`pb-safe-3`) | 회원가입 없이 결제, 총액을 버튼에, 아래 탭 막대 숨김, 오류 요약, 보안 안내는 결제 버튼 바로 아래. **결제사 거절**: 입력은 그대로 두고 그 자리에 원인·고칠 방법·돈이 빠지지 않았다는 사실을 알리고 초점을 옮김 → 카드만 바꿔 다시 결제 | P0 | 시험으로 확인함 `CheckoutScreen` · 08, 08b(거절), 08c, 08e(처리 중), 09 |
| **주문 완료** | 체크 그리기(Motion pathLength) + 요약 + 다음 행동 | 결제 금액·확인 메일 안내, 다음 행동(주문 상세)과 보조 행동. 주문 번호 표시는 미구현 | P0 | 시험으로 확인함 `OrderComplete`(결제 시험의 끝) · 08d |
| **로더** | BlockLoader(전체) · ListSkeleton · LongTask(진행 + 취소) · InlineLoading · 버튼 진행 | 기다림 단계 패턴 | P0 | 코드 있음 `states.tsx` · 14 |
| **빈 화면** | EmptyFirstUse(처음) · EmptySearch(결과 없음) | 처음: 무엇을 하면 채워지는지 + 행동 / 검색: 검색어 다시 보여 주고 지우기 | P0 | 코드 있음 · 14 |
| **오류 화면** | ErrorScreen 404 · 500 · offline · 403 + OfflineBanner | 무엇이 잘못됐는지 사람 말로, 할 수 있는 행동, 기술 코드는 작게 | P0 | 코드 있음 · 14 |
| **온보딩** | 3장 넘김 + 건너뛰기 + 점 표시 + 끌기 | 3장 이하, 건너뛰기 항상, 권한 요청은 여기서 하지 않음 | P1 | 시험으로 확인함 `Onboarding` · 15, 15b |
| **설정** | ListGroup + Switch + SegmentedControl(테마·움직임) + 위험 구역 + BottomNav | 즉시 적용은 Switch, 위험 행동은 맨 아래 + 확인 | P0 | 시험으로 확인함 `SettingsScreen` · 16, 16b, 16c, 16d |
| **랜딩 히어로** | 글자 분할 제목 + 3D 블록 3단(WebGL → CSS 3D → 정지 SVG) + 주요·보조 버튼 + 실제 재료 세 줄(CI 7색, 블록 높이, 설치 명령) | 인상적인 움직임은 제목 한 번. 스크롤 등장과 같은 아이콘 카드 세 장은 뺐다(지침 5장) | P1 | 코드 있음 `LandingHero` · 03, 03b, 04, 04b (끔 등급에서 3D 묶음을 받지 않는 것만 시험) |
| **검색** | SearchField + 분류(SegmentedControl) + 최근 검색어(지우기) + 결과 목록 + 결과 없음 | 입력을 멈추고 250ms 뒤 찾기, Enter 는 바로. 결과 수를 `aria-live` 로. 결과 없음: 분류 풀기·검색어 지우기 | P0 | 시험으로 확인함 `SearchScreen` · 10, 10b, 10c, 10d |
| **알림** | 알림 목록(안 읽음 위) + 모두 읽음 + 지우기(실행 취소 토스트) + 권한 묻기 카드 + 스켈레톤 + 빈 화면 | 권한은 관련 행동(배송 알림 받기) 자리에서 묻고, 거절하면 다시 조르지 않음. 실제 권한 API 는 흉내만 | P0 | 시험으로 확인함 `NotificationsScreen` · 11, 11b, 11c, 11d |
| **표 · 목록** | Table(좁으면 카드) + Tag 필터 + 여러 행 고르기 행동 막대 + 불러오기 실패·다시 불러오기 + 빈 화면 | 지우기 대신 "숨기기 + 실행 취소". Pagination 은 아직 없음 | P0 | 시험으로 확인함 `DataListScreen` · 12, 12b, 12c, 12d, 12e |
| 장바구니 | 목록 + NumberStepper + 요약 + 결제 버튼 | 삭제는 되돌리기 토스트 | P0 | 설계만 됨 |
| 여러 단계 폼 | Stepper + Field + 이전/다음 | 단계 수 표시, 이전으로 가도 값 유지 | P1 | 설계만 됨 |
| **대시보드** | Stat 4개(비교 기준 명시) + 지금 할 일 + 스켈레톤 + 처음(데이터 없음) | 차트는 넣지 않음(dataviz 규칙 따로). 숫자는 예시 값 | P1 | 시험으로 확인함 `DashboardScreen` · 13, 13b, 13c, 13d, 13e |
| 프로필 / 계정 | Avatar + ListGroup + 편집 Sheet | | P1 | 설계만 됨 |
| 랜딩 나머지 구역 | 기능 · 가격표 · 후기 · FAQ(Accordion) · CTA · 푸터 | 가격표 추천 하나만 블록 | P1 | 설계만 됨 |
| 상세 페이지 | 이미지 + 제목·가격 + 아래 고정 구매 막대 | | P1 | 설계만 됨 |
| 파일 업로드 | FileUpload + 목록 + Progress | | P1 | 설계만 됨 |
| 동의 · 약관 / 쿠키 | Checkbox(전체·필수·선택) + Sheet | 필수와 선택을 분리, 미리 체크 금지 | P1 | 설계만 됨 |
| 채팅 · 공유 · 평가 · 앱 업데이트 안내 | | | P2 | 설계만 됨 |

## 5. 다른 안과 대조해 정한 것 (통합 때)

Antigravity 안(80항목), Codex 안(목록 101항목, 대조표 247행·표제 397개)과 위 목록을 한 줄씩 맞춰 보고, 여기 없던 것만 아래에 정했다. 대조 기록: [research/12-integration-crosscheck.md](research/12-integration-crosscheck.md).

| 이름 | 어디서 | 정한 것 | 이유 | P | 상태 |
|---|---|---|---|---|---|
| ResponsiveSheet | Antigravity | 넣음 | 같은 내용을 화면 너비에 따라 대화상자·아래 시트로. 위 2.4 | P1 | 시험으로 확인함 |
| 앱 껍데기(SafeAreaShell) | Antigravity | AppShell 로 넣음 | 안전 영역을 유틸리티만이 아니라 뼈대로. 위 2.3 | P0 | 코드 있음 |
| HoldToConfirmButton(눌러서 버티기) | Antigravity | **넣지 않음** | 길게 눌러야 한다는 것을 알아채기 어렵고, 화면 읽기·스위치 사용자에게 대체 수단이 따로 필요하다. 위험 행동은 alertdialog 로 충분 | ✕ | — |
| 팀 권한(RBAC) 화면 | Antigravity·Codex | 나중에 | ListGroup + Select + Dialog 로 조합 가능. 실제 권한 모델이 정해지면 | P2 | 설계만 됨 |
| 구독 결제·요금제 변경 | Antigravity·Codex | 나중에 | 결제창 + RadioCards 조합. 해지 흐름 규칙이 필요(해지 버튼을 숨기지 않음) | P2 | 설계만 됨 |
| 편집기(긴 글 쓰기) | Codex | 넣을 것 | 자동 저장 표시, 나갈 때 경고, 저장 실패 시 이 기기에 보관 | P1 | 설계만 됨 |
| 문의 · 고객 지원 | Codex | 넣을 것 | Textarea + 파일 첨부 + 보낸 뒤 답 받는 시간 안내 | P1 | 설계만 됨 |
| 점검 중 화면 | Codex | 넣을 것 | 언제 끝나는지, 그동안 할 수 있는 것. ErrorScreen 의 한 종류 | P1 | 설계만 됨 |
| 기기 권한 안내(카메라·위치·알림) | Codex | 일부 넣음 | 알림 화면에 "행동 뒤에 묻기"를 넣었다. 카메라·위치의 거절 뒤 설정 안내는 아직 | P1 | 코드 일부 |
| 초대 · 예약 | Codex | 나중에 | | P2 | 설계만 됨 |
| List Input(여러 값 한 칸 입력) | Codex 대조표 | 나중에 | Combobox 여러 개 고르기로 풀 수 있는지 먼저 본다 | P2 | 설계만 됨 |
| Overflow List(넘치는 항목 "+3") | Codex 대조표 | 나중에 | 탭·태그가 넘칠 때 | P2 | 설계만 됨 |
| Bleed · Float · Checkmark/Radiomark · Dock 메뉴 · Snippet | Codex 대조표 | **넣지 않음** | 배치 유틸리티(Tailwind 로 충분)이거나 다른 컴포넌트의 일부이거나 데스크톱 앱 전용 | ✕ | — |

## 6. 우선순위 요약

| 단계 | 내용 | 개수 |
|---|---|---|
| **지금 있는 것** | 기본 요소 15 · 컴포넌트 42(+예제 안에만 1) · 패턴 8 · 상황 14 (위 표에서 "코드 있음"·"시험으로 확인함") | 그중 시험으로 확인함: 컴포넌트 15 · 패턴 2 · 상황 9(로그인, 결제, 주문 완료, 검색, 알림, 표·목록, 대시보드, 온보딩, 설정) |
| **P0 남은 것** | 컴포넌트 남은 P0 없음 / 상황: 장바구니 | 상황 1 |
| **P1** | Slider, NumberStepper, DatePicker, FileUpload, Breadcrumb, Pagination, Sidebar, Stepper, DataTable, Carousel(추출), Drawer / 상황: 여러 단계 폼, 프로필, 랜딩 나머지, 상세, 파일 업로드, 동의·약관, 편집기, 문의, 점검 중 | |
| **P2** | 나머지(대조표 `P2` 행, 위 5장의 P2) | |
