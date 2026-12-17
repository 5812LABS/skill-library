import { forwardRef, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { ExternalLink, X } from "lucide-react";
import { cn } from "../lib/cn";

/* ---------- Card ---------- */
/**
 * tone
 * - plain : 테두리만(기본). 정보 묶음
 * - block : 블록 높이(CI 입체). 한 화면에 1~2개, 브랜드·강조 카드
 * - sunken: 움푹한 면. 요약·보조 정보
 */
export function Card({
  tone = "plain",
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { tone?: "plain" | "block" | "sunken" }) {
  return (
    <div
      className={cn(
        "rounded-lg",
        tone === "plain" && "border border-border bg-surface",
        // 블록은 테두리를 두지 않는다: 면(depth)이 가장자리를 만든다. 테두리와 그림자를 겹치지 않는 규칙
        tone === "block" && "bg-surface depth-3",
        tone === "sunken" && "bg-surface-sunken",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ---------- Avatar ---------- */
export function Avatar({ name, src, size = 40, className }: { name: string; src?: string; size?: number; className?: string }) {
  const initials = name.trim().slice(0, 2);
  return (
    <span
      className={cn("inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-primary-soft font-semibold text-primary-soft-fg", className)}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {src ? <img src={src} alt={name} className="size-full object-cover" /> : <span aria-label={name}>{initials}</span>}
    </span>
  );
}

/* ---------- Divider ---------- */
export function Divider({ label, className }: { label?: string; className?: string }) {
  if (!label) return <hr className={cn("border-0 border-t border-border", className)} />;
  return (
    <div role="separator" aria-label={label} className={cn("flex items-center gap-3 text-caption text-fg-subtle", className)}>
      <span className="h-px flex-1 bg-border" />
      {label}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

/* ---------- Stat: 숫자 하나와 설명 ---------- */
export function Stat({ label, value, delta, className }: { label: string; value: ReactNode; delta?: { value: string; up: boolean }; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="text-label-md text-fg-muted">{label}</span>
      <span className="text-headline-md nums text-fg-heading">{value}</span>
      {delta && (
        <span className={cn("text-label-sm nums", delta.up ? "text-success-text" : "text-danger-text")}>
          {delta.up ? "▲" : "▼"} {delta.value}
        </span>
      )}
    </div>
  );
}

/* ---------- BrandMark: CI 로고의 조형을 단순화한 KIT 표시(로고 자체가 아니다) ---------- */
/** 정면·윗면·옆면 세 면의 색으로만 깊이를 낸 정육면체 하나. 로고 원본은 CI 파일의 SVG 를 쓴다 */
export function BrandCube({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M4 10 L10 4 L28 4 L22 10 Z" fill="var(--k-color-face-top)" />
      <path d="M22 10 L28 4 L28 22 L22 28 Z" fill="var(--k-color-face)" />
      <rect x="4" y="10" width="18" height="18" fill="var(--k-color-primary)" />
    </svg>
  );
}

/* ---------- TextLink: 글 안의 이동. 밑줄을 유지한다(색만으로 링크를 알리지 않음) ---------- */
export const TextLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { external?: boolean }>(function TextLink(
  { external, className, children, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cn(
        "rounded-xs text-link underline decoration-1 underline-offset-[3px] hover:decoration-2",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...rest}
    >
      {children}
      {external && (
        <>
          <ExternalLink aria-hidden="true" className="ml-0.5 inline size-[0.9em] -translate-y-px align-baseline" />
          <span className="sr-only">(새 창)</span>
        </>
      )}
    </a>
  );
});

/* ---------- Tag: 고를 수 있는 꼬리표(필터) 또는 지울 수 있는 값 ----------
 * - onToggle 이 있으면 누르는 버튼(aria-pressed)
 * - onRemove 가 있으면 값 + 지우기 버튼(선택한 필터 목록 등)
 * - 둘 다 없으면 읽기 전용 */
export function Tag({
  children,
  selected,
  onToggle,
  onRemove,
  className,
}: {
  children: string;
  selected?: boolean;
  onToggle?: () => void;
  onRemove?: () => void;
  className?: string;
}) {
  const base = "hit-area inline-flex h-9 items-center gap-1 rounded-full text-label-md transition-colors duration-fast";
  if (onToggle) {
    return (
      <button
        type="button"
        aria-pressed={selected}
        onClick={onToggle}
        className={cn(
          base,
          "px-3.5 hit-area",
          selected ? "bg-primary text-primary-fg" : "border border-border-control bg-surface text-fg state-layer",
          className,
        )}
      >
        {children}
      </button>
    );
  }
  return (
    <span className={cn(base, "bg-primary-soft pl-3 text-primary-soft-fg", onRemove ? "pr-1" : "pr-3", className)}>
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${children} 지우기`}
          className="inline-flex size-7 items-center justify-center rounded-full state-layer hit-area"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </span>
  );
}
