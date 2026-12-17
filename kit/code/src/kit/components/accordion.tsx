import type { ReactNode } from "react";
import { Accordion as Base } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/cn";

/**
 * Accordion: 접고 펼치는 목록(FAQ, 약관 세부, 결제 요약). 헤드리스 층은 Base UI.
 * - 기본은 하나만 열림. multiple 이면 여러 개
 * - 높이 변화는 --accordion-panel-height 로 transition(300ms in-out). 움직임 줄이기면 바로 열린다
 * - 머리글 단계(h2~h4)는 놓이는 자리에 맞게 headingLevel 로 정한다
 * - 닫힌 내용도 브라우저 찾기(Ctrl+F)로 찾을 수 있게 hiddenUntilFound
 */
export type AccordionItem = { id: string; title: ReactNode; content: ReactNode };

export function Accordion({
  items,
  multiple,
  defaultOpen,
  headingLevel = 3,
  className,
}: {
  items: AccordionItem[];
  multiple?: boolean;
  defaultOpen?: string[];
  headingLevel?: 2 | 3 | 4;
  className?: string;
}) {
  const H = `h${headingLevel}` as const;
  return (
    <Base.Root multiple={multiple} defaultValue={defaultOpen} hiddenUntilFound className={cn("divide-y divide-border border-y border-border", className)}>
      {items.map((it) => (
        <Base.Item key={it.id} value={it.id}>
          <Base.Header render={<H className="m-0" />}>
            <Base.Trigger className="group flex min-h-14 w-full items-center gap-3 py-3 text-left text-title-sm text-fg-heading outline-none focus-visible:outline-2 focus-visible:outline-ring">
              <span className="flex-1">{it.title}</span>
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-fg-muted transition-transform duration-moderate ease-in-out group-data-[panel-open]:rotate-180 calm:transition-none"
              />
            </Base.Trigger>
          </Base.Header>
          <Base.Panel
            className={cn(
              "h-[var(--accordion-panel-height)] overflow-hidden text-body-md text-fg-muted",
              "transition-[height] duration-moderate ease-in-out data-[starting-style]:h-0 data-[ending-style]:h-0 calm:transition-none",
            )}
          >
            <div className="pb-4 pr-8">{it.content}</div>
          </Base.Panel>
        </Base.Item>
      ))}
    </Base.Root>
  );
}
