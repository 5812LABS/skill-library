import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { CloudOff, FileQuestion, Lock, RotateCw, SearchX, ServerCrash, WifiOff } from "lucide-react";
import { Button } from "../components/button";
import { Alert, EmptyState, Progress, Skeleton, Spinner } from "../components/feedback";
import { cn } from "../lib/cn";
import { useMotionTier } from "../lib/motion";
import { easing } from "../tokens/tokens";

/**
 * 상황별 구성: 로더 · 빈 화면 · 오류 화면 · 오프라인
 * 기다림 규칙(research/11 근거, NN/g 진행 표시 기준)
 * - 1초 미만: 아무것도 보이지 않는다(깜박임 방지) → useDelayed(400ms)
 * - 2~10초: 스피너, 모양을 아는 목록·카드는 스켈레톤
 * - 10초 넘게: 진행 막대 + 남은 시간·단계 안내, 취소 수단
 */

/** 늦게 보이기: 빨리 끝나면 로더를 아예 그리지 않는다 */
export function useDelayed(active: boolean, delayMs = 400) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!active) return setShown(false);
    const id = window.setTimeout(() => setShown(true), delayMs);
    return () => window.clearTimeout(id);
  }, [active, delayMs]);
  return shown;
}

/* ---------- 전체 화면 로더: 브랜드 블록이 차례로 쌓인다 ---------- */
export function BlockLoader({ label = "불러오는 중", className }: { label?: string; className?: string }) {
  const { tier } = useMotionTier();
  const cells = [0, 1, 2, 3];
  return (
    <div role="status" className={cn("flex flex-col items-center gap-5", className)}>
      <div aria-hidden="true" className="grid grid-cols-2 gap-1.5">
        {cells.map((i) => (
          <motion.span
            key={i}
            className="size-5 bg-primary depth-1"
            animate={
              tier === "full"
                ? { opacity: [0.25, 1, 1, 0.25], y: [4, 0, 0, 4] }
                : { opacity: [0.35, 1, 0.35] }
            }
            transition={{ duration: 1.4, repeat: Infinity, ease: easing["in-out"], delay: [0, 0.15, 0.45, 0.3][i] }}
          />
        ))}
      </div>
      <p className="text-label-md text-fg-muted">{label}</p>
    </div>
  );
}

/* ---------- 목록 스켈레톤 ---------- */
export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="목록 불러오는 중" className="flex flex-col divide-y divide-border rounded-lg border border-border bg-surface">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-3 p-4">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3.5 w-2/5" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- 긴 작업: 진행 막대 + 단계 + 취소 ---------- */
export function LongTask({ progress, step, onCancel }: { progress: number; step: string; onCancel: () => void }) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 rounded-lg border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-title-sm">{step}</p>
        <span className="text-label-md nums text-fg-muted">{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} label={step} />
      <div className="flex items-center justify-between">
        <p className="text-body-sm text-fg-muted">약 {Math.max(1, Math.round((100 - progress) / 10))}초 남음</p>
        <Button size="sm" variant="ghost" onClick={onCancel}>
          취소
        </Button>
      </div>
    </div>
  );
}

/* ---------- 그림 자리: 아이콘을 블록 위에 얹는다 ---------- */
function Art({ children, tone = "primary" }: { children: ReactNode; tone?: "primary" | "danger" }) {
  return (
    <span
      className={cn(
        "grid size-16 place-items-center rounded-lg depth-3",
        tone === "primary" ? "bg-primary-soft text-primary-soft-fg" : "bg-danger-soft text-danger-text",
      )}
    >
      {children}
    </span>
  );
}

/* ---------- 빈 화면 3종: 처음 / 검색 결과 없음 / 다 비움 ---------- */
export function EmptyFirstUse({
  onCreate,
  title = "아직 주문이 없어요",
  description = "첫 주문이 들어오면 처리할 일과 알림이 여기에 모여요.",
  action = "상품 올리기",
}: {
  onCreate?: () => void;
  title?: string;
  description?: string;
  action?: string;
}) {
  return (
    <EmptyState
      art={<Art><FileQuestion className="size-7" aria-hidden="true" /></Art>}
      title={title}
      description={description}
      actions={<Button onClick={onCreate}>{action}</Button>}
    />
  );
}
export function EmptySearch({ query, onClear }: { query: string; onClear?: () => void }) {
  return (
    <EmptyState
      art={<Art><SearchX className="size-7" aria-hidden="true" /></Art>}
      title={`‘${query}’에 맞는 결과가 없어요`}
      description="띄어쓰기나 철자를 확인하거나, 더 짧은 말로 찾아보세요."
      actions={
        <Button variant="secondary" onClick={onClear}>
          검색어 지우기
        </Button>
      }
    />
  );
}

/* ---------- 오류 화면: 무엇이 일어났고 무엇을 하면 되는지 ---------- */
const errorKinds = {
  404: { icon: FileQuestion, title: "페이지를 찾을 수 없어요", body: "주소가 바뀌었거나 지워진 페이지예요. 주소를 확인하거나 처음 화면으로 가 주세요.", action: "처음 화면으로" },
  500: { icon: ServerCrash, title: "잠시 문제가 생겨 열지 못했어요", body: "저희 쪽 문제예요. 잠시 뒤 다시 시도해 주세요. 계속되면 문의해 주세요.", action: "다시 시도" },
  offline: { icon: WifiOff, title: "인터넷에 연결되어 있지 않아요", body: "연결이 돌아오면 자동으로 다시 불러와요. 저장한 내용은 그대로 있어요.", action: "다시 연결 확인" },
  403: { icon: Lock, title: "볼 수 있는 권한이 없어요", body: "관리자에게 접근 권한을 요청하거나 다른 계정으로 로그인해 주세요.", action: "권한 요청하기" },
} as const;

export function ErrorScreen({ kind, onAction }: { kind: keyof typeof errorKinds; onAction?: () => void }) {
  const k = errorKinds[kind];
  const Icon = k.icon;
  const [busy, setBusy] = useState(false);
  return (
    <EmptyState
      art={
        <Art tone="danger">
          <Icon className="size-7" aria-hidden="true" />
        </Art>
      }
      title={k.title}
      description={
        <>
          {k.body}
          {typeof kind === "number" && <span className="mt-3 block text-caption text-fg-subtle nums">오류 코드 {kind}</span>}
        </>
      }
      actions={
        <Button
          loading={busy}
          leading={kind === 500 || kind === "offline" ? <RotateCw className="size-4" aria-hidden="true" /> : undefined}
          onClick={() => {
            setBusy(true);
            window.setTimeout(() => {
              setBusy(false);
              onAction?.();
            }, 900);
          }}
        >
          {k.action}
        </Button>
      }
    />
  );
}

/* ---------- 오프라인 띠: 연결이 끊기면 위에 나타난다 ---------- */
export function useOnline() {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine));
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}
export function OfflineBanner({ force }: { force?: boolean }) {
  const online = useOnline();
  if (online && !force) return null;
  return (
    <Alert live tone="warning" title="오프라인 상태예요" className="rounded-none border-x-0 border-t-0">
      <span className="inline-flex items-center gap-1.5">
        <CloudOff className="size-4" aria-hidden="true" /> 바꾼 내용은 이 기기에 두었다가 연결되면 보내요.
      </span>
    </Alert>
  );
}

/* ---------- 부분 로더: 카드 하나 안 ---------- */
export function InlineLoading({ label = "불러오는 중" }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 text-body-sm text-fg-muted">
      <Spinner size={16} />
      <span>{label}</span>
    </div>
  );
}
