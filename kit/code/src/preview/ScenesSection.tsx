import { useEffect, useState, type ReactNode } from "react";
import { Home, Search, ShoppingBag, User } from "lucide-react";
import { BottomNav, cn, SegmentedControl, Select, Tabs } from "@kit/index";
import { AuthScreen } from "@kit/patterns/auth";
import { CheckoutScreen } from "@kit/patterns/checkout";
import { Onboarding } from "@kit/patterns/onboarding";
import { SettingsScreen } from "@kit/patterns/settings";
import { DashboardScreen, DataListScreen, NotificationsScreen, SearchScreen, type DemoState } from "@kit/patterns/work";
import { BlockLoader, EmptyFirstUse, EmptySearch, ErrorScreen, ListSkeleton, LongTask, OfflineBanner } from "@kit/patterns/states";
import { Demo, Section } from "./App";

export type SceneId = "auth" | "checkout" | "search" | "notifications" | "list" | "dashboard" | "states" | "onboarding" | "settings";
const scenes: { value: SceneId; label: string }[] = [
  { value: "auth", label: "로그인·가입" },
  { value: "checkout", label: "결제" },
  { value: "search", label: "검색" },
  { value: "notifications", label: "알림" },
  { value: "list", label: "표·목록" },
  { value: "dashboard", label: "대시보드" },
  { value: "states", label: "로더·빈·오류" },
  { value: "onboarding", label: "온보딩" },
  { value: "settings", label: "설정" },
];

/** 휴대폰 틀: 앱 웹뷰에서 보이는 크기(390×780)로 보여 준다 */
function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    // 좁은 화면(실제 휴대폰)에서는 틀 없이 화면 전체를 쓴다
    <div className={cn("-mx-4 sm:mx-auto sm:w-[390px] sm:max-w-full sm:rounded-[2.25rem] sm:border-[10px] sm:border-gray-900 sm:bg-gray-900 sm:shadow-float-3 sm:dark:border-gray-800", className)}>
      <div className="relative bg-canvas sm:h-[780px] sm:max-h-[80dvh] sm:overflow-y-auto sm:overscroll-contain sm:rounded-[1.6rem]" data-phone>
        {children}
      </div>
    </div>
  );
}

