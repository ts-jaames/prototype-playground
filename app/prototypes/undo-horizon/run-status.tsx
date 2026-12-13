"use client";

import { seg } from "@/lib/loop/ease";

import type { RunPhase } from "./types";

const LABEL: Record<RunPhase, string> = { working: "Working", waiting: "Waiting for you", done: "Done" };
const PHASES = Object.keys(LABEL) as RunPhase[];

/** The run's state, crossfading in place so the header never shifts. */
export function RunStatus({ t, phase, since }: { t: number; phase: RunPhase; since: number }) {
  const p = seg(t, since, 220);
  return (
    <span className="relative h-4 w-32 text-right text-[12px] leading-4">
      {PHASES.map((key) => (
        <span
          key={key}
          className={key === "waiting" ? "absolute inset-0 text-[color:var(--loop-accent)]" : "absolute inset-0 text-muted-foreground"}
          style={{ opacity: key === phase ? p : 0, filter: key === phase && p < 1 ? `blur(${((1 - p) * 2).toFixed(2)}px)` : undefined }}
        >
          {LABEL[key]}
        </span>
      ))}
    </span>
  );
}
