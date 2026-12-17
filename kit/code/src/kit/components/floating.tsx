import type { ReactElement, ReactNode } from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { Menu } from "@base-ui/react/menu";
import { X } from "lucide-react";
import { cn } from "../lib/cn";

/**
 * 떠 있는 층: 툴팁 · 팝오버 · 드롭다운 메뉴. 헤드리스 층은 Base UI(@base-ui/react, MIT).
 * 위치 계산, 화면 끝 충돌 피하기, 키보드(화살표·Esc·Tab), 초점 되돌리기, ARIA 는 Base UI 가 맡고
 * KIT 는 모양만 입힌다. 모양 규칙:
 * - 떠 있는 층은 블록 높이(depth)가 아니라 shadow-float-2. 테두리는 두지 않는다
 * - 확대 기준점은 누른 버튼 쪽(--transform-origin). 대화상자만 가운데
 * - 열림 160ms(fast) ease-out, 닫힘은 더 짧게. 움직임 줄이기면 투명도만
 */
const popupMotion =
  "origin-[var(--transform-origin)] transition-[opacity,transform] duration-fast ease-out " +
  "data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 " +
  "data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:duration-micro " +
  "calm:data-[starting-style]:scale-100 calm:data-[ending-style]:scale-100";

/* ---------- Tooltip ----------
 * 아이콘 버튼의 이름을 마우스·키보드 사용자에게 보여 준다. 터치에서는 뜨지 않으므로
 * 툴팁에만 있는 정보를 두지 않는다(트리거에 같은 뜻의 aria-label 이 있어야 한다: IconButton 은 이미 있다). */
export const TooltipProvider = BaseTooltip.Provider;

export function Tooltip({ label, children, side = "top" }: { label: string; children: ReactElement; side?: "top" | "bottom" | "left" | "right" }) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="z-tooltip">
          <BaseTooltip.Popup className={cn("max-w-64 rounded-sm bg-surface-inverse px-2.5 py-1.5 text-label-md text-fg-inverse shadow-float-1", popupMotion)}>
            {label}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

/* ---------- Popover ----------
 * 누른 자리 옆에 짧은 내용·작은 폼을 띄운다. 길거나 중요한 결정이면 Dialog/ResponsiveSheet 를 쓴다. */
export function Popover({
  trigger,
  title,
  description,
  children,
  side = "bottom",
  align = "center",
  className,
}: {
  trigger: ReactElement;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  className?: string;
}) {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner side={side} align={align} sideOffset={8} collisionPadding={12} className="z-popover">
          <BasePopover.Popup
            className={cn(
              "w-[min(20rem,var(--available-width))] rounded-lg bg-surface-raised p-4 text-fg shadow-float-2",
              popupMotion,
              className,
            )}
          >
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <BasePopover.Title className="text-title-sm">{title}</BasePopover.Title>
                {description && <BasePopover.Description className="mt-1 text-body-sm text-fg-muted">{description}</BasePopover.Description>}
              </div>
              <BasePopover.Close aria-label="닫기" className="hit-area -mr-2 -mt-2 inline-flex size-9 items-center justify-center rounded-sm text-fg-muted state-layer">
                <X aria-hidden="true" className="size-4" />
              </BasePopover.Close>
            </div>
            {children && <div className="mt-3">{children}</div>}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

/* ---------- DropdownMenu ----------
 * 버튼 하나에 딸린 행동 목록. 위험한 행동(삭제 등)은 맨 아래, 구분선 뒤, danger 로 둔다.
 * 휴대폰에서 행동이 5개를 넘거나 설명이 필요하면 Sheet(행동 목록)를 쓴다. */
export type MenuEntry =
  | { label: string; onSelect: () => void; icon?: ReactNode; danger?: boolean; disabled?: boolean; shortcut?: string }
  | "separator";

export function DropdownMenu({
  trigger,
  items,
  align = "start",
  label,
}: {
  trigger: ReactElement;
  items: MenuEntry[];
  align?: "start" | "center" | "end";
  /** 메뉴 이름(읽어 주기용). 트리거 글자와 다를 때만 */
  label?: string;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger render={trigger} />
      <Menu.Portal>
        <Menu.Positioner align={align} sideOffset={6} collisionPadding={12} className="z-popover">
          <Menu.Popup
            aria-label={label}
            className={cn("min-w-48 max-w-[var(--available-width)] rounded-lg bg-surface-raised py-1.5 text-fg shadow-float-2", popupMotion)}
          >
            {items.map((it, i) =>
              it === "separator" ? (
                <Menu.Separator key={`s${i}`} className="my-1.5 h-px bg-border" />
              ) : (
                <Menu.Item
                  key={it.label}
                  disabled={it.disabled}
                  onClick={it.onSelect}
                  className={cn(
                    "mx-1.5 flex min-h-11 cursor-default select-none items-center gap-3 rounded-sm px-3 text-body-md focus-visible:outline-offset-[-2px] md:min-h-9",
                    "data-[highlighted]:bg-hover-layer data-[disabled]:text-fg-disabled",
                    it.danger ? "text-danger-text" : "text-fg",
                  )}
                >
                  {it.icon && <span aria-hidden="true" className="flex size-5 items-center justify-center opacity-80">{it.icon}</span>}
                  <span className="flex-1">{it.label}</span>
                  {it.shortcut && <kbd className="text-caption text-fg-subtle">{it.shortcut}</kbd>}
                </Menu.Item>
              ),
            )}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