export function ScenesSection({ initial }: { initial: SceneId }) {
  const [scene, setScene] = useState<SceneId>(scenes.some((s) => s.value === initial) ? initial : "auth");
  const [frame, setFrame] = useState<"phone" | "wide">("phone");
  const [demo, setDemo] = useState<DemoState | "flow">("flow");
  const hasStates = scene === "search" || scene === "notifications" || scene === "list" || scene === "dashboard";
  return (
    <Section id="scenes" title="상황별 구성" lead="컴포넌트를 조합한 완성 화면이에요. 휴대폰 틀은 앱 웹뷰 크기(390px), ‘넓게’는 데스크톱 웹이에요. 성공 경로 옆에 실패·취소·다시 시도 경로를 함께 두었어요.">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Tabs label="상황 고르기" items={scenes} value={scene} onChange={(v) => { setScene(v); setDemo("flow"); }} className="min-w-0 flex-1 max-md:hidden" />
          <Select label="상황" name="scene-pick" value={scene} onChange={(e) => { setScene(e.target.value as SceneId); setDemo("flow"); }} className="w-full md:hidden">
            {scenes.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
          <SegmentedControl
            label="틀"
            value={frame}
            onChange={setFrame}
            options={[
              { value: "phone", label: "휴대폰" },
              { value: "wide", label: "넓게" },
            ]}
          />
        </div>
        {hasStates && (
          <>
            {/* 좁은 화면에서는 네 칸이 들어가지 않아 고르기 상자로 바꾼다 */}
            <SegmentedControl label="보여 줄 상태" value={demo} onChange={setDemo} className="self-start max-sm:hidden" options={demoStates} />
            <Select label="보여 줄 상태" name="demo-state" value={demo} onChange={(e) => setDemo(e.target.value as DemoState | "flow")} className="w-full sm:hidden">
              {demoStates.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          </>
        )}
        {scene === "auth" && <p className="text-body-sm text-fg-muted">예시 계정의 비밀번호는 block5812예요. 다른 값을 넣으면 거절 화면을 볼 수 있어요.</p>}
        {scene === "checkout" && <p className="text-body-sm text-fg-muted">카드 번호 끝자리가 0002이면 카드사가 거절하는 경우를 볼 수 있어요.</p>}
        <div data-scene={scene} key={scene + demo}>
          {frame === "phone" ? (
            <Phone>
              <SceneBody scene={scene} phone demo={demo === "flow" ? undefined : demo} />
            </Phone>
          ) : (
            <div className="py-4">
              <SceneBody scene={scene} phone={false} demo={demo === "flow" ? undefined : demo} />
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

const demoStates: { value: DemoState | "flow"; label: string }[] = [
  { value: "flow", label: "흐름대로" },
  { value: "loading", label: "불러오는 중" },
  { value: "empty", label: "비어 있음" },
  { value: "error", label: "실패" },
];

function SceneBody({ scene, phone, demo }: { scene: SceneId; phone: boolean; demo?: DemoState }) {
  const [nav, setNav] = useState<"home" | "search" | "bag" | "me">("me");
  switch (scene) {
    case "auth":
      return (
        <div className={cn("px-5 py-10", !phone && "py-6")}>
          <AuthScreen />
        </div>
      );
    case "checkout":
      return (
        <div className="flex min-h-full flex-col">
          <div className={cn("flex-1 pt-6", phone && "px-4")}>
            <CheckoutScreen title="주문서" />
          </div>
          {/* 결제처럼 집중해야 하는 흐름에서는 아래 탭 막대를 숨긴다 */}
        </div>
      );
    case "onboarding":
      return (
        <div className="h-full px-5 py-6">
          <Onboarding onFinish={() => {}} />
        </div>
      );
    case "settings":
      return (
        <div className="flex min-h-full flex-col">
          <div className="flex-1">
            <SettingsScreen />
          </div>
          {phone && (
            <BottomNav
              value={nav}
              onChange={setNav}
              items={[
                { value: "home", label: "홈", icon: Home },
                { value: "search", label: "검색", icon: Search },
                { value: "bag", label: "장바구니", icon: ShoppingBag, badge: 2 },
                { value: "me", label: "내 정보", icon: User },
              ]}
            />
          )}
        </div>
      );
    case "search":
      return (
        <div className="px-4 py-6">
          <SearchScreen state={demo} />
        </div>
      );
    case "notifications":
      return (
        <div className="px-4 py-6">
          <NotificationsScreen state={demo} />
        </div>
      );
    case "list":
      return (
        <div className="px-4 py-6">
          <DataListScreen state={demo} />
        </div>
      );
    case "dashboard":
      return (
        <div className="px-4 py-6">
          <DashboardScreen state={demo} />
        </div>
      );
    case "states":
      return <StatesBoard phone={phone} />;
  }
}

function StatesBoard({ phone }: { phone: boolean }) {
  const [p, setP] = useState(12);
  useEffect(() => {
    const id = window.setInterval(() => setP((v) => (v >= 100 ? 8 : v + 4)), 400);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col">
      <OfflineBanner force />
      <div className={cn("gap-10 p-5 [&>*]:mb-10 [&>*]:break-inside-avoid", !phone && "md:columns-2 lg:columns-3")}>
        <Demo title="전체 화면 로더" note="400ms 안에 끝나면 아예 보이지 않아요(useDelayed)">
          <div className="grid h-48 place-items-center rounded-lg border border-border bg-surface">
            <BlockLoader label="주문 내역을 불러오는 중" />
          </div>
        </Demo>
        <Demo title="목록 스켈레톤" note="모양을 아는 목록·카드">
          <ListSkeleton rows={3} />
        </Demo>
        <Demo title="10초 넘는 작업" note="진행률·남은 시간·취소">
          <LongTask progress={p} step="사진 올리는 중" onCancel={() => setP(0)} />
        </Demo>
        <Demo title="빈 화면 · 처음">
          <div className="rounded-lg border border-border bg-surface">
            <EmptyFirstUse />
          </div>
        </Demo>
        <Demo title="빈 화면 · 검색 결과 없음">
          <div className="rounded-lg border border-border bg-surface">
            <EmptySearch query="블록 노트 A3" />
          </div>
        </Demo>
        <Demo title="오류 · 404 / 권한 없음 / 500 / 오프라인" className={cn(!phone && "md:mt-10 md:[column-span:all]")}>
          <div className={cn("grid gap-4", !phone && "md:grid-cols-2")}>
            {(["404", "403", "500", "offline"] as const).map((k) => (
              <div key={k} className="rounded-lg border border-border bg-surface">
                <ErrorScreen kind={k === "offline" ? "offline" : (Number(k) as 404 | 403 | 500)} />
              </div>
            ))}
          </div>
        </Demo>
      </div>
    </div>
  );
}
