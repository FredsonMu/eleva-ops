import type { CSSProperties } from 'react';

// One quiet decoration for the whole site: a field of small square "pixels" that fades out
// from a corner, like a low-resolution render. Flat colour, low opacity, aria-hidden, and
// always behind the content. No circles, no stars, no underlines.

export const PIXEL_TONES = { blue: '#3355FF', yellow: '#FFD23F', navy: '#182848', white: '#FFFFFF', sky: '#88B8F0' } as const;
type Tone = keyof typeof PIXEL_TONES;

const COLS = 14;
const ROWS = 9;
const CELL = 14;
const GAP = 3;

// Deterministic (no Math.random) so server and client render the same markup.
const cells = (() => {
  const out: { x: number; y: number; o: number }[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const d = Math.sqrt((c / COLS) ** 2 + (r / ROWS) ** 2); // 0 at the anchored corner, ~1.4 far away
      const hash = ((c * 73856093) ^ (r * 19349663)) >>> 0;
      const keep = ((hash % 100) / 100) > d * 0.55; // thins out with distance
      if (!keep) continue;
      out.push({ x: c * (CELL + GAP), y: r * (CELL + GAP), o: Math.max(0.1, 0.5 - d * 0.35) });
    }
  }
  return out;
})();

export function PixelField({ tone = 'blue', corner = 'tr', className = '', style }: {
  tone?: Tone;
  corner?: 'tr' | 'tl' | 'br' | 'bl';
  className?: string;
  style?: CSSProperties;
}) {
  const w = COLS * (CELL + GAP);
  const h = ROWS * (CELL + GAP);
  const flip = `${corner.includes('l') ? -1 : 1} ${corner.includes('b') ? -1 : 1}`;
  // the pattern is anchored at its top-left; mirror it so the dense side sits in the chosen corner
  const sx = corner.includes('r') ? -1 : 1;
  const sy = corner.includes('b') ? -1 : 1;
  void flip;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={`pointer-events-none absolute ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g transform={`translate(${sx === -1 ? w : 0} ${sy === -1 ? h : 0}) scale(${sx} ${sy})`} fill={PIXEL_TONES[tone]}>
        {cells.map((p, i) => <rect key={i} x={p.x} y={p.y} width={CELL} height={CELL} rx="2" opacity={p.o} />)}
      </g>
    </svg>
  );
}
