import { useEffect, useState } from "react";
import { BrandCube, SegmentedControl, SkipNav, useMotionTier, type MotionTier } from "@kit/index";
import { useTheme } from "@kit/lib/theme";
import { TokensSection } from "./TokensSection";
import { ComponentsSection } from "./ComponentsSection";
import { ScenesSection, type SceneId } from "./ScenesSection";
import { MotionSection } from "./MotionSection";
import { LandingHero } from "@kit/motion/landing";

/**
 * 미리보기 페이지. 주소 매개변수로 상태를 정할 수 있다(화면 캡처용):
 *   ?theme=light|dark  ?motion=full|lite|off  ?view=all|tokens|components|scenes|motion  ?scene=auth|checkout|search|notifications|list|dashboard|states|onboarding|settings
 */
const params = new URLSearchParams(location.search);
const view = params.get("view") ?? "all";
const nav = [
  { id: "tokens", label: "토큰" },
  { id: "components", label: "컴포넌트" },
  { id: "scenes", label: "상황별 구성" },
  { id: "motion", label: "움직임·3D" },
];

export function App() {
  const [theme, setTheme] = useTheme();
  const { preference, setPreference } = useMotionTier();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const th = params.get("theme");
    if (th === "light" || th === "dark") setTheme(th);
    const m = params.get("motion");
    if (m === "full" || m === "lite" || m === "off") setPreference(m as MotionTier);
    setReady(true);
  }, []);

  const show = (id: string) => view === "all" || view === id;

  return (
    <div data-ready={ready || undefined} className="min-h-dvh">
      <SkipNav target="top" />
      <header className="relative z-header border-b border-border bg-canvas/85 pt-safe backdrop-blur-md xl:sticky xl:top-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-safe py-3">
          <a href="#top" className="hit-area flex items-center gap-2.5 rounded-sm">
            <BrandCube size={26} />
            <span className="text-title-md text-fg-heading">5812 UI KIT</span>
          </a>
          <nav aria-label="미리보기 구역" className="order-3 w-full overflow-x-auto scrollbar-none xl:order-none xl:w-auto xl:flex-1">
            <ul className="flex gap-1">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="hit-area inline-flex h-9 items-center whitespace-nowrap rounded-md px-3 text-label-md text-fg-muted state-layer hover:text-fg">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="text-label-md text-fg-muted">화면</span>
            <SegmentedControl
              label="화면 색"
              value={theme}
              onChange={setTheme}
              options={[
                { value: "system", label: "시스템" },
                { value: "light", label: "밝게" },
                { value: "dark", label: "어둡게" },
              ]}
            />
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="text-label-md text-fg-muted">움직임</span>
            <SegmentedControl<MotionTier | "auto">
              label="움직임"
              value={preference}
              onChange={setPreference}
              options={[
                { value: "auto", label: "자동" },
                { value: "full", label: "기본" },
                { value: "lite", label: "줄임" },
                { value: "off", label: "끔" },
              ]}
            />
            </span>
          </div>
        </div>
      </header>

      <main id="top" tabIndex={-1} className="focus-visible:outline-offset-[-3px]">
        {show("motion") && <LandingHero />}
        {show("tokens") && <TokensSection />}
        {show("components") && <ComponentsSection />}
        {show("scenes") && <ScenesSection initial={(params.get("scene") as SceneId) ?? "auth"} />}
        {show("motion") && <MotionSection />}
      </main>

      <footer className="border-t border-border px-safe py-10 text-center text-body-sm text-fg-muted">
        5812 LABS 제품 화면용 부품 상자 · 토큰 원본은 <code className="rounded-xs bg-surface-sunken px-1 text-caption">tokens/source/*.json</code>이에요
      </footer>
    </div>
  );
}

export function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-border">
      <div className="mx-auto max-w-6xl px-safe py-14">
        <h2 id={`${id}-h`} className="text-headline-lg">
          {title}
        </h2>
        {lead && <p className="mt-2 max-w-2xl text-body-md text-fg-muted">{lead}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function Demo({ title, note, children, className }: { title: string; note?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-title-md">{title}</h3>
      {note && <p className="mt-1 max-w-[40rem] text-body-md text-fg-muted">{note}</p>}
      <div className="mt-4">{children}</div>
    </div>
  );
}
