import { useMemo, useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { ChevronDown, CreditCard, Landmark, Lock, Smartphone } from "lucide-react";
import { Button } from "../components/button";
import { RadioCards, TextField } from "../components/form";
import { ErrorSummary, type FormError } from "../components/error-summary";
import { Alert, Badge } from "../components/feedback";
import { Card, Divider } from "../components/display";
import { cn } from "../lib/cn";
import { t, useMotionTier } from "../lib/motion";
import { easing } from "../tokens/tokens";

/**
 * 상황별 구성: 결제창
 * 규칙(research/11-situational-patterns.md 근거)
 * - 모든 비용(배송비·할인)을 처음부터 보여 주고, 결제 버튼에 최종 금액을 쓴다
 * - 카드 번호는 한 칸, type=text + inputmode=numeric, autocomplete cc-number / cc-exp / cc-csc / cc-name
 * - 카드 종류를 고르게 하지 않는다(번호로 알아낸다). 오류가 나도 입력값을 지우지 않는다
 * - 주소는 shipping 접두어(shipping postal-code …). 모바일은 결제 버튼을 화면 아래 고정 + 안전 영역
 * 실제 결제는 PG사 SDK·호스티드 필드로 한다. 이 화면은 KIT 모양과 흐름의 기준이다.
 */
type Item = { id: string; name: string; option: string; price: number; qty: number };
const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

const demoItems: Item[] = [
  { id: "a", name: "블록 노트 A5", option: "라벤더", price: 6500, qty: 2 },
  { id: "b", name: "적층 펜꽂이", option: "남색", price: 15000, qty: 1 },
  { id: "c", name: "블록 스티커 묶음", option: "입체 로고 8종", price: 3500, qty: 1 },
];

function formatCard(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
}
function formatTel(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
}
function formatExp(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

/** title: 화면 제목. 결제를 마치면 완료 화면만 남기고 제목은 숨긴다 */
export function CheckoutScreen({ items = demoItems, title }: { items?: Item[]; title?: string }) {
  const [method, setMethod] = useState("card");
  const [form, setForm] = useState({ email: "", name: "", tel: "", postal: "", addr1: "", addr2: "", cc: "", exp: "", csc: "", ccName: "" });
  const [errors, setErrors] = useState<FormError[]>([]);
  const [state, setState] = useState<"edit" | "paying" | "done">("edit");
  // 결제사 거절(한도 초과 등). 입력한 내용은 그대로 두고, 고칠 곳과 다른 방법을 알려 준다
  const [declined, setDeclined] = useState<string | null>(null);
  const declineRef = useRef<HTMLDivElement>(null);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const err = (f: string) => errors.find((e) => e.field === f)?.message;

  const sum = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal >= 50000 ? 0 : 3000;
    const discount = 2000;
    return { subtotal, shipping, discount, total: subtotal + shipping - discount };
  }, [items]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n: FormError[] = [];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) n.push({ field: "email", message: "주문 확인을 받을 이메일을 입력해 주세요" });
    if (!form.name.trim()) n.push({ field: "name", message: "받는 분 이름을 입력해 주세요" });
    if (form.tel.replace(/\D/g, "").length < 9) n.push({ field: "tel", message: "휴대폰 번호를 숫자로 입력해 주세요" });
    if (!/^\d{5}$/.test(form.postal)) n.push({ field: "postal", message: "우편번호 5자리를 입력해 주세요" });
    if (!form.addr1.trim()) n.push({ field: "addr1", message: "주소를 입력해 주세요" });
    if (method === "card") {
      if (form.cc.replace(/\s/g, "").length < 15) n.push({ field: "cc", message: "카드 번호를 확인해 주세요" });
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.exp)) n.push({ field: "exp", message: "유효기간을 월/연(MM/YY)으로 입력해 주세요" });
      if (!/^\d{3,4}$/.test(form.csc)) n.push({ field: "csc", message: "카드 뒷면 보안코드 3자리를 입력해 주세요" });
    }
    setErrors(n);
    if (n.length) return;
    setDeclined(null);
    setState("paying");
    window.setTimeout(() => {
      // 예시: 끝자리가 0002 인 시험 카드는 결제사가 거절한다
      if (method === "card" && form.cc.replace(/\s/g, "").endsWith("0002")) {
        setState("edit");
        setDeclined("카드사가 결제를 거절했어요. 한도가 남아 있는지 확인하거나 다른 카드·결제 수단으로 다시 시도해 주세요. 돈은 빠져나가지 않았어요.");
        requestAnimationFrame(() => declineRef.current?.focus());
        return;
      }
      setState("done");
    }, 1600);
  };

  if (state === "done") return <OrderComplete total={sum.total} email={form.email} />;

  const summary = (
    <Card tone="sunken" className="p-5">
      <ul className="flex flex-col gap-4">
        {items.map((i) => (
          <li key={i.id} className="flex gap-3">
            <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-md bg-primary-soft text-primary-soft-fg chamfer-sm">
              <span className="text-label-sm">{i.qty}개</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-title-sm">{i.name}</span>
              <span className="block text-body-sm text-fg-muted">
                {i.option}
              </span>
            </span>
            <span className="text-label-md nums">{won(i.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <Divider className="my-4" />
      <dl className="flex flex-col gap-2 text-body-sm">
        <div className="flex justify-between">
          <dt className="text-fg-muted">상품 금액</dt>
          <dd className="nums">{won(sum.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-fg-muted">배송비</dt>
          <dd className="nums">{sum.shipping ? won(sum.shipping) : "무료"}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="flex items-center gap-2 text-fg-muted">
            할인 <Badge tone="primary">첫 주문</Badge>
          </dt>
          <dd className="nums text-success-text">−{won(sum.discount)}</dd>
        </div>
        <div className="mt-2 flex items-baseline justify-between border-t border-border pt-3">
          <dt className="text-title-sm">총 결제 금액</dt>
          <dd className="text-headline-md nums text-fg-heading">{won(sum.total)}</dd>
        </div>
      </dl>
    </Card>
  );

  return (
    <form noValidate onSubmit={submit} className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="flex min-w-0 flex-col gap-8">
        {title && <h2 className="-mb-2 text-headline-md">{title}</h2>}
        {/* 모바일: 요약을 접어서 위에 */}
        <details className="group rounded-lg border border-border bg-surface lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between p-4 text-title-sm">
            <span>주문 요약 보기</span>
            <span className="flex items-center gap-2 nums">
              {won(sum.total)}
              <ChevronDown aria-hidden="true" className="size-5 transition-transform duration-fast group-open:rotate-180" />
            </span>
          </summary>
          <div className="px-4 pb-4">{summary}</div>
        </details>

        <ErrorSummary errors={errors} title="결제 전에 확인해 주세요" />
        {declined && (
          <div ref={declineRef} tabIndex={-1} className="rounded-lg" data-testid="pay-declined">
            <Alert tone="danger" title="결제하지 못했어요">
              {declined}
            </Alert>
          </div>
        )}

        <section className="flex flex-col gap-4" aria-labelledby="co-contact">
          <h2 id="co-contact" className="text-title-lg">
            연락처
          </h2>
          <TextField label="이메일" name="email" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={set("email")} error={err("email")} hint="주문 확인과 배송 소식을 보내요." />
        </section>

        <section className="flex flex-col gap-4" aria-labelledby="co-ship">
          <h2 id="co-ship" className="text-title-lg">
            배송지
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="받는 분" name="name" autoComplete="shipping name" value={form.name} onChange={set("name")} error={err("name")} />
            <TextField label="휴대폰" name="tel" type="tel" inputMode="tel" autoComplete="shipping tel" value={form.tel} onChange={(e) => setForm((f) => ({ ...f, tel: formatTel(e.target.value) }))} error={err("tel")} />
          </div>
          <TextField
            label="우편번호"
            name="postal"
            inputMode="numeric"
            autoComplete="shipping postal-code"
            maxLength={5}
            value={form.postal}
            onChange={set("postal")}
            error={err("postal")}
            className="sm:max-w-48"
          />
          <TextField label="주소" name="addr1" autoComplete="shipping address-line1" value={form.addr1} onChange={set("addr1")} error={err("addr1")} />
          <TextField label="상세 주소" name="addr2" optional autoComplete="shipping address-line2" value={form.addr2} onChange={set("addr2")} />
        </section>

        <section className="flex flex-col gap-4" aria-labelledby="co-pay">
          <h2 id="co-pay" className="text-title-lg">
            결제 수단
          </h2>
          <RadioCards
            legend={<span className="sr-only">결제 수단 고르기</span>}
            name="method"
            value={method}
            onChange={setMethod}
            options={[
              { value: "card", label: "신용·체크카드", aside: <CreditCard aria-hidden="true" className="size-5 text-fg-muted" /> },
              { value: "easy", label: "간편결제", description: "다음 단계에서 결제 앱이 열려요", aside: <Smartphone aria-hidden="true" className="size-5 text-fg-muted" /> },
              { value: "bank", label: "계좌이체", aside: <Landmark aria-hidden="true" className="size-5 text-fg-muted" /> },
            ]}
          />
          {method === "card" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                className="sm:col-span-2"
                label="카드 번호"
                name="cc"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="0000 0000 0000 0000"
                value={form.cc}
                onChange={(e) => setForm((f) => ({ ...f, cc: formatCard(e.target.value) }))}
                error={err("cc")}
              />
              <TextField label="유효기간" name="exp" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={form.exp} onChange={(e) => setForm((f) => ({ ...f, exp: formatExp(e.target.value) }))} error={err("exp")} />
              <TextField label="보안코드" name="csc" inputMode="numeric" autoComplete="cc-csc" maxLength={4} value={form.csc} onChange={set("csc")} error={err("csc")} hint="카드 뒷면 3자리" />
              <TextField className="sm:col-span-2" label="카드에 적힌 이름" name="ccName" optional autoComplete="cc-name" value={form.ccName} onChange={set("ccName")} />
            </div>
          )}
        </section>

        {/* 결제 버튼: 모바일은 아래 고정 + 안전 영역, 데스크톱은 흐름 안 */}
        <div className="sticky bottom-0 z-sticky -mx-4 border-t border-border bg-canvas/90 px-4 pt-3 pb-safe-3 backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
          <Button type="submit" size="xl" block loading={state === "paying"} loadingLabel="결제하는 중" loadingText="결제하는 중" leading={<Lock className="size-5" aria-hidden="true" />}>
            {won(sum.total)} 결제하기
          </Button>
        </div>
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-6 flex flex-col gap-3">
          <h2 className="text-title-lg">주문 요약</h2>
          {summary}
        </div>
      </aside>
    </form>
  );
}

/** 주문 완료: 체크 표시가 그려지고 내용이 차례로 올라온다(움직임 등급 따름) */
export function OrderComplete({ total, email }: { total: number; email: string }) {
  const { tier } = useMotionTier();
  const full = tier === "full";
  return (
    <section aria-live="polite" className="mx-auto flex max-w-sm flex-col items-center py-10 text-center">
      <span className="grid size-20 place-items-center rounded-lg bg-primary text-primary-fg depth-4">
        <svg viewBox="0 0 24 24" className="size-10" aria-hidden="true">
          <motion.path
            d="M5 12.5 L10 17.5 L19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.6}
            strokeLinecap="square"
            initial={{ pathLength: full ? 0 : 1 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: easing.out, delay: 0.15 }}
          />
        </svg>
      </span>
      <motion.div initial={{ opacity: 0, y: full ? 12 : 0 }} animate={{ opacity: 1, y: 0 }} transition={{ ...t.enter, delay: full ? 0.35 : 0 }}>
        <h2 className="mt-8 text-headline-md">주문을 마쳤어요</h2>
        <p className="mt-2 text-body-md text-fg-muted">
          <span className="nums">{won(total)}</span>을 결제했어요.
          <br />
          {email ? `${email} 주소로 확인 메일을 보냈어요.` : "확인 메일을 보냈어요."}
        </p>
        <div className={cn("mt-8 flex flex-col gap-2")}>
          <Button size="lg" block>
            주문 상세 보기
          </Button>
          <Button size="lg" variant="ghost" block>
            쇼핑 계속하기
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
