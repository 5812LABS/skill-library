import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "../lib/cn";
import { Skeleton } from "./feedback";

/**
 * Table: 정렬·선택·불러오는 중·빈·오류 상태를 가진 표.
 * - 놓인 자리가 672px(42rem) 보다 좁으면 표 대신 카드 목록으로 바꾼다(컨테이너 쿼리. 가로 스크롤 표를 휴대폰에 내지 않는다).
 *   첫 열(title)이 카드 제목, 나머지는 "이름: 값" 줄이 된다. mobile: false 인 열은 카드에서 뺀다.
 * - 정렬은 열 머리의 버튼, 상태는 aria-sort 로 알린다.
 * - 수천 행이 넘거나 서버 정렬·필터가 필요하면 TanStack Table 로 상태를 관리하고 이 겉모습만 쓴다.
 */
export type Column<Row> = {
  key: string;
  header: string;
  /** 칸 내용. 없으면 row[key] */
  cell?: (row: Row) => ReactNode;
  /** 정렬 값. 있으면 정렬할 수 있는 열 */
  sortValue?: (row: Row) => string | number;
  align?: "start" | "end";
  /** 카드 목록(좁은 화면)에서 보일지 */
  mobile?: boolean;
  className?: string;
};

type Sort = { key: string; dir: "asc" | "desc" } | null;

