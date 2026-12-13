"use client";

import type { AgentPhase } from "./types";

/** The agent's place in the text: a thin accent caret that blinks while it writes and holds still while it waits. */
export function AgentCaret({ t, phase, presence, visible }: { t: number; phase: AgentPhase; presence: number; visible: number }) {
  const blink = phase === "writing" ? (Math.floor(t / 520) % 2 === 0 ? 1 : 0.35) : 1;
  return (
    <span className="relative inline-block h-[1em] w-0 align-baseline" style={{ opacity: visible }}>
      <span
        className="absolute -top-[2px] left-0 h-[1.25em] w-[2px] rounded-full bg-[color:var(--loop-accent)]"
        style={{ opacity: (0.4 + 0.6 * presence) * blink }}
      />
    </span>
  );
}
