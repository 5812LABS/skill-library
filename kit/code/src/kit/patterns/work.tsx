import { useEffect, useMemo, useRef, useState } from "react";
import { BellOff, Check, ChevronRight, CreditCard, Download, EyeOff, RotateCw, X } from "lucide-react";
import { Button } from "../components/button";
import { SearchField } from "../components/form";
import { Alert, Badge, EmptyState, Skeleton } from "../components/feedback";
import { Card, Stat, Tag } from "../components/display";
import { Table, type Column } from "../components/table";
import { toast } from "../components/overlay";
import { SegmentedControl } from "../components/navigation";
import { cn } from "../lib/cn";

/**
 * 일하는 화면 네 가지: 검색 · 알림 · 표/목록 · 대시보드.
 * 모두 성공 경로 옆에 불러오는 중 · 비어 있음 · 실패 후 다시 시도를 함께 갖는다.
 * `state` 를 주면 그 상태로 고정해 보여 준다(미리보기·캡처용). 주지 않으면 흐름대로 움직인다.
 * 데이터는 예시다. 실제 앱에서는 fetch 결과로 바꾼다.
 */
export type DemoState = "loading" | "empty" | "error";

/* 예시 요청: 실패를 한 번 흉내 낼 수 있다 */
function useFakeRequest<T>(make: () => T, { failFirst = false, delay = 700, forced }: { failFirst?: boolean; delay?: number; forced?: DemoState } = {}) {
  const [state, setState] = useState<{ status: "loading" | "ok" | "error"; data?: T }>({ status: "loading" });
  const failed = useRef(false);
  const [nonce, setNonce] = useState(0);
  useEffect(() => {
    if (forced === "loading") return setState({ status: "loading" });
    if (forced === "error" && nonce === 0) return setState({ status: "error" });
    setState({ status: "loading" });
    const id = window.setTimeout(() => {
      if (failFirst && !failed.current) {
        failed.current = true;
        setState({ status: "error" });
      } else setState({ status: "ok", data: make() });
    }, delay);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nonce, forced]);
  return { ...state, retry: () => setNonce((n) => n + 1) };
}

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
const day = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return `${d.getMonth() + 1}월 ${d.getDate()}일(${"일월화수목금토"[d.getDay()]})`;
};

function RetryAlert({ title, onRetry }: { title: string; onRetry: () => void }) {
  return (
    <Alert
      live
      tone="danger"
      title={title}
      action={
        <Button size="sm" variant="secondary" leading={<RotateCw aria-hidden="true" className="size-4" />} onClick={onRetry}>
          다시 불러오기
        </Button>
      }
    >
      연결이 잠시 끊겼어요. 다시 불러와도 같으면 잠시 뒤에 시도해 주세요.
    </Alert>
  );
}

/* ========== 검색 ==========
 * - 입력을 멈추고 250ms 뒤에 찾는다(글자마다 요청하지 않음). Enter 는 바로 찾는다
 * - 최근 검색어는 지울 수 있다. 결과 수는 화면 읽기 프로그램에 알린다(aria-live)
 * - 결과 없음: 철자 확인, 더 짧은 말, 분류 풀기를 제안한다
 * - 상품 사진이 없으면 자리 채우기 그림을 넣지 않고 글자 목록으로 보여 준다 */
const catalog = [
  { id: "p1", name: "블록 노트 A5", kind: "문구", price: 6500 },
  { id: "p2", name: "블록 노트 A4 줄지", kind: "문구", price: 8900 },
  { id: "p3", name: "적층 펜꽂이", kind: "책상", price: 15000 },
  { id: "p4", name: "모듈 선반 3단", kind: "책상", price: 42000 },
  { id: "p5", name: "블록 스티커 묶음", kind: "문구", price: 3500 },
  { id: "p6", name: "케이블 정리 블록", kind: "책상", price: 9800 },
];

