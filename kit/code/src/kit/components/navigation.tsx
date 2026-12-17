import { useId, useRef, type ComponentType, type KeyboardEvent, type ReactNode, type SVGProps } from "react";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { cn } from "../lib/cn";
import { t, useMotionTier } from "../lib/motion";

/* ---------- 키보드 이동 공통: 좌우 화살표·Home·End (WAI-ARIA APG 탭 패턴) ---------- */
function useRoving<T extends string>(values: T[], value: T, onChange: (v: T) => void) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const onKeyDown = (e: KeyboardEvent) => {
    const i = values.indexOf(value);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % values.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + values.length) % values.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = values.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(values[next]);
    refs.current[values[next]]?.focus();
  };
  return { refs, onKeyDown };
}

/* ---------- Tabs: 같은 자리에서 내용을 바꾼다. 표시줄이 미끄러지듯 옮겨 간다 ---------- */
export type TabItem<T extends string> = { value: T; label: ReactNode; badge?: ReactNode };
export function Tabs<T extends string>({
  items,
  value,
  onChange,
  label,
  className,
}: {
  items: TabItem<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  className?: string;
}) {
  const id = useId();
  const { tier } = useMotionTier();
  const { refs, onKeyDown } = useRoving(items.map((i) => i.value), value, onChange);
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className={cn("flex gap-1 overflow-x-auto border-b border-border scrollbar-none", className)}>
      {items.map((it) => {
        const selected = it.value === value;
        return (
          <button
            key={it.value}
            ref={(el) => {
              refs.current[it.value] = el;
            }}
            role="tab"
            type="button"
            id={`${id}-tab-${it.value}`}
            aria-selected={selected}
            aria-controls={`${id}-panel-${it.value}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(it.value)}
            className={cn(
              "relative inline-flex h-11 shrink-0 items-center gap-1.5 px-3 text-label-md transition-colors duration-fast",
              selected ? "text-fg-heading" : "text-fg-muted hover:text-fg",
              "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
            )}
          >
            {it.label}
            {it.badge}
            {selected && (
              <motion.span
                layoutId={tier === "full" ? `${id}-ind` : undefined}
                transition={t.snappy}
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-px h-[3px] bg-primary"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
/** 탭 패널: Tabs 와 같은 label 묶음에서 쓴다 */
export function TabPanel({ hidden, children, className }: { hidden: boolean; children: ReactNode; className?: string }) {
  return (
    <div role="tabpanel" hidden={hidden} tabIndex={0} className={cn("focus-visible:outline-2 focus-visible:outline-ring", className)}>
      {children}
    </div>
  );
}

/* ---------- SegmentedControl: 2~5개 중 하나, 보기 방식·기간 전환 ---------- */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  className?: string;
}) {
  const id = useId();
  const { tier } = useMotionTier();
  const { refs, onKeyDown } = useRoving(options.map((o) => o.value), value, onChange);
  return (
    <div role="radiogroup" aria-label={label} onKeyDown={onKeyDown} className={cn("inline-flex rounded-md bg-surface-sunken p-1 ring-1 ring-border ring-inset", className)}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[o.value] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "hit-area relative h-9 min-w-16 flex-auto whitespace-nowrap rounded-sm px-3 text-label-md transition-colors duration-fast",
              on ? "text-fg-heading" : "text-fg-muted hover:text-fg",
              "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
            )}
          >
            {on && (
              <motion.span
                layoutId={tier === "full" ? `${id}-seg` : undefined}
                transition={t.snappy}
                aria-hidden="true"
                className="absolute inset-0 rounded-sm bg-surface shadow-float-1 dark:bg-gray-800"
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- TopBar: 앱 위쪽 막대. 안전 영역 포함 ---------- */
export function TopBar({ title, leading, trailing, className }: { title: ReactNode; leading?: ReactNode; trailing?: ReactNode; className?: string }) {
  return (
    <header className={cn("sticky top-0 z-header border-b border-border bg-canvas/85 pt-safe backdrop-blur-md", className)}>
      <div className="flex h-14 items-center gap-1 px-2">
        <div className="flex min-w-10 items-center">{leading}</div>
        <h1 className="min-w-0 flex-1 truncate text-center text-title-md">{title}</h1>
        <div className="flex min-w-10 items-center justify-end">{trailing}</div>
      </div>
    </header>
  );
}

/* ---------- BottomNav: 앱 아래 탭 막대(3~5개). 안전 영역 포함 ---------- */
type Icon = ComponentType<SVGProps<SVGSVGElement>>;
export function BottomNav<T extends string>({
  items,
  value,
  onChange,
}: {
  items: { value: T; label: string; icon: Icon; badge?: number }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <nav aria-label="주 메뉴" className="sticky bottom-0 z-header border-t border-border bg-surface/90 pb-safe backdrop-blur-md">
      <ul className="flex h-14">
        {items.map(({ value: v, label, icon: I, badge }) => {
          const on = v === value;
          return (
            <li key={v} className="flex-1">
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => onChange(v)}
                className={cn(
                  "relative flex h-full w-full flex-col items-center justify-center gap-0.5 text-label-sm transition-colors duration-fast",
                  on ? "text-primary dark:text-primary" : "text-fg-muted",
                  "focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring",
                )}
              >
                <span className="relative">
                  <I aria-hidden="true" className={cn("size-6 transition-transform duration-micro", on && "scale-105 calm:scale-100")} strokeWidth={on ? 2.4 : 1.8} />
                  {badge ? (
                    <span className="absolute -right-2.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-danger px-1 text-label-sm leading-none text-danger-fg nums">
                      {badge > 99 ? "99+" : badge}
                      <span className="sr-only">개 새 알림</span>
                    </span>
                  ) : null}
                </span>
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---------- List / ListItem: 설정·메뉴 목록 ---------- */
export function ListGroup({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  const id = useId();
  return (
    <section aria-labelledby={title ? id : undefined} className={cn("flex flex-col gap-2", className)}>
      {title && (
        <h2 id={id} className="px-4 text-label-md text-fg-muted">
          {title}
        </h2>
      )}
      <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">{children}</ul>
    </section>
  );
}

export function ListItem({
  icon,
  title,
  description,
  trailing,
  onClick,
  href,
  chevron,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  trailing?: ReactNode;
  onClick?: () => void;
  href?: string;
  chevron?: boolean;
}) {
  const body = (
    <>
      {icon && <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary-soft text-primary-soft-fg">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-title-sm text-fg">{title}</span>
        {description && <span className="block text-body-sm text-fg-muted">{description}</span>}
      </span>
      {trailing}
      {chevron && <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-fg-subtle" />}
    </>
  );
  const cls = "flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left";
  return (
    <li>
      {href ? (
        <a href={href} className={cn(cls, "state-layer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring")}>
          {body}
        </a>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={cn(cls, "state-layer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring")}>
          {body}
        </button>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </li>
  );
}