export function Table<Row extends { id: string }>({
  caption,
  columns,
  rows,
  loading,
  empty,
  error,
  selectable,
  selected,
  onSelectedChange,
  onRowClick,
  className,
}: {
  /** 표 이름. 화면에 보이는 제목이 따로 있으면 그 글을 그대로 넣는다(읽어 주기용) */
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  loading?: boolean;
  empty?: ReactNode;
  error?: ReactNode;
  selectable?: boolean;
  selected?: Set<string>;
  onSelectedChange?: (next: Set<string>) => void;
  onRowClick?: (row: Row) => void;
  className?: string;
}) {
  const [sort, setSort] = useState<Sort>(null);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const v = col.sortValue;
    return [...rows].sort((a, b) => {
      const x = v(a), y = v(b);
      const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "ko");
      return sort.dir === "asc" ? r : -r;
    });
  }, [rows, columns, sort]);

  const sel = selected ?? new Set<string>();
  const allOn = rows.length > 0 && rows.every((r) => sel.has(r.id));
  const someOn = !allOn && rows.some((r) => sel.has(r.id));
  const toggle = (id: string) => {
    const next = new Set(sel);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onSelectedChange?.(next);
  };
  const toggleAll = () => onSelectedChange?.(allOn ? new Set() : new Set(rows.map((r) => r.id)));
  const content = (row: Row, c: Column<Row>) => (c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? ""));
  // 체크박스 이름(aria-label)은 글자여야 한다. cell 이 요소를 돌려줘도 원래 값(row[key])으로 이름을 짓는다
  const label = (row: Row) => String((row as Record<string, unknown>)[title.key] ?? row.id);
  const [title, ...rest] = columns;

  if (error) return <div className={className}>{error}</div>;

  // 화면 너비가 아니라 놓인 자리의 너비(컨테이너 쿼리)로 표/카드를 고른다. 42rem(672px) 보다 좁으면 카드
  return (
    <div className={cn("@container", className)}>
      {/* 넓은 자리: 표 */}
      <div className="hidden overflow-hidden rounded-lg border border-border bg-surface @2xl:block">
        <table className="w-full border-collapse text-left text-body-sm" aria-busy={loading || undefined}>
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface-sunken text-label-md text-fg-muted">
            <tr>
              {selectable && (
                <th scope="col" className="w-12 px-4 py-3">
                  <label className="hit-area inline-grid place-items-center">
                    <input
                      type="checkbox"
                      aria-label="모두 고르기"
                      checked={allOn}
                      ref={(el) => {
                        if (el) el.indeterminate = someOn;
                      }}
                      onChange={toggleAll}
                      className="relative size-4 accent-primary"
                    />
                  </label>
                </th>
              )}
              {columns.map((c) => {
                const dir = sort?.key === c.key ? sort.dir : null;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : c.sortValue ? "none" : undefined}
                    className={cn("px-4 py-2 font-semibold", c.align === "end" && "text-right", c.className)}
                  >
                    {c.sortValue ? (
                      <button
                        type="button"
                        onClick={() => setSort(dir === "asc" ? { key: c.key, dir: "desc" } : dir === "desc" ? null : { key: c.key, dir: "asc" })}
                        className={cn("hit-area -mx-2 inline-flex h-8 items-center gap-1 rounded-sm px-2 state-layer", c.align === "end" && "flex-row-reverse")}
                      >
                        {c.header}
                        {dir === "asc" ? (
                          <ArrowUp aria-hidden="true" className="size-4" />
                        ) : dir === "desc" ? (
                          <ArrowDown aria-hidden="true" className="size-4" />
                        ) : (
                          <ArrowUpDown aria-hidden="true" className="size-4 opacity-50" />
                        )}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 4 }, (_, i) => (
                  <tr key={i} className="border-t border-border">
                    {selectable && <td className="px-4 py-3.5" />}
                    {columns.map((c) => (
                      <td key={c.key} className="px-4 py-3.5">
                        <Skeleton className="h-4 w-3/4" />
                      </td>
                    ))}
                  </tr>
                ))
              : sorted.map((row) => (
                  <tr
                    key={row.id}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={cn("border-t border-border", sel.has(row.id) && "bg-primary-soft/50", onRowClick && "cursor-pointer hover:bg-surface-sunken")}
                  >
                    {selectable && (
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <label className="hit-area inline-grid place-items-center">
                          <input
                            type="checkbox"
                            aria-label={`${label(row)} 고르기`}
                            checked={sel.has(row.id)}
                            onChange={() => toggle(row.id)}
                            className="relative size-4 accent-primary"
                          />
                        </label>
                      </td>
                    )}
                    {columns.map((c, i) => (
                      <td key={c.key} className={cn("px-4 py-3 align-middle", i === 0 && "font-semibold text-fg", c.align === "end" && "text-right nums", c.className)}>
                        {content(row, c)}
                      </td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
        {!loading && rows.length === 0 && <div className="border-t border-border">{empty}</div>}
      </div>

      {/* 좁은 자리: 카드 목록 */}
      <ul className="flex flex-col gap-2 @2xl:hidden" aria-label={caption} aria-busy={loading || undefined}>
        {loading
          ? Array.from({ length: 3 }, (_, i) => (
              <li key={i} className="rounded-lg border border-border bg-surface p-4">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="mt-3 h-4 w-3/4" />
              </li>
            ))
          : sorted.map((row) => (
              <li key={row.id} className={cn("flex gap-3 rounded-lg border border-border bg-surface p-4", sel.has(row.id) && "border-primary/40 bg-primary-soft/40")}>
                {selectable && (
                  <label className="hit-area inline-grid shrink-0 place-items-center self-start">
                    <input
                      type="checkbox"
                      aria-label={`${label(row)} 고르기`}
                      checked={sel.has(row.id)}
                      onChange={() => toggle(row.id)}
                      className="relative mt-1 size-5 shrink-0 accent-primary"
                    />
                  </label>
                )}
                <div className="min-w-0 flex-1">
                  {onRowClick ? (
                    <button type="button" onClick={() => onRowClick(row)} className="text-left text-title-sm text-fg underline-offset-4 hover:underline">
                      {content(row, title)}
                    </button>
                  ) : (
                    <p className="text-title-sm text-fg">{content(row, title)}</p>
                  )}
                  <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-body-sm">
                    {rest
                      .filter((c) => c.mobile !== false)
                      .map((c) => (
                        <div key={c.key} className="contents">
                          <dt className="text-fg-muted">{c.header}</dt>
                          <dd className={cn("min-w-0 text-fg", c.align === "end" && "nums")}>{content(row, c)}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              </li>
            ))}
        {!loading && rows.length === 0 && <li>{empty}</li>}
      </ul>
    </div>
  );
}
