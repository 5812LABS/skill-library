import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion, useDragControls, type PanInfo } from "motion/react";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "../lib/cn";
import { t, useMotionTier } from "../lib/motion";
import { duration } from "../tokens/tokens";
import { IconButton } from "./button";

/**
 * Dialog / Sheet 는 브라우저 기본 <dialog>.showModal() 위에 만든다.
 * 초점 가두기, Esc 닫기, 뒤 화면 비활성(inert), 맨 위 층(top layer)을 브라우저가 처리한다.
 * 콤보박스·메뉴처럼 더 복잡한 위젯은 헤드리스 층(Base UI) 위에 얹는다(SYSTEM.md 6장).
 */
function useDialog(open: boolean, onClose: () => void, closeMs: number) {
  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (open) {
      setMounted(true);
    } else if (el?.open) {
      setVisible(false);
      const id = window.setTimeout(() => {
        el.close();
        setMounted(false);
      }, closeMs);
      return () => window.clearTimeout(id);
    }
  }, [open, closeMs]);

  useEffect(() => {
    const el = ref.current;
    if (open && mounted && el && !el.open) {
      el.showModal();
      requestAnimationFrame(() => setVisible(true));
    }
  }, [open, mounted]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onCancel = (e: Event) => {
      e.preventDefault(); // 닫힘 애니메이션을 위해 직접 닫는다
      onClose();
    };
    el.addEventListener("cancel", onCancel);
    return () => el.removeEventListener("cancel", onCancel);
  }, [onClose, mounted]);

  return { ref, mounted, visible };
}

/* ---------- Dialog: 화면 가운데, 확인·짧은 폼 ---------- */
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  role = "dialog",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  /** 되돌릴 수 없는 행동 확인이면 alertdialog: 바깥을 눌러도 닫히지 않는다 */
  role?: "dialog" | "alertdialog";
}) {
  const { ref, mounted, visible } = useDialog(open, onClose, duration.fast);
  const titleId = useId();
  if (!mounted) return null;
  return (
    <dialog
      ref={ref}
      role={role}
      aria-labelledby={titleId}
      onClick={(e) => {
        if (role === "dialog" && e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "m-auto w-[min(100vw-2rem,28rem)] max-h-[min(85dvh,40rem)] overflow-visible bg-transparent p-0 text-fg",
        "backdrop:bg-scrim backdrop:transition-opacity backdrop:duration-base",
        visible ? "backdrop:opacity-100" : "backdrop:opacity-0",
      )}
    >
      <div
        className={cn(
          "flex max-h-[inherit] flex-col overflow-hidden rounded-xl bg-surface-raised shadow-float-3",
          "transition-[opacity,transform] duration-base ease-out",
          visible ? "scale-100 opacity-100" : "scale-[0.96] opacity-0 duration-fast calm:scale-100",
        )}
      >
        <header className="flex items-start gap-3 px-6 pt-6">
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-title-lg">
              {title}
            </h2>
            {description && <p className="mt-1.5 text-body-sm text-fg-muted">{description}</p>}
          </div>
          {role === "dialog" && <IconButton label="닫기" size="sm" icon={<X className="size-5" aria-hidden="true" />} onClick={onClose} className="-mr-2 -mt-1" />}
        </header>
        {children && <div className="overflow-y-auto px-6 pt-4">{children}</div>}
        {footer && <footer className="flex flex-col-reverse gap-2 px-6 pb-6 pt-6 sm:flex-row sm:justify-end">{footer}</footer>}
      </div>
    </dialog>
  );
}

/* ---------- Sheet: 아래에서 올라오는 판(모바일 주력). 끌어내려 닫기 ---------- */
export function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}) {
  const { ref, mounted, visible } = useDialog(open, onClose, duration.base);
  const { tier } = useMotionTier();
  const drag = useDragControls();
  const titleId = useId();

  const onDragEnd = (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    // 거리 또는 속도(가볍게 튕기기)로 닫는다
    if (info.offset.y > 120 || info.velocity.y > 500) onClose();
  };

  if (!mounted) return null;
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn(
        "mx-auto mb-0 mt-auto w-full max-w-lg max-h-[92dvh] overflow-visible bg-transparent p-0 text-fg",
        "backdrop:bg-scrim backdrop:transition-opacity backdrop:duration-base",
        visible ? "backdrop:opacity-100" : "backdrop:opacity-0",
      )}
    >
      <motion.div
        initial={false}
        animate={visible ? { y: 0, opacity: 1 } : { y: tier === "full" ? "100%" : 0, opacity: tier === "full" ? 1 : 0 }}
        transition={visible ? t.sheet : { duration: duration.base / 1000, ease: [0.32, 0.72, 0, 1] }}
        drag={tier === "full" ? "y" : false}
        dragListener={false}
        dragControls={drag}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.05, bottom: 0.8 }}
        onDragEnd={onDragEnd}
        className="flex max-h-[inherit] flex-col rounded-t-2xl bg-surface-raised pb-safe shadow-float-3"
      >
        {/* 손잡이: 끌기 시작점. 키보드 사용자는 Esc 또는 닫기 버튼 */}
        <div onPointerDown={(e) => drag.start(e)} className="flex touch-none cursor-grab justify-center pb-1 pt-3 active:cursor-grabbing">
          <span aria-hidden="true" className="h-1.5 w-10 rounded-full bg-gray-300 dark:bg-gray-700" />
        </div>
        <header className="flex items-start gap-3 px-5 pb-2">
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-title-lg">
              {title}
            </h2>
            {description && <p className="mt-1 text-body-sm text-fg-muted">{description}</p>}
          </div>
          <IconButton label="닫기" size="sm" icon={<X className="size-5" aria-hidden="true" />} onClick={onClose} />
        </header>
        <div className="overflow-y-auto overscroll-contain px-5 pb-4">{children}</div>
        {footer && <footer className="border-t border-border px-5 pt-3 pb-3">{footer}</footer>}
      </motion.div>
    </dialog>
  );
}

