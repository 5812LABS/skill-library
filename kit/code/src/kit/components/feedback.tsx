import type { HTMLAttributes, ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { cn } from "../lib/cn";

/* ---------- Spinner ---------- */
/** 2초 안팎의 짧은 기다림, 버튼 안 진행 표시. 움직임을 줄이면 회전 대신 숨쉬듯 깜박인다 */
export function Spinner({ size = 20, label, className }: { size?: number; label?: string; className?: string }) {
  return (
    <span role={label ? "status" : undefined} className={cn("inline-flex shrink-0", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="animate-[k-spin_700ms_linear_infinite] calm:animate-[k-breathe_1400ms_ease-in-out_infinite]"
      >
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
        <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
      </svg>
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

/* ---------- Skeleton ---------- */
/** 자리 잡기: 모양을 아는 콘텐츠가 1초 넘게 걸릴 때. 스크린 리더에는 감싸는 영역의 aria-busy 로 알린다 */
export function Skeleton({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-sm bg-gray-100 dark:bg-gray-800",
        "bg-[linear-gradient(90deg,transparent_0%,var(--k-color-hover-layer)_50%,transparent_100%)] bg-[length:200%_100%] bg-no-repeat",
        "animate-[k-shimmer_1400ms_linear_infinite] calm:animate-none",
        className,
      )}
      {...rest}
    />
  );
}

/* ---------- Progress ---------- */
/** 진행 막대. value 가 없으면 끝을 모르는 진행 */
export function Progress({ value, label, className }: { value?: number; label: string; className?: string }) {
  const known = typeof value === "number";
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={known ? 0 : undefined}
      aria-valuemax={known ? 100 : undefined}
      aria-valuenow={known ? Math.round(value) : undefined}
      className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-primary-soft", className)}
    >
      <div
        className={cn(
          "h-full rounded-full bg-primary",
          known ? "transition-[width] duration-base ease-out" : "w-1/3 animate-[k-indeterminate_1200ms_var(--k-easing-in-out)_infinite] calm:w-full calm:animate-[k-breathe_1400ms_ease-in-out_infinite]",
        )}
        style={known ? { width: `${Math.min(100, Math.max(0, value))}%` } : undefined}
      />
    </div>
  );
}

/* ---------- Badge ---------- */
export type Tone = "neutral" | "primary" | "success" | "warning" | "danger" | "info";
const badgeTone: Record<Tone, string> = {
  neutral: "bg-gray-100 text-fg-muted dark:bg-gray-800",
  primary: "bg-primary-soft text-primary-soft-fg",
  success: "bg-success-soft text-success-text",
  warning: "bg-warning-soft text-warning-text",
  danger: "bg-danger-soft text-danger-text",
  info: "bg-info-soft text-info-text",
};
export function Badge({ tone = "neutral", children, className, dot }: { tone?: Tone; children: ReactNode; className?: string; dot?: boolean }) {
  return (
    <span className={cn("inline-flex h-6 items-center gap-1.5 rounded-sm px-2 text-label-sm nums", badgeTone[tone], className)}>
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/* ---------- Alert (화면 안 알림띠) ---------- */
const alertIcon = { info: Info, success: CheckCircle2, warning: AlertTriangle, danger: XCircle } as const;
const alertTone = {
  info: "bg-info-soft text-fg border-info/30",
  success: "bg-success-soft text-fg border-success/30",
  warning: "bg-warning-soft text-fg border-warning/40",
  danger: "bg-danger-soft text-fg border-danger/30",
} as const;
const alertIconTone = { info: "text-info-text", success: "text-success-text", warning: "text-warning-text", danger: "text-danger-text" } as const;

export function Alert({
  tone = "info",
  title,
  children,
  action,
  className,
  live,
}: {
  tone?: keyof typeof alertIcon;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
  /** 동적으로 나타나는 오류면 true: 스크린 리더가 바로 읽는다 */
  live?: boolean;
}) {
  const Icon = alertIcon[tone];
  return (
    <div
      role={live ? (tone === "danger" ? "alert" : "status") : undefined}
      className={cn("flex gap-3 rounded-lg border p-4", alertTone[tone], className)}
    >
      <Icon aria-hidden="true" className={cn("mt-0.5 size-5 shrink-0", alertIconTone[tone])} />
      <div className="min-w-0 flex-1">
        <p className="text-title-sm text-fg-heading">{title}</p>
        {children && <div className="mt-1 text-body-sm text-fg-muted">{children}</div>}
        {action && <div className="mt-3 flex gap-2">{action}</div>}
      </div>
    </div>
  );
}

/* ---------- EmptyState / 상태 화면 뼈대 ---------- */
export function EmptyState({
  art,
  title,
  description,
  actions,
  className,
}: {
  art?: ReactNode;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mx-auto flex max-w-sm flex-col items-center px-6 py-10 text-center", className)}>
      {art && <div className="mb-6">{art}</div>}
      <h2 className="text-title-lg">{title}</h2>
      {description && <p className="mt-2 text-body-sm text-fg-muted">{description}</p>}
      {actions && <div className="mt-6 flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-center">{actions}</div>}
    </section>
  );
}
