import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { Bell, Search, Truck } from "lucide-react";
import { Button } from "../components/button";
import { cn } from "../lib/cn";
import { t, useMotionTier } from "../lib/motion";

/**
 * 상황별 구성: 온보딩(처음 한 번)
 * - 3장 이하, 언제든 건너뛰기. 각 장은 한 가지 이득만 말한다
 * - 좌우로 밀어 넘기기(가벼운 튕김도 인정) + 버튼 + 키보드(←/→)
 * - 알림 권한 같은 요청은 온보딩 끝에 몰아서 묻지 않는다: 그 기능을 처음 쓸 때 묻는다
 */
type Slide = { icon: ReactNode; title: string; body: string };
const slides: Slide[] = [
  { icon: <Search className="size-9" aria-hidden="true" />, title: "찾는 물건을 바로 보여 드려요", body: "상품 이름 몇 글자만 입력해도 결과가 나와요. 최근에 찾은 말도 남겨 둬요." },
  { icon: <Truck className="size-9" aria-hidden="true" />, title: "주문한 물건이 어디쯤인지 알려 드려요", body: "출발, 도착, 결제 소식을 한곳에 모아요. 할 일이 있으면 그 자리에서 바로 처리해요." },
  { icon: <Bell className="size-9" aria-hidden="true" />, title: "중요한 소식만 알려 드려요", body: "알림은 필요한 순간에 한 번만 여쭤볼게요. 지금 켜지 않아도 돼요." },
];

export function Onboarding({ onFinish }: { onFinish?: () => void }) {
  const [[index, dir], setPage] = useState<[number, number]>([0, 0]);
  const { tier } = useMotionTier();
  const full = tier === "full";
  const go = (d: number) => {
    const n = index + d;
    if (n < 0) return;
    if (n >= slides.length) return onFinish?.();
    setPage([n, d]);
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };
  const s = slides[index];
  const last = index === slides.length - 1;

  return (
    <section
      aria-roledescription="안내 슬라이드"
      aria-label="처음 사용 안내"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="mx-auto flex h-full min-h-[34rem] w-full max-w-sm flex-col"
    >
      <div className="flex justify-end">
        <Button variant="ghost" size="sm" onClick={onFinish}>
          건너뛰기
        </Button>
      </div>

      <div className="relative flex flex-1 items-center overflow-hidden">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: full ? `${d * 40}%` : 0, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: full ? `${d * -40}%` : 0, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: t.smooth, opacity: t.fade }}
            drag={full ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={onDragEnd}
            className="flex w-full touch-pan-y flex-col items-center px-4 text-center"
            role="group"
            aria-roledescription="슬라이드"
            aria-label={`${index + 1} / ${slides.length}`}
          >
            <span className="mb-10 grid size-28 place-items-center rounded-xl bg-primary text-primary-fg depth-4">{s.icon}</span>
            <h2 className="text-headline-md">{s.title}</h2>
            <p className="mt-3 text-body-md text-fg-muted">{s.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 쪽 표시: 장식이 아니라 위치 정보라 스크린 리더에도 알린다 */}
      <div className="mb-6 mt-8 flex justify-center gap-2" aria-hidden="true">
        {slides.map((_, i) => (
          <span key={i} className={cn("h-1.5 rounded-full transition-[width,background-color] duration-base ease-out", i === index ? "w-6 bg-primary" : "w-1.5 bg-gray-300 dark:bg-gray-700")} />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {slides.length}장 중 {index + 1}장
      </p>

      <div className="flex gap-2 pb-safe">
        {index > 0 && (
          <Button variant="secondary" size="lg" onClick={() => go(-1)}>
            이전
          </Button>
        )}
        <Button size="lg" block onClick={() => go(1)}>
          {last ? "시작하기" : "다음"}
        </Button>
      </div>
    </section>
  );
}
