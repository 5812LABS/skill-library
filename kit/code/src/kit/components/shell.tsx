import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/* ---------- SkipNav: 키보드 사용자가 머리 막대를 건너뛰어 본문으로 간다. 초점을 받을 때만 보인다 ---------- */
export function SkipNav({ target = "main", label = "본문 바로가기" }: { target?: string; label?: string }) {
  return (
    <a
      href={`#${target}`}
      className={cn(
        "sr-only z-tooltip rounded-md bg-surface-inverse px-4 py-3 text-label-lg text-fg-inverse",
        "focus:not-sr-only focus:fixed focus:left-4 focus:top-[max(1rem,env(safe-area-inset-top))]",
      )}
    >
      {label}
    </a>
  );
}

/* ---------- AppShell: 앱 화면 뼈대 ----------
 * 웹을 감싸 앱으로 낼 때의 기본 틀. 높이는 100dvh, 안전 영역은 위·아래 막대가 책임진다.
 * - top: TopBar 같은 위 막대(TopBar 가 이미 pt-safe 를 가진다)
 * - bottom: BottomNav 또는 아래 고정 행동 막대. 막대가 없으면 본문 아래에 안전 영역 여백을 준다
 * - 결제·가입 같은 집중 흐름에서는 bottom 에 BottomNav 대신 그 흐름의 주요 버튼 하나만 둔다 */
export function AppShell({
  top,
  bottom,
  children,
  className,
  mainClassName,
  mainId = "main",
}: {
  top?: ReactNode;
  bottom?: ReactNode;
  children: ReactNode;
  className?: string;
  mainClassName?: string;
  mainId?: string;
}) {
  return (
    <div className={cn("flex min-h-dvh flex-col bg-canvas text-fg", className)}>
      <SkipNav target={mainId} />
      {top ?? <div className="pt-safe" />}
      <main id={mainId} tabIndex={-1} className={cn("flex-1 px-safe focus-visible:outline-offset-[-3px]", !bottom && "pb-safe", mainClassName)}>
        {children}
      </main>
      {bottom && <div className="sticky bottom-0 z-sticky">{bottom}</div>}
    </div>
  );
}

/** 아래 고정 행동 막대: 결제·저장처럼 흐름을 끝내는 주요 버튼 하나를 담는다 */
export function ActionBar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("border-t border-border bg-canvas px-4 pt-3 pb-safe-3 [@supports(backdrop-filter:blur(0))]:bg-canvas/90 [@supports(backdrop-filter:blur(0))]:backdrop-blur-md", className)}>
      {children}
    </div>
  );
}
