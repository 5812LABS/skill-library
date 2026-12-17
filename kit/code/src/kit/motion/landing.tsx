import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { buttonClasses } from "../components/button";
import { useMotionTier } from "../lib/motion";
import { duration, easingCss } from "../tokens/tokens";
import { StaticBlocks } from "../three/static-blocks";
import { BlockCss, webglAvailable } from "../three/block-css";

gsap.registerPlugin(useGSAP, SplitText);

// 3D 는 필요할 때만 받는다(three.js 는 첫 화면 묶음에 넣지 않는다)
const BlockField = lazy(() => import("../three/block-field"));

/**
 * 3D 장면 고르기(세 단계로 낮춘다)
 * - full + WebGL 가능 → WebGL 실시간 장면(BlockField). 문맥을 잃으면 CSS 3D 로 내려간다
 * - lite, 또는 WebGL 불가 → CSS 3D(BlockCss): three.js 를 받지 않는다
 * - off → 정지 SVG(StaticBlocks)
 */
export function AdaptiveBlocks({ className }: { className?: string }) {
  const { tier } = useMotionTier();
  const [gl, setGl] = useState<boolean | null>(null);
  const [lost, setLost] = useState(false);
  useEffect(() => setGl(webglAvailable()), []);
  if (tier === "off") return <StaticBlocks className={className} />;
  if (tier === "lite" || gl === false || lost) return <BlockCss className={className} />;
  if (gl === null) return <StaticBlocks className={className} />;
  return (
    <Suspense fallback={<StaticBlocks className={className} />}>
      <BlockField animate className={className} onDegrade={() => setLost(true)} />
    </Suspense>
  );
}

/**
 * 랜딩 히어로 — 설득하는 화면. 인상적인 움직임은 제목 한 번뿐이다.
 * - 제목: GSAP SplitText 로 줄 단위 가림(mask) 뒤 단어가 차례로 올라온다. 페이지를 열 때 한 번
 * - 움직임 등급이 full 이 아니면 GSAP 을 실행하지 않는다(내용은 처음부터 보인다)
 * - 아래 세 줄은 설명 카드 대신 실제 재료(CI 색, 블록 높이 단계, 설치 명령)를 그대로 보여 준다
 */
const ciColors = [
  { name: "로고 정면", v: "--k-brand-front", hex: "#13236B" },
  { name: "로고 윗면", v: "--k-brand-top", hex: "#DFDFFF" },
  { name: "로고 옆면", v: "--k-brand-side", hex: "#BABBFF" },
  { name: "LABS 글자", v: "--k-brand-ink", hex: "#00105B" },
  { name: "흰 배경", v: "--k-brand-paper", hex: "#FFFFFF" },
  { name: "밝은 배경", v: "--k-brand-mist", hex: "#F3F2FA" },
  { name: "어두운 배경", v: "--k-brand-night", hex: "#0D1240" },
];

export function LandingHero() {
  const scope = useRef<HTMLElement>(null);
  const { tier } = useMotionTier();

  useGSAP(
    () => {
      if (tier !== "full") return;
      const ease = easingCss.out;
      SplitText.create("[data-split]", {
        type: "lines,words",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) => gsap.from(self.words, { yPercent: 110, duration: duration.scenic / 1000, ease, stagger: 0.05 }),
      });
      gsap.from("[data-hero-sub]", { opacity: 0, duration: duration.slow / 1000, ease, delay: 0.35 });
    },
    { scope, dependencies: [tier], revertOnUpdate: true },
  );

  return (
    <section ref={scope} aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-safe py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          {/* SplitText 와 text-wrap: balance 를 함께 쓰지 않는다 */}
          <h1 id="hero-title" data-split className="text-display-md [text-wrap:wrap] lg:text-display-lg">
            필요한 조각을 꺼내
            <br />
            블록처럼 쌓아 올리세요
          </h1>
          <p data-hero-sub className="mt-6 max-w-lg text-body-lg text-fg-muted">
            5812 LABS 제품 화면을 만드는 부품 상자예요. 확정 CI의 입체 로고에서 버튼의 높이, 3D 장면, 색을 가져왔고 휴대폰 웹뷰를 기준으로 맞췄어요.
          </p>
          <div data-hero-sub className="mt-8 flex flex-wrap gap-3">
            <a href="#install" className={buttonClasses({ size: "lg" })}>
              가져다 쓰는 법
            </a>
            <a href="#scenes" className={buttonClasses({ size: "lg", variant: "secondary" })}>
              화면 예시 보기
            </a>
          </div>
        </div>
        <AdaptiveBlocks className="aspect-[4/3] w-full" />
      </div>

      <dl className="mx-auto max-w-6xl px-safe pb-16">
        <div className="grid gap-4 border-t border-border py-8 md:grid-cols-[18rem_1fr] md:gap-10">
          <dt>
            <p className="text-title-md text-fg-heading">브랜드는 파일 하나에 있어요</p>
            <p className="mt-2 text-body-sm text-fg-muted">tokens/source/brand.json의 일곱 색을 바꾸면 버튼, 결제창, 위 블록의 면 색이 함께 바뀌어요.</p>
          </dt>
          <dd className="grid grid-cols-4 gap-3 sm:grid-cols-7">
            {ciColors.map((c) => (
              <div key={c.v} className="min-w-0">
                <span aria-hidden="true" className="block aspect-square rounded-sm border border-border" style={{ background: `var(${c.v})` }} />
                <p className="mt-2 truncate text-caption text-fg">{c.name}</p>
                <p className="text-caption text-fg-muted nums">{c.hex}</p>
              </div>
            ))}
          </dd>
        </div>
        <div className="grid gap-4 border-t border-border py-8 md:grid-cols-[18rem_1fr] md:gap-10">
          <dt>
            <p className="text-title-md text-fg-heading">강조는 면의 두께로 해요</p>
            <p className="mt-2 text-body-sm text-fg-muted">흐린 그림자 대신 로고 옆면처럼 단색 면을 쌓아요. 한 화면에 한두 곳만 써요.</p>
          </dt>
          <dd className="flex flex-wrap items-end gap-6 pt-2">
            {[1, 2, 3, 4].map((l) => (
              <div key={l} className="text-center">
                <span aria-hidden="true" className={`mx-auto block size-14 rounded-sm bg-primary depth-${l}`} />
                <p className="mt-3 text-caption text-fg-muted nums">depth-{l} · {[2, 3, 5, 8][l - 1]}px</p>
              </div>
            ))}
          </dd>
        </div>
        <div id="install" className="grid scroll-mt-28 gap-4 border-t border-border py-8 md:grid-cols-[18rem_1fr] md:gap-10">
          <dt>
            <p className="text-title-md text-fg-heading">필요한 화면만 가져가요</p>
            <p className="mt-2 text-body-sm text-fg-muted">결제 화면을 가져가면 버튼, 입력 칸, 오류 요약, 토큰이 함께 들어와요. 코드는 프로젝트 안에 복사되니 자유롭게 고쳐도 돼요.</p>
          </dt>
          <dd className="min-w-0">
            <pre className="whitespace-pre-wrap break-all rounded-md bg-surface-sunken px-4 py-3 text-body-sm"><code>npx shadcn@latest add http://localhost:4812/r/checkout.json</code></pre>
            <p className="mt-2 text-body-sm text-fg-muted">KIT 미리보기(npm run dev)를 켠 컴퓨터에서 이 명령 그대로 가져올 수 있어요. 공개 주소는 아직 없어요.</p>
          </dd>
        </div>
      </dl>
    </section>
  );
}