/* ---------- ResponsiveSheet: 넓은 화면은 Dialog, 좁은 화면은 아래 시트 ----------
 * 같은 내용을 태블릿·데스크톱 웹과 앱 웹뷰에 함께 낼 때 쓴다. 기준은 md(768px).
 * 열려 있는 동안 너비가 바뀌어도 열린 모양을 유지한다(닫았다 다시 열 때 바뀐다): 입력 중인 내용이 사라지지 않게. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function ResponsiveSheet(props: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}) {
  const wide = useMediaQuery("(min-width: 48rem)");
  const [shape, setShape] = useState<"dialog" | "sheet">(wide ? "dialog" : "sheet");
  useEffect(() => {
    if (!props.open) setShape(wide ? "dialog" : "sheet");
  }, [wide, props.open]);
  return shape === "dialog" ? <Dialog {...props} /> : <Sheet {...props} />;
}

/* ---------- Toast: 어디서든 toast() 로 부른다. 오류는 토스트로 알리지 않는다(Alert 사용) ---------- */
type ToastItem = { id: number; title: string; description?: string; tone: "neutral" | "success" | "info" | "danger"; action?: { label: string; onClick: () => void } };
let items: ToastItem[] = [];
let seq = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/* 자동 닫힘 타이머: 화면이 가려지면(다른 앱·탭) 멈췄다가 돌아오면 남은 시간만큼 다시 잰다 */
const timers = new Map<number, { left: number; started: number; handle?: number }>();
function arm(id: number) {
  const tm = timers.get(id);
  if (!tm || (typeof document !== "undefined" && document.hidden)) return;
  tm.started = Date.now();
  tm.handle = window.setTimeout(() => dismiss(id), tm.left);
}
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    for (const [id, tm] of timers) {
      if (document.hidden) {
        window.clearTimeout(tm.handle);
        tm.left = Math.max(1000, tm.left - (Date.now() - tm.started));
      } else arm(id);
    }
  });
}

export function toast(title: string, opts: Omit<Partial<ToastItem>, "id" | "title"> & { durationMs?: number } = {}) {
  const id = ++seq;
  const dropped = items.slice(0, -2);
  for (const d of dropped) dismissTimer(d.id);
  items = [...items.slice(-2), { id, title, tone: opts.tone ?? "neutral", description: opts.description, action: opts.action }];
  emit();
  // 행동 버튼(실행 취소 등)이 있으면 읽고 누를 시간을 더 준다
  timers.set(id, { left: opts.durationMs ?? (opts.action ? 8000 : 5000), started: Date.now() });
  arm(id);
  return id;
}
function dismissTimer(id: number) {
  window.clearTimeout(timers.get(id)?.handle);
  timers.delete(id);
}
export function dismiss(id: number) {
  dismissTimer(id);
  items = items.filter((i) => i.id !== id);
  emit();
}

const toneIcon = { neutral: null, success: CheckCircle2, info: Info, danger: XCircle } as const;

/** 앱에 한 번 둔다. 모바일은 아래(안전 영역 위), 데스크톱은 오른쪽 아래 */
export function Toaster() {
  const list = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => items,
    () => items,
  );
  const { tier } = useMotionTier();
  return (
    <div
      role="region"
      aria-label="알림"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-toast flex flex-col items-center gap-2 px-4 pb-safe-4 sm:items-end sm:px-6"
    >
      <div aria-live="polite" className="contents">
        <AnimatePresence initial={false}>
          {list.map((item) => {
            const Icon = toneIcon[item.tone];
            return (
              <motion.div
                key={item.id}
                layout={tier === "full"}
                initial={{ opacity: 0, y: tier === "full" ? 16 : 0, scale: tier === "full" ? 0.98 : 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: t.exit }}
                transition={t.snappy}
                className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg bg-surface-inverse px-4 py-3 text-fg-inverse shadow-float-2"
              >
                {Icon && <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 opacity-90" />}
                <div className="min-w-0 flex-1">
                  <p className="text-title-sm">{item.title}</p>
                  {item.description && <p className="text-body-sm opacity-80">{item.description}</p>}
                </div>
                {item.action && (
                  <button
                    type="button"
                    onClick={() => {
                      item.action?.onClick();
                      dismiss(item.id);
                    }}
                    className="-my-1 rounded-sm px-2 py-1 text-label-md underline-offset-4 hover:underline"
                  >
                    {item.action.label}
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
