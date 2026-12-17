import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, X } from "lucide-react";
import { Button, IconButton, t, useMotionTier } from "@kit/index";
import { Demo, Section } from "./App";

/** Motion 예시: 목록 추가·삭제(레이아웃), 누름 반응, 펼침. 모두 움직임 등급을 따른다 */
export function MotionSection() {
  const { tier, signals } = useMotionTier();
  return (
    <Section
      id="motion"
      title="움직임 · 3D"
      lead="맨 위 제목은 GSAP SplitText, 블록 장면은 React Three Fiber 예시예요. 아래는 Motion 예시예요. 위의 ‘움직임’ 고르기로 기본·줄임·끔 차이를 볼 수 있어요."
    >
      <div className="mb-8 rounded-lg border border-border bg-surface p-4 text-body-sm">
        <p>
          지금 등급: <strong className="text-fg-heading">{tier}</strong> · 시스템 움직임 줄이기: {signals.reduced ? "켜짐" : "꺼짐"} · 데이터 절약: {signals.saveData ? "켜짐" : "꺼짐"} · 저사양 판정:{" "}
          {signals.lowEnd ? "예" : "아니요"}
        </p>
      </div>
      <div className="grid gap-12 lg:grid-cols-3">
        <ListDemo full={tier === "full"} />
        <ExpandDemo />
        <PressDemo />
      </div>
    </Section>
  );
}

function ListDemo({ full }: { full: boolean }) {
  const [items, setItems] = useState([1, 2, 3]);
  const [next, setNext] = useState(4);
  return (
    <Demo title="목록 추가·삭제" note="AnimatePresence + layout. 남은 항목이 빈자리를 메우며 옮겨 가요">
      <div className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {items.map((i) => (
            <motion.div
              key={i}
              layout={full}
              initial={{ opacity: 0, y: full ? -8 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: t.exit }}
              transition={t.snappy}
              className="flex items-center justify-between rounded-md border border-border bg-surface py-2 pl-4 pr-2"
            >
              <span className="text-body-sm">할 일 {i}</span>
              <IconButton size="sm" label={`할 일 ${i} 지우기`} icon={<X className="size-4" aria-hidden="true" />} onClick={() => setItems((s) => s.filter((x) => x !== i))} />
            </motion.div>
          ))}
        </AnimatePresence>
        <Button
          variant="soft"
          leading={<Plus className="size-4" aria-hidden="true" />}
          onClick={() => {
            setItems((s) => [next, ...s]);
            setNext((n) => n + 1);
          }}
        >
          추가
        </Button>
      </div>
    </Demo>
  );
}

function ExpandDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Demo title="펼치기" note="Motion의 height:auto 전환과 투명도로 펼쳐요">
      <div className="rounded-lg border border-border bg-surface">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-3 text-title-sm state-layer rounded-lg">
          배송은 얼마나 걸리나요?
          <motion.span animate={{ rotate: open ? 45 : 0 }} transition={t.snappy} aria-hidden="true">
            <Plus className="size-5" />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={t.smooth} className="overflow-hidden">
              <p className="px-4 pb-4 text-body-sm text-fg-muted">평일 오후 2시 전에 주문하면 그날 출발해요. 받기까지 보통 1~2일 걸려요.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Demo>
  );
}

function PressDemo() {
  const [count, setCount] = useState(0);
  return (
    <Demo title="누름 반응 · 숫자 바뀜" note="블록 버튼은 CSS 만으로 면 속으로 눌려요. 숫자는 위아래로 바뀌어요">
      <div className="flex items-center gap-4">
        <Button onClick={() => setCount((c) => c + 1)}>좋아요</Button>
        <span className="relative inline-flex h-8 min-w-12 items-center overflow-hidden text-headline-md nums text-fg-heading">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={count} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={t.snappy}>
              {count}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
    </Demo>
  );
}
