import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MotionConfig, type Transition } from "motion/react";
import { durationS, easing, spring } from "../tokens/tokens";

/**
 * 움직임 등급
 * - full: 모든 효과(스크롤 연출, 3D 회전 포함)
 * - lite: 반응·전환은 짧은 투명도 위주, 스크롤 연출·3D 애니메이션 없음(정지 화면)
 * - off : 이동·확대 없음. 색·투명도만 즉시 또는 아주 짧게
 */
export type MotionTier = "full" | "lite" | "off";
export type MotionPreference = MotionTier | "auto";

type Signals = { reduced: boolean; saveData: boolean; lowEnd: boolean };

function readSignals(): Signals {
  if (typeof window === "undefined") return { reduced: false, saveData: false, lowEnd: false };
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  const saveData = nav.connection?.saveData === true;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8; // Chromium 계열만 제공. 없으면 넉넉하다고 본다
  const lowEnd = cores <= 4 || memory <= 3;
  return { reduced, saveData, lowEnd };
}

/** 신호로 등급 정하기. 사용자 설정(움직임 줄이기)이 항상 이긴다 */
export function decideTier(s: Signals): MotionTier {
  if (s.reduced) return "off";
  if (s.saveData || s.lowEnd) return "lite";
  return "full";
}

type Ctx = { tier: MotionTier; preference: MotionPreference; setPreference: (p: MotionPreference) => void; signals: Signals };
const MotionTierContext = createContext<Ctx | null>(null);

/** 앱 맨 바깥에 한 번. <html data-motion> 을 맞추고 Motion 의 MotionConfig 도 함께 건다 */
export function MotionTierProvider({ children, storageKey = "k-motion" }: { children: ReactNode; storageKey?: string }) {
  const [signals, setSignals] = useState<Signals>(readSignals);
  const [preference, setPref] = useState<MotionPreference>(() => {
    try {
      const v = localStorage.getItem(storageKey);
      return v === "full" || v === "lite" || v === "off" ? v : "auto";
    } catch {
      return "auto";
    }
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setSignals(readSignals());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const tier: MotionTier = preference === "auto" ? decideTier(signals) : preference;

  useEffect(() => {
    const root = document.documentElement;
    if (preference === "auto") root.dataset.motion = tier;
    else root.dataset.motion = preference;
  }, [tier, preference]);

  const value = useMemo<Ctx>(
    () => ({
      tier,
      preference,
      signals,
      setPreference: (p) => {
        setPref(p);
        try {
          if (p === "auto") localStorage.removeItem(storageKey);
          else localStorage.setItem(storageKey, p);
        } catch {
          /* 저장 불가(사생활 보호 모드 등)는 무시 */
        }
      },
    }),
    [tier, preference, signals, storageKey],
  );

  return (
    <MotionTierContext.Provider value={value}>
      {/* off 면 Motion 이 transform·layout 애니메이션을 건너뛴다(투명도·색은 유지) */}
      <MotionConfig reducedMotion={tier === "full" ? "never" : "always"}>{children}</MotionConfig>
    </MotionTierContext.Provider>
  );
}

export function useMotionTier(): Ctx {
  const ctx = useContext(MotionTierContext);
  if (!ctx) {
    const signals = readSignals();
    return { tier: decideTier(signals), preference: "auto", setPreference: () => {}, signals };
  }
  return ctx;
}

/** 자주 쓰는 Motion 전환 묶음. 값은 모두 토큰에서 온다 */
export const t = {
  enter: { duration: durationS.base, ease: easing.out } satisfies Transition,
  exit: { duration: durationS.fast, ease: easing.exit } satisfies Transition,
  move: { duration: durationS.moderate, ease: easing["in-out"] } satisfies Transition,
  press: { type: "spring", ...spring.press } satisfies Transition,
  snappy: { type: "spring", ...spring.snappy } satisfies Transition,
  smooth: { type: "spring", ...spring.smooth } satisfies Transition,
  sheet: { type: "spring", ...spring.sheet } satisfies Transition,
  fade: { duration: durationS.fast, ease: easing.standard } satisfies Transition,
};

/** 등급에 따라 이동 거리를 0으로 만든다: y: move(tier, 12) */
export const move = (tier: MotionTier, px: number) => (tier === "full" ? px : 0);
