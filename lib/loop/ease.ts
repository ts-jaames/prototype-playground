// Pure timing helpers for timeline-driven loops. No React.
// Curves follow the playground motion rules: strong ease-out to enter, ease-in-out to move.

/** Cubic-bezier easing as a function of progress 0..1 (Newton–Raphson with bisection fallback). */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (p: number) => number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

  return (p: number) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let t = p;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - p;
      const d = dx(t);
      if (Math.abs(err) < 1e-6) return sy(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    let lo = 0;
    let hi = 1;
    t = p;
    for (let i = 0; i < 24; i++) {
      const x = sx(t);
      if (Math.abs(x - p) < 1e-6) break;
      if (x < p) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return sy(t);
  };
}

/** Entering, settling, revealing. */
export const easeOut = cubicBezier(0.23, 1, 0.32, 1);
/** Something already on screen moving to a new place. */
export const easeInOut = cubicBezier(0.77, 0, 0.175, 1);
export const linear = (p: number) => p;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Eased progress of a segment that starts at `start` ms and lasts `duration` ms. */
export function seg(t: number, start: number, duration: number, ease: (p: number) => number = easeOut): number {
  if (duration <= 0) return t >= start ? 1 : 0;
  return ease(clamp01((t - start) / duration));
}

/** In, hold, out: 0 → 1 over `inDur`, holds, then 1 → 0 over `outDur` ending at `end`. */
export function envelope(t: number, start: number, end: number, inDur = 260, outDur = 200): number {
  return Math.min(seg(t, start, inDur), 1 - seg(t, end - outDur, outDur));
}

/**
 * How many characters of `text` are typed at time `t` when typing starts at `start`.
 * The rhythm varies a little per character but is fully deterministic, so captures repeat exactly.
 */
export function typedCount(t: number, start: number, text: string, msPerChar = 42): number {
  if (t < start) return 0;
  let at = start;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const jitter = ((i * 7919) % 13) / 13 - 0.5; // -0.5..0.5, stable per index
    at += msPerChar * (1 + jitter * 0.6) + (ch === " " ? msPerChar * 0.4 : 0) + (",.".includes(ch) ? msPerChar * 2 : 0);
    if (t < at) return i;
  }
  return text.length;
}

/** Time at which typing of `text` (from `start`) finishes. */
export function typedEnd(start: number, text: string, msPerChar = 42): number {
  let at = start;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const jitter = ((i * 7919) % 13) / 13 - 0.5;
    at += msPerChar * (1 + jitter * 0.6) + (ch === " " ? msPerChar * 0.4 : 0) + (",.".includes(ch) ? msPerChar * 2 : 0);
  }
  return at;
}

/** Style for an element that enters with a small rise, slight blur and fade (and exits along the same path). */
export function riseStyle(p: number, distance = 6, blur = 2): { opacity: number; transform: string; filter?: string } {
  const b = (1 - p) * blur;
  return {
    opacity: p,
    transform: `translate3d(0, ${((1 - p) * distance).toFixed(2)}px, 0)`,
    filter: b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined,
  };
}

/** Pointer path: eased move between waypoints. Returns position at time t. */
export type Waypoint = { at: number; x: number; y: number };
export function pathAt(t: number, points: readonly Waypoint[], moveMs = 520): { x: number; y: number } {
  if (points.length === 0) return { x: 0, y: 0 };
  let pos = { x: points[0].x, y: points[0].y };
  for (let i = 1; i < points.length; i++) {
    const p = points[i];
    const start = p.at - moveMs;
    const prog = seg(t, start, moveMs, easeInOut);
    if (prog <= 0) break;
    pos = { x: lerp(pos.x, p.x, prog), y: lerp(pos.y, p.y, prog) };
  }
  return pos;
}
