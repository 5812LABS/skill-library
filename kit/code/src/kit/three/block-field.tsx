import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D 장면: 높이 5·8·1·2 칸의 블록 기둥(5812).
 * CI 로고처럼 빛·그림자 없이 정면·윗면·옆면을 색으로만 나눈다(MeshBasicMaterial + flat).
 * - animate=true(full): 블록이 차례로 내려앉고, 포인터를 따라 아주 조금 기운다. 화면 밖이면 멈춘다
 * - animate=false(lite): 완성된 한 장면만 그린다(frameloop="demand")
 * - 성능이 떨어지면 PerformanceMonitor 가 픽셀 비율을 낮춘다
 * - 면 색은 CSS 토큰을 읽어 테마가 바뀌면 따라 바뀐다
 */
const HEIGHTS = [5, 8, 1, 2];
const GAP = 0.35;

function readColors() {
  const s = getComputedStyle(document.documentElement);
  const v = (n: string) => s.getPropertyValue(n).trim() || "#888";
  return { front: v("--k-color-primary"), top: v("--k-color-face-top"), side: v("--k-color-face") };
}

function useThemeColors() {
  const [c, setC] = useState(readColors);
  useEffect(() => {
    const mo = new MutationObserver(() => setC(readColors()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setC(readColors());
    mq.addEventListener("change", on);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", on);
    };
  }, []);
  return c;
}

type Cell = { x: number; y: number; delay: number };

function Blocks({ animate, colors }: { animate: boolean; colors: ReturnType<typeof readColors> }) {
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<THREE.Mesh[]>([]);
  const start = useRef<number | null>(null);
  const { invalidate } = useThree();

  const cells = useMemo<Cell[]>(() => {
    const out: Cell[] = [];
    const width = HEIGHTS.length * (1 + GAP) - GAP;
    HEIGHTS.forEach((h, col) => {
      for (let row = 0; row < h; row++) out.push({ x: col * (1 + GAP) - width / 2 + 0.5, y: row + 0.5 - 4, delay: col * 0.12 + row * 0.07 });
    });
    return out;
  }, []);

  // 면 순서: +x, -x, +y, -y, +z, -z  → 옆면, 정면, 윗면, 정면, 정면, 정면
  const materials = useMemo(() => {
    const m = (c: string) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c) });
    const front = m(colors.front), top = m(colors.top), side = m(colors.side);
    return [side, front, top, front, front, front];
  }, [colors]);
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);
  useEffect(() => invalidate(), [materials, invalidate]);

  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!animate) return;
    if (start.current === null) start.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - start.current;
    cells.forEach((c, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      const p = Math.min(1, Math.max(0, (t - c.delay) / 0.55));
      const e = 1 - Math.pow(1 - p, 3); // ease-out
      mesh.position.y = c.y + (1 - e) * 3;
      mesh.scale.setScalar(0.9 + 0.1 * e);
      mesh.visible = p > 0;
    });
    if (group.current) {
      // 포인터를 따라 아주 조금(최대 약 6도) 기울기. 바로 따라가지 않고 감쇠
      const tx = state.pointer.y * -0.1;
      const ty = state.pointer.x * 0.12;
      group.current.rotation.x += (tx - group.current.rotation.x) * 0.06;
      group.current.rotation.y += (ty - group.current.rotation.y) * 0.06;
    }
  });

  return (
    <group ref={group}>
      {cells.map((c, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshes.current[i] = el;
          }}
          geometry={geometry}
          material={materials}
          position={[c.x, c.y, 0]}
          scale={0.92}
          visible={!animate}
        />
      ))}
    </group>
  );
}

/** onDegrade: WebGL 문맥을 잃었거나, 픽셀 비율을 낮춰도 프레임이 계속 떨어질 때 부른다 → CSS 3D 로 내려간다 */
export default function BlockField({ animate, className, onDegrade }: { animate: boolean; className?: string; onDegrade?: () => void }) {
  const colors = useThemeColors();
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [dpr, setDpr] = useState(1.5);

  // 화면 밖이면 그리기를 멈춘다(배터리)
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className ?? "size-full"} role="img" aria-label="높이가 5, 8, 1, 2 칸인 블록 기둥 네 개">
      <Canvas
        flat
        orthographic
        dpr={dpr}
        frameloop={animate ? (inView ? "always" : "never") : "demand"}
        camera={{ position: [3.2, 3.6, 10], zoom: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={({ camera, gl }) => {
          camera.lookAt(0, 0, 0);
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onDegrade?.();
          });
        }}
      >
        <PerformanceMonitor
          onDecline={() => (dpr <= 1 ? onDegrade?.() : setDpr(1))}
          onIncline={() => setDpr(Math.min(2, window.devicePixelRatio))}
          flipflops={3}
          onFallback={() => onDegrade?.()}
        />
        <Blocks animate={animate} colors={colors} />
      </Canvas>
    </div>
  );
}
