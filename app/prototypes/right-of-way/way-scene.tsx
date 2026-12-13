"use client";

import { Pointer } from "@/components/playground/loop/pointer";
import { envelope, pathAt, seg, typedCount } from "@/lib/loop/ease";

import { AGENT_DONE, BACKSPACE_END, agentAt } from "./agent";
import { AgentCaret } from "./agent-caret";
import { AgentStatus } from "./agent-status";
import { AFTER, BEFORE, CARD, HUMAN, HUMAN_MS, T, TITLE } from "./data";

/** When the current agent phase began, so its label can fade in. */
function phaseSince(t: number): number {
  if (t >= T.exit + 220) return T.exit + 220; // loop seam: back to "Writing"
  const starts = [
    -1000,
    T.humanClick,
    T.resume,
    BACKSPACE_END,
    AGENT_DONE,
  ].filter((s) => s <= t);
  return starts[starts.length - 1];
}

export function WayScene({
  t,
  size,
}: {
  t: number;
  size: { w: number; h: number };
}) {
  const cx = (size.w - CARD.w) / 2;
  const cy = (size.h - CARD.h) / 2;

  const agent = agentAt(t);
  const human = HUMAN.slice(0, typedCount(t, T.humanType, HUMAN, HUMAN_MS));
  const humanFocus = t >= T.humanClick && t < T.clickAway;
  const humanCaret = humanFocus
    ? t < T.humanType + 50 || Math.floor(t / 520) % 2 === 0
      ? 1
      : 0
    : 0;

  // The agent's unfinished words recede while the person has the floor, then return.
  const settled = seg(t, AGENT_DONE + 300, 500);
  const pendingOpacity = 0.4 + 0.6 * agent.presence;
  const pendingBlur = (1 - agent.presence) * 0.8;
  const caretVisible = 1 - seg(t, AGENT_DONE + 500, 300);

  // Loop seam: the edits fade out, the starting paragraph fades back in.
  const out = seg(t, T.exit, 200);
  const backIn = seg(t, T.exit + 260, 320);
  const reset = t >= T.exit + 220;

  const monday = { x: cx + 368, y: cy + 94 };
  const pointer = pathAt(
    t,
    [
      { at: T.pointerIn, x: cx + CARD.w + 40, y: cy + CARD.h + 20 },
      { at: T.humanClick - 80, x: monday.x, y: monday.y },
      { at: T.clickAway - 80, x: cx + CARD.w + 36, y: cy + CARD.h - 40 },
    ],
    700,
  );
  const pointerVisible = envelope(
    t,
    T.pointerIn - 700,
    T.resume + 600,
    300,
    300,
  );

  return (
    <div
      className="absolute rounded-2xl border border-border bg-card text-card-foreground shadow-sm"
      style={{ left: cx, top: cy, width: CARD.w, height: CARD.h }}
    >
      <div className="absolute inset-x-6 top-6 flex items-center justify-between">
        <p className="text-[14px] font-medium text-foreground">{TITLE}</p>
        <AgentStatus
          t={t}
          phase={reset ? "writing" : agent.phase}
          presence={reset ? 1 : agent.presence}
          since={phaseSince(t)}
        />
      </div>
      <div className="absolute inset-x-6 top-[62px] h-px bg-border" />

      <p
        className="absolute inset-x-6 top-[78px] text-[16px] leading-[1.75] text-foreground"
        style={{ opacity: reset ? backIn : 1 - out }}
      >
        {BEFORE}
        {!reset && (
          <>
            <span>{human}</span>
            <span className="relative inline-block h-[1em] w-0 align-baseline">
              <span
                className="absolute -top-[2px] left-0 h-[1.25em] w-[1.5px] bg-foreground"
                style={{ opacity: humanCaret }}
              />
            </span>
          </>
        )}
        {AFTER}
        {!reset && (
          <span
            className="text-[color:var(--loop-accent)]"
            style={{
              opacity: pendingOpacity,
              filter:
                pendingBlur > 0.05
                  ? `blur(${pendingBlur.toFixed(2)}px)`
                  : undefined,
              color:
                settled > 0
                  ? `color-mix(in oklab, var(--foreground) ${Math.round(settled * 100)}%, var(--loop-accent))`
                  : undefined,
            }}
          >
            {agent.text}
          </span>
        )}
        <AgentCaret
          t={t}
          phase={reset ? "writing" : agent.phase}
          presence={reset ? 1 : agent.presence}
          visible={reset ? seg(t, T.exit + 320, 260) : caretVisible}
        />
      </p>

      <div className="absolute" style={{ left: -cx, top: -cy }}>
        <Pointer
          t={t}
          x={pointer.x}
          y={pointer.y}
          visible={pointerVisible}
          pressAt={[T.humanClick, T.clickAway]}
        />
      </div>
    </div>
  );
}
