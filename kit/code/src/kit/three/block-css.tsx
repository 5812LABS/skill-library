import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "../lib/cn";

/**
 * 3D 장면의 가운데 단계: CSS 3D 블록 기둥(높이 5·8·1·2 칸).
 * - three.js 를 받지 않는다(약 244KB gzip 절약). 움직임 등급 lite, 그리고 WebGL 을 못 쓰거나 문맥을 잃었을 때 쓴다.
 * - 기둥마다 정면·윗면·옆면 세 면만 그리는 진짜 입체(transform-style: preserve-3d). 색은 테마 토큰을 그대로 쓴다.
 * - 스스로 움직이지 않는다. 마우스가 있는 기기에서만 포인터를 따라 아주 조금 기운다(transform 하나, 리렌더 없음).
 *   움직임 off 에서는 이 단계를 쓰지 않고 StaticBlocks(SVG)를 쓴다.
 */
const HEIGHTS = [5, 8, 1, 2];

export function BlockCss({ className, tilt = true }: { className?: string; tilt?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current, sc = scene.current;
    if (!tilt || !el || !sc || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      sc.style.setProperty("--tx", `${(x * 8).toFixed(2)}deg`);
      sc.style.setProperty("--ty", `${(-y * 6).toFixed(2)}deg`);
    };
    const leave = () => {
      sc.style.setProperty("--tx", "0deg");
      sc.style.setProperty("--ty", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [tilt]);

  return (
    <div
      ref={wrap}
      role="img"
      aria-label="높이가 5, 8, 1, 2 칸인 블록 기둥 네 개"
      className={cn("grid place-items-center overflow-hidden [container-type:size]", className)}
    >
      <div
        ref={scene}
        style={{ "--u": "min(9cqmin, 3.25rem)", "--tx": "0deg", "--ty": "0deg" } as CSSProperties}
        className={cn(
          "relative flex items-end gap-[calc(var(--u)*0.35)] [transform-style:preserve-3d]",
          "[transform:rotateX(calc(-14deg+var(--ty)))_rotateY(calc(-24deg+var(--tx)))]",
          "transition-transform duration-moderate ease-out calm:transition-none",
        )}
      >
        {HEIGHTS.map((n, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="relative w-[var(--u)] [transform-style:preserve-3d]"
            style={{ height: `calc(var(--u) * ${n})` }}
          >
            {/* 정면: 칸마다 바탕색 줄을 그어 쌓은 블록으로 보이게 */}
            <span
              className="absolute inset-0 bg-primary [transform:translateZ(calc(var(--u)/2))]"
              style={{ backgroundImage: "repeating-linear-gradient(to top, transparent 0 calc(var(--u) - 1px), var(--k-color-canvas) calc(var(--u) - 1px) var(--u))" }}
            />
            {/* 옆면 */}
            <span className="absolute inset-y-0 right-0 w-[var(--u)] origin-right bg-face [transform:translateZ(calc(var(--u)/2))_rotateY(-90deg)]" />
            {/* 윗면 */}
            <span className="absolute inset-x-0 top-0 h-[var(--u)] origin-top bg-face-top [transform:translateZ(calc(var(--u)/2))_rotateX(-90deg)]" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** WebGL 을 쓸 수 있는지(문맥을 한 번 만들어 보고 바로 버린다) */
export function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}
