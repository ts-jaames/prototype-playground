"use client";

import { seg } from "@/lib/loop/ease";

/**
 * The person's pointer in a loop. Drawn with tokens so it reads in light and dark.
 * `pressAt` lists click times: the pointer dips slightly and a ring spreads from the tip.
 */
export function Pointer({
  t,
  x,
  y,
  visible = 1,
  pressAt = [],
}: {
  t: number;
  x: number;
  y: number;
  visible?: number;
  pressAt?: readonly number[];
}) {
  const press = pressAt.reduce((m, at) => Math.max(m, 1 - Math.abs(t - at - 60) / 120), 0);
  const scale = 1 - 0.1 * Math.max(0, press);
  const rings = pressAt.map((at) => ({ at, p: seg(t, at, 520) })).filter((r) => t >= r.at && r.p < 1);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 z-20"
      style={{ transform: `translate3d(${x}px, ${y}px, 0)`, opacity: visible }}
    >
      {rings.map((r) => (
        <span
          key={r.at}
          className="absolute -top-4 -left-4 size-8 rounded-full border border-foreground"
          style={{ opacity: 0.35 * (1 - r.p), transform: `scale(${0.4 + r.p * 0.9})` }}
        />
      ))}
      <svg
        width="18"
        height="22"
        viewBox="0 0 18 22"
        className="-translate-x-[3px] -translate-y-[2px] drop-shadow-sm"
        style={{ transform: `scale(${scale})`, transformOrigin: "3px 2px" }}
      >
        <path
          d="M3 2 L3 17.5 L7.2 13.6 L10 20 L12.6 18.9 L9.9 12.6 L15.5 12.4 Z"
          className="fill-foreground stroke-background"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