export function SearchScreen({ state }: { state?: DemoState }) {
  const [q, setQ] = useState(state === "empty" || state === "error" ? "블록 노트 A3" : "");
  const [debounced, setDebounced] = useState(q);
  const [kind, setKind] = useState<"all" | "문구" | "책상">("all");
  const [recent, setRecent] = useState(["블록 노트", "선반", "스티커"]);
  const [failed, setFailed] = useState(state === "error");
  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(q.trim()), 250);
    return () => window.clearTimeout(id);
  }, [q]);
  const results = useMemo(
    () => catalog.filter((p) => (kind === "all" || p.kind === kind) && (!debounced || p.name.replace(/\s/g, "").includes(debounced.replace(/\s/g, "")))),
    [debounced, kind],
  );
  const commit = (v: string) => {
    const t = v.trim();
    if (!t) return;
    setRecent((r) => [t, ...r.filter((x) => x !== t)].slice(0, 5));
  };
  const loading = state === "loading" || (q.trim() !== debounced && q.trim() !== "");

  return (
    <div className="flex flex-col gap-5">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setDebounced(q.trim());
          commit(q);
        }}
      >
        <SearchField label="상품 검색" placeholder="상품 이름으로 찾기" value={q} onValueChange={setQ} size="lg" />
      </form>
      <SegmentedControl
        label="분류"
        value={kind}
        onChange={setKind}
        options={[
          { value: "all", label: "전체" },
          { value: "문구", label: "문구" },
          { value: "책상", label: "책상" },
        ]}
      />

      {!debounced && recent.length > 0 && (
        <section aria-labelledby="recent-h">
          <div className="flex items-center justify-between">
            <h2 id="recent-h" className="text-title-sm">
              최근 검색어
            </h2>
            <Button size="sm" variant="ghost" onClick={() => setRecent([])}>
              모두 지우기
            </Button>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {recent.map((r) => (
              <li key={r} className="inline-flex items-center">
                <button type="button" onClick={() => setQ(r)} className="h-11 rounded-l-full bg-surface-sunken pl-4 pr-2 text-label-md state-layer">
                  {r}
                </button>
                <button
                  type="button"
                  aria-label={`최근 검색어 ${r} 지우기`}
                  onClick={() => setRecent((x) => x.filter((y) => y !== r))}
                  className="grid h-11 w-11 place-items-center rounded-r-full bg-surface-sunken text-fg-muted state-layer"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p aria-live="polite" className="sr-only">
        {debounced && !loading && !failed ? `‘${debounced}’ 검색 결과 ${results.length}개` : ""}
      </p>

      {failed ? (
        <RetryAlert title="검색하지 못했어요" onRetry={() => setFailed(false)} />
      ) : loading ? (
        <ul className="flex flex-col gap-4" aria-busy="true" aria-label="검색하는 중">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex justify-between gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/4" />
              </div>
              <Skeleton className="h-4 w-16" />
            </li>
          ))}
        </ul>
      ) : debounced && results.length === 0 ? (
        <EmptyState
          title={`‘${debounced}’에 맞는 결과가 없어요`}
          description="띄어쓰기나 철자를 확인하거나, 더 짧은 말로 찾아보세요."
          actions={
            kind !== "all" ? (
              <Button variant="secondary" onClick={() => setKind("all")}>
                분류 풀고 다시 찾기
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => setQ("")}>
                검색어 지우기
              </Button>
            )
          }
        />
      ) : (
        <>
          {debounced && <p className="text-body-sm text-fg-muted nums">결과 {results.length}개</p>}
          <ul className="divide-y divide-border border-y border-border">
            {results.map((p) => (
              <li key={p.id}>
                <a href="#scenes" onClick={() => commit(debounced)} className="flex min-h-16 items-center gap-3 py-3 state-layer">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-title-sm">{p.name}</span>
                    <span className="block text-body-sm text-fg-muted">{p.kind}</span>
                  </span>
                  <span className="text-label-md nums">{won(p.price)}</span>
                  <ChevronRight aria-hidden="true" className="size-5 text-fg-subtle" />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/* ========== 알림 ==========
 * - 안 읽은 알림을 위에. 읽음 표시는 하나씩 또는 모두
 * - 푸시 권한은 들어오자마자 묻지 않는다. 사용자가 무언가를 구독할 때(배송 알림 받기) 그 자리에서 묻는다
 * - 거절하면 다시 조르지 않고, 설정에서 켤 수 있는 길만 남긴다
 * - 알림에 할 일이 있으면 그 행동을 알림 안에 둔다 */
type Note = { id: string; title: string; body: string; at: string; unread: boolean; action?: string };
const seedNotes: Note[] = [
  { id: "n1", title: "주문한 상품이 출발했어요", body: "블록 노트 A5 외 2건 · 내일 도착 예정", at: "10분 전", unread: true },
  { id: "n2", title: "김하늘 님이 댓글을 남겼어요", body: "“표지 색은 이 안이 좋아요”", at: "1시간 전", unread: true },
  { id: "n3", title: "결제 카드가 곧 만료돼요", body: "12월 31일이 지나면 자동 결제가 멈춰요", at: "어제", unread: false, action: "카드 바꾸기" },
];

export function NotificationsScreen({ state }: { state?: DemoState }) {
  const [notes, setNotes] = useState(state === "empty" ? [] : seedNotes);
  const [ask, setAsk] = useState<"idle" | "asking" | "granted" | "later">(state ? "later" : "idle");
  const unread = notes.filter((n) => n.unread).length;
  const req = useFakeRequest(() => true, { delay: 500, forced: state === "empty" ? undefined : state });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-headline-md">
          알림 {unread > 0 && req.status === "ok" && <Badge tone="primary">{`${unread}개 안 읽음`}</Badge>}
        </h2>
        <Button size="sm" variant="ghost" disabled={!unread || req.status !== "ok"} onClick={() => setNotes((ns) => ns.map((n) => ({ ...n, unread: false })))}>
          모두 읽음 표시
        </Button>
      </div>

      {ask === "idle" && (
        <Card tone="sunken" className="flex flex-col gap-3 p-4">
          <p className="text-title-sm">배송 상태가 바뀌면 바로 알려 드릴까요?</p>
          <p className="text-body-sm text-fg-muted">방금 주문한 상품의 출발·도착 소식만 보내요. 설정에서 언제든 끌 수 있어요.</p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              onClick={() => {
                setAsk("asking");
                // 실제 앱: Notification.requestPermission() 또는 네이티브 권한 창. 여기서는 결과를 흉내 낸다
                window.setTimeout(() => setAsk("granted"), 600);
              }}
            >
              배송 알림 받기
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setAsk("later")}>
              나중에
            </Button>
          </div>
        </Card>
      )}
      {ask === "asking" && <p className="text-body-sm text-fg-muted">기기의 알림 허용 창에서 골라 주세요.</p>}
      {ask === "granted" && (
        <Alert live tone="success" title="배송 알림을 켰어요">
          출발과 도착 때 한 번씩 알려 드려요.
        </Alert>
      )}
      {ask === "later" && !state && (
        <p className="flex items-center gap-2 text-body-sm text-fg-muted">
          <BellOff aria-hidden="true" className="size-4" /> 알림은 설정 → 알림에서 켤 수 있어요.
        </p>
      )}

      {req.status === "error" ? (
        <RetryAlert title="알림을 불러오지 못했어요" onRetry={req.retry} />
      ) : req.status === "loading" ? (
        <div className="flex flex-col gap-4" aria-busy="true" aria-label="알림을 불러오는 중">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-2 py-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : notes.length === 0 ? (
        <EmptyState title="새 알림이 없어요" description="주문, 댓글, 결제 소식이 생기면 여기에 모여요." />
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {notes.map((n) => (
            <li key={n.id} className="flex gap-3 py-4">
              <span aria-hidden="true" className={cn("mt-2 size-2 shrink-0 rounded-full", n.unread ? "bg-primary" : "bg-transparent")} />
              <div className="min-w-0 flex-1">
                <p className={cn("text-body-md", n.unread ? "text-fg-heading" : "text-fg-muted")}>
                  {n.unread && <span className="sr-only">안 읽음 · </span>}
                  {n.title}
                </p>
                <p className="mt-0.5 text-body-sm text-fg-muted">{n.body}</p>
                <p className="mt-1 text-caption text-fg-subtle">{n.at}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {n.action && (
                    <Button size="sm" variant="secondary" leading={<CreditCard aria-hidden="true" className="size-4" />}>
                      {n.action}
                    </Button>
                  )}
                  {n.unread && (
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label={`${n.title} 읽음 표시`}
                      leading={<Check aria-hidden="true" className="size-4" />}
                      onClick={() => setNotes((ns) => ns.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}
                    >
                      읽음 표시
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label={`${n.title} 알림 지우기`}
                    leading={<X aria-hidden="true" className="size-4" />}
                    onClick={() => {
                      const before = notes;
                      setNotes((ns) => ns.filter((x) => x.id !== n.id));
                      toast("알림을 지웠어요", { action: { label: "실행 취소", onClick: () => setNotes(before) } });
                    }}
                  >
                    지우기
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ========== 표 · 목록 ==========
 * - 상태 필터(Tag, 아무것도 안 고르면 전체) · 정렬(열 머리) · 여러 행 골라 한꺼번에 처리(행동 막대)
 * - 처음 불러오기는 한 번 실패한다: 오류 자리에서 다시 시도 → 성공. 실패한 동안 필터·내려받기는 막는다
 * - 목록에서 숨기기는 실행 취소를 준다(지우기가 아니므로 위험색을 쓰지 않는다) */
type Order = { id: string; no: string; who: string; status: "결제 완료" | "배송 중" | "주문 취소"; amount: number; at: string };
const seedOrders: Order[] = [
  { id: "o1", no: "5812-1041", who: "김하늘", status: "배송 중", amount: 32500, at: "2026-12-15" },
  { id: "o2", no: "5812-1040", who: "박도윤", status: "결제 완료", amount: 42000, at: "2026-12-15" },
  { id: "o3", no: "5812-1039", who: "이서연", status: "주문 취소", amount: 6500, at: "2026-12-14" },
  { id: "o4", no: "5812-1038", who: "최민준", status: "배송 중", amount: 9800, at: "2026-12-13" },
  { id: "o5", no: "5812-1037", who: "정유나", status: "결제 완료", amount: 18300, at: "2026-12-12" },
];
const statusTone = { "결제 완료": "primary", "배송 중": "success", "주문 취소": "neutral" } as const;

export function DataListScreen({ state }: { state?: DemoState }) {
  const req = useFakeRequest(() => (state === "empty" ? [] : seedOrders), { failFirst: !state, forced: state === "empty" ? undefined : state });
  const [rows, setRows] = useState<Order[] | null>(null);
  const [filter, setFilter] = useState<Set<Order["status"]>>(new Set());
  const [picked, setPicked] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (req.status === "ok" && req.data && rows === null) setRows(req.data);
  }, [req.status, req.data, rows]);
  const ready = req.status === "ok";

  const list = (rows ?? []).filter((r) => filter.size === 0 || filter.has(r.status));
  const cols: Column<Order>[] = [
    { key: "no", header: "주문 번호", sortValue: (r) => r.no, cell: (r) => <span className="nums">{r.no}</span> },
    { key: "who", header: "주문한 분", sortValue: (r) => r.who },
    { key: "status", header: "상태", cell: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
    { key: "amount", header: "금액", align: "end", sortValue: (r) => r.amount, cell: (r) => <span className="nums">{won(r.amount)}</span> },
    { key: "at", header: "주문일", sortValue: (r) => r.at, cell: (r) => <span className="nums">{day(r.at)}</span> },
  ];
  const toggle = (s: Order["status"]) =>
    setFilter((f) => {
      const n = new Set(f);
      if (n.has(s)) n.delete(s);
      else n.add(s);
      return n;
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-headline-md">주문</h2>
        <Button
          size="sm"
          variant="secondary"
          disabled={!ready}
          leading={<Download aria-hidden="true" className="size-4" />}
          onClick={() => toast("주문 목록 파일을 만들고 있어요. 다 되면 알려 드려요")}
        >
          내려받기
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-labelledby="order-filter">
        <span id="order-filter" className="mr-1 text-label-md text-fg-muted">
          {filter.size ? "고른 상태만 보기" : "상태로 거르기"}
        </span>
        {(["결제 완료", "배송 중", "주문 취소"] as const).map((s) => (
          <Tag key={s} selected={filter.has(s)} onToggle={() => ready && toggle(s)}>
            {s}
          </Tag>
        ))}
      </div>

      {picked.size > 0 && (
        <div role="region" aria-label="고른 주문 처리" className="flex flex-wrap items-center gap-3 rounded-lg bg-primary-soft px-4 py-2 text-primary-soft-fg">
          <p className="flex-1 text-label-md nums">{picked.size}건 골랐어요</p>
          <Button size="sm" variant="ghost" onClick={() => setPicked(new Set())}>
            고르기 해제
          </Button>
          <Button
            size="sm"
            variant="secondary"
            leading={<EyeOff aria-hidden="true" className="size-4" />}
            onClick={() => {
              const before = rows;
              setRows((r) => (r ?? []).filter((x) => !picked.has(x.id)));
              const n = picked.size;
              setPicked(new Set());
              toast(`주문 ${n}건을 목록에서 숨겼어요`, { action: { label: "실행 취소", onClick: () => setRows(before) } });
            }}
          >
            목록에서 숨기기
          </Button>
        </div>
      )}

      <Table
        caption="주문"
        columns={cols}
        rows={list}
        loading={req.status === "loading"}
        selectable
        selected={picked}
        onSelectedChange={setPicked}
        error={req.status === "error" ? <RetryAlert title="주문 목록을 불러오지 못했어요" onRetry={req.retry} /> : undefined}
        empty={
          <EmptyState
            title={filter.size ? "고른 상태의 주문이 없어요" : "아직 주문이 없어요"}
            description={filter.size ? undefined : "첫 주문이 들어오면 여기에 쌓여요."}
            actions={
              filter.size ? (
                <Button variant="secondary" onClick={() => setFilter(new Set())}>
                  거르기 풀기
                </Button>
              ) : undefined
            }
          />
        }
      />
    </div>
  );
}

/* ========== 대시보드 ==========
 * - 맨 위에 숫자 3~4개만. 비교 기준(지난주 대비)을 함께 쓴다
 * - 차트는 KIT 에 넣지 않았다(dataviz 지침을 따로 따른다). 대신 실제 숫자와 "지금 할 일"을 둔다
 * - 숫자 묶음은 카드로 감싸지 않고 구분선으로 나눈다(카드 안 카드 금지)
 * - 첫 사용(데이터 없음) · 불러오는 중 · 실패를 같은 자리에서 보여 준다 */
const stats = [
  { label: "오늘 매출", value: "184,500원", delta: { value: "12%", up: true } },
  { label: "주문", value: "11건", delta: { value: "2건", up: true } },
  { label: "방문", value: "1,204", delta: { value: "4%", up: false } },
  { label: "구매 전환", value: "0.9%", delta: { value: "0.1%p", up: true } },
];

export function DashboardScreen({ state }: { state?: DemoState }) {
  const req = useFakeRequest(() => true, { delay: 600, forced: state === "empty" ? undefined : state });
  const todo = [
    { id: "t1", text: "결제 완료 주문 2건을 발송 처리해 주세요", action: "발송 처리", done: "발송 처리했어요" },
    { id: "t2", text: "재고가 3개 남은 상품이 있어요: 모듈 선반 3단", action: "재고 채우기", done: "재고를 채웠어요" },
  ];
  const [done, setDone] = useState<Set<string>>(new Set());

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-headline-md">오늘의 가게</h2>
        <p className="mt-1 text-body-sm text-fg-muted nums">12월 16일(수) 오후 2시 기준</p>
      </div>

      {state === "empty" ? (
        <EmptyState title="첫 상품을 올리면 숫자가 모여요" description="방문, 주문, 매출은 첫 주문이 들어온 다음 날부터 보여요." actions={<Button>상품 올리기</Button>} />
      ) : req.status === "error" ? (
        <RetryAlert title="오늘 숫자를 불러오지 못했어요" onRetry={req.retry} />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-y-6 border-y border-border py-5 lg:grid-cols-4 lg:divide-x lg:divide-border" aria-busy={req.status === "loading"}>
            {stats.map((s) => (
              <div key={s.label} className="px-1 lg:px-5 lg:first:pl-0">
                {req.status === "loading" ? (
                  <div className="flex flex-col gap-2">
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-6 w-3/4" />
                  </div>
                ) : (
                  <Stat label={s.label} value={s.value} delta={s.delta} />
                )}
              </div>
            ))}
          </div>
          <p className="-mt-3 text-caption text-fg-subtle">증감은 지난주 같은 요일과 비교해요.</p>

          <section aria-labelledby="todo-h">
            <h3 id="todo-h" className="text-title-md">
              지금 할 일
            </h3>
            {req.status === "loading" ? (
              <div className="mt-3 flex flex-col gap-4 border-y border-border py-4" aria-busy="true" aria-label="할 일을 불러오는 중">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : (
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {todo.map((t) => (
                <li key={t.id} className="flex flex-wrap items-center gap-3 py-3">
                  <p className={cn("min-w-0 flex-1 text-body-md", done.has(t.id) && "text-fg-muted")}>{done.has(t.id) ? t.done : t.text}</p>
                  {!done.has(t.id) && (
                    <Button size="md" variant="secondary" disabled={req.status !== "ok"} onClick={() => setDone((d) => new Set(d).add(t.id))}>
                      {t.action}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
