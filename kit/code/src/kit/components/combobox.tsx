import { useId, type ReactNode } from "react";
import { Combobox as Base } from "@base-ui/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "../lib/cn";
import { control, controlBorder } from "./form";

/**
 * Combobox: 긴 목록에서 글자를 쳐서 찾아 고른다(은행, 지역, 회사 등 수십 개 이상).
 * 5개 이하면 RadioCards, 20개 이하이고 찾을 필요가 없으면 Select 가 낫다.
 * 헤드리스 층은 Base UI: 걸러내기(한글 포함 contains), 화살표 이동, Enter 선택, Esc 닫기, ARIA 를 맡는다.
 * 라벨·힌트·오류는 KIT Field 와 같은 모양이다.
 */
export function Combobox({
  label,
  items,
  value,
  onValueChange,
  placeholder,
  hint,
  error,
  emptyText = "맞는 항목이 없어요",
  name,
  className,
}: {
  label: ReactNode;
  items: string[];
  value: string | null;
  onValueChange: (v: string | null) => void;
  placeholder?: string;
  hint?: ReactNode;
  error?: ReactNode;
  emptyText?: string;
  name?: string;
  className?: string;
}) {
  const auto = useId();
  const id = name ?? auto;
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-label-md text-fg">
        {label}
      </label>
      <Base.Root items={items} value={value} onValueChange={(v) => onValueChange((v as string | null) ?? null)}>
        <div className="relative flex items-center">
          <Base.Input
            id={id}
            name={name}
            placeholder={placeholder}
            aria-describedby={[errId, hintId].filter(Boolean).join(" ") || undefined}
            aria-invalid={error ? true : undefined}
            className={cn(control, "h-12 pl-3.5 pr-20", controlBorder(Boolean(error)))}
          />
          <div className="absolute right-1.5 flex items-center">
            {value && (
              <Base.Clear aria-label="고른 값 지우기" className="hit-area inline-flex size-9 items-center justify-center rounded-sm text-fg-muted state-layer">
                <X aria-hidden="true" className="size-4" />
              </Base.Clear>
            )}
            <Base.Trigger aria-label="목록 열기" className="hit-area inline-flex size-9 items-center justify-center rounded-sm text-fg-muted state-layer">
              <ChevronDown aria-hidden="true" className="size-5" />
            </Base.Trigger>
          </div>
        </div>
        <Base.Portal>
          <Base.Positioner sideOffset={6} collisionPadding={12} className="z-popover">
            <Base.Popup
              /* 높이 18.75rem = 위아래 여백 12px + 36px 항목 8개. 마지막 항목이 반쯤 잘려 뒤 글자와 겹쳐 보이지 않게 한다(넓은 화면) */
              className={cn(
                "max-h-[min(18.75rem,var(--available-height))] w-[var(--anchor-width)] overflow-y-auto overscroll-contain rounded-lg bg-surface-raised py-1.5 text-fg shadow-float-2",
                "origin-[var(--transform-origin)] transition-[opacity,transform] duration-fast ease-out data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 calm:data-[starting-style]:scale-100",
              )}
            >
              <Base.Empty className="px-4 py-3 text-body-sm text-fg-muted empty:hidden">{emptyText}</Base.Empty>
              <Base.List>
                {(item: string) => (
                  <Base.Item
                    key={item}
                    value={item}
                    className="mx-1.5 flex min-h-11 cursor-default select-none items-center gap-2 rounded-sm px-3 text-body-md data-[highlighted]:bg-hover-layer md:min-h-9"
                  >
                    <span className="flex-1">{item}</span>
                    <Base.ItemIndicator>
                      <Check aria-hidden="true" className="size-4 text-primary" />
                    </Base.ItemIndicator>
                  </Base.Item>
                )}
              </Base.List>
            </Base.Popup>
          </Base.Positioner>
        </Base.Portal>
      </Base.Root>
      {error ? (
        <p id={errId} className="text-body-sm text-danger-text">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-body-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
