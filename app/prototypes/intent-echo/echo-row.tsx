"use client";

import { easeInOut, riseStyle, seg } from "@/lib/loop/ease";

import { LAYOUT } from "./data";
import type { EchoRow } from "./types";

/**
 * One line of the echo: the person's words on the left, a dashed line drawing across, and what
 * the agent took them to mean on the right. A guess carries a dotted underline in the accent.
 */
export function EchoRowView({
  row,
  t,
  start,
  meant,
  note,
  swapAt,
}: {
  row: EchoRow;
  t: number;
  start: number;
  meant: string;
  note: string;
  /** When the meaning changes (after the person picks), crossfade at this time. */
  swapAt?: number;
}) {
  const said = seg(t, start, 280);
  const line = seg(t, start + 140, 340, easeInOut);
  const shown = seg(t, start + 320, 300);
  const swap = swapAt === undefined ? 1 : seg(t, swapAt, 260);
  const swapping = swapAt !== undefined && t >= swapAt && swap < 1;
  const isGuess = row.guess && (swapAt === undefined || t < swapAt);

  return (
    <div className="absolute inset-x-6 h-11" style={{ top: 0 }}>
      <span className="absolute top-0.5 left-0 text-[13px] text-muted-foreground" style={riseStyle(said, 4)}>
        {row.said}
      </span>
      <span
        className="absolute top-[11px] h-px border-t border-dashed border-muted-foreground/60"
        style={{ left: 152, width: 26, transform: `scaleX(${line})`, transformOrigin: "left", opacity: line }}
      />
      <div className="absolute top-0 flex flex-col" style={{ left: LAYOUT.meantX - 24, ...riseStyle(shown, 4) }}>
        <span className="relative text-[15px] leading-6 font-medium text-foreground">
          <span
            style={swapping ? { opacity: swap, filter: `blur(${((1 - swap) * 2).toFixed(2)}px)` } : undefined}
            className={
              isGuess
                ? "underline decoration-[color:var(--loop-accent)] decoration-dotted decoration-2 underline-offset-[5px]"
                : undefined
            }
          >
            {meant}
          </span>
        </span>
        <span
          className={
            isGuess ? "text-[11px] leading-4 text-[color:var(--loop-accent)]" : "text-[11px] leading-4 text-muted-foreground"
          }
          style={swapping ? { opacity: swap } : undefined}
        >
          {note}
        </span>
      </div>
    </div>
  );
}
