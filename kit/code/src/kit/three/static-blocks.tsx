/**
 * 3D 장면의 정지 대체 그림(SVG). 움직임 끔·저사양·WebGL 불가·불러오는 동안 쓴다.
 * 3D 장면과 같은 구성: 높이 5·8·1·2 칸의 블록 기둥(5812). 면 색은 테마 토큰을 따른다.
 */
const heights = [5, 8, 1, 2];
const S = 22; // 칸 크기
const D = 9; // 깊이(45도)

export function StaticBlocks({ className }: { className?: string }) {
  const w = heights.length * (S + 10) + D + 20;
  const h = Math.max(...heights) * S + D + 20;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} role="img" aria-label="높이가 5, 8, 1, 2 칸인 블록 기둥 네 개">
      {heights.map((n, col) =>
        Array.from({ length: n }, (_, row) => {
          const x = 10 + col * (S + 10);
          const y = h - 10 - (row + 1) * S;
          return (
            <g key={`${col}-${row}`}>
              {row === n - 1 && <path d={`M${x} ${y} l${D} ${-D} h${S} l${-D} ${D} z`} fill="var(--k-color-face-top)" />}
              <path d={`M${x + S} ${y} l${D} ${-D} v${S} l${-D} ${D} z`} fill="var(--k-color-face)" />
              <rect x={x} y={y} width={S} height={S} fill="var(--k-color-primary)" stroke="var(--k-color-canvas)" strokeWidth="0.6" />
            </g>
          );
        }),
      )}
    </svg>
  );
}
