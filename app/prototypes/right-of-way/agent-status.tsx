"use client";

import { seg } from "@/lib/loop/ease";

import type { AgentPhase } from "./types";

const LABEL: Record<AgentPhase, string> = {
  writing: "Writing",
  yielding: "Paused for you",
  resuming: "Reading your edit",
  done: "Done",
};
const PHASES = Object.keys(LABEL) as AgentPhase[];

/** Who is in the doc and what the agent is doing. Labels crossfade in place, right-aligned, so nothing shifts. */
export function AgentStatus({ phase, presence, since, t }: { phase: AgentPhase; presence: number; since: number; t: number }) {
  const p = seg(t, since, 220);
  return (
    <div className="flex items-center gap-2.5">
      <span className="relative h-4 w-32 text-right text-[12px] leading-4">
        {PHASES.map((key) => (
          <span
            key={key}
            className={key === "yielding" ? "absolute inset-0 text-[color:var(--loop-accent)]" : "absolute inset-0 text-muted-foreground"}
            style={{ opacity: key === phase ? p : 0, filter: key === phase && p < 1 ? `blur(${((1 - p) * 2).toFixed(2)}px)` : undefined }}
          >
            {LABEL[key]}
          </span>
        ))}
      </span>
      <div className="flex -space-x-1.5">
        <span className="grid size-6 place-items-center rounded-full border-2 border-card bg-muted text-[10px] font-medium text-foreground">JW</span>
        <span
          className="grid size-6 place-items-center rounded-full border-2 border-card bg-[color:var(--loop-accent)] text-[10px] font-medium text-background"
          style={{ opacity: 0.45 + 0.55 * presence }}
        >
          AI
        </span>
      </div>
    </div>
  );
}
