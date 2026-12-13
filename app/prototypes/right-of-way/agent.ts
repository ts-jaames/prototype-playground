// Pure: what the agent has written at time t, and how present it is.
import { seg, typedCount, typedEnd } from "@/lib/loop/ease";

import { AGENT_FIRST, AGENT_KEEP, AGENT_MS, AGENT_MS_SECOND, AGENT_SECOND, T } from "./data";
import type { AgentState } from "./types";

const frozen = AGENT_FIRST.slice(0, typedCount(T.humanClick, T.agentStart, AGENT_FIRST, AGENT_MS));
export const BACKSPACE_END = T.resume + 300 + (frozen.length - AGENT_KEEP.length) * T.backspaceMs;
const secondStart = BACKSPACE_END + 220;
export const AGENT_DONE = typedEnd(secondStart, AGENT_SECOND, AGENT_MS_SECOND);

export function agentAt(t: number): AgentState {
  if (t < T.humanClick) {
    return { text: AGENT_FIRST.slice(0, typedCount(t, T.agentStart, AGENT_FIRST, AGENT_MS)), phase: "writing", presence: 1 };
  }
  const away = seg(t, T.humanClick, 240);
  const back = seg(t, T.resume, 320);
  const presence = 1 - away * (1 - back);
  if (t < T.resume + 300) return { text: frozen, phase: t < T.resume ? "yielding" : "resuming", presence };
  if (t < BACKSPACE_END) {
    const removed = Math.floor((t - T.resume - 300) / T.backspaceMs);
    return { text: frozen.slice(0, Math.max(AGENT_KEEP.length, frozen.length - removed)), phase: "resuming", presence };
  }
  const typed = AGENT_SECOND.slice(0, typedCount(t, secondStart, AGENT_SECOND, AGENT_MS_SECOND));
  return { text: AGENT_KEEP + typed, phase: t < AGENT_DONE ? "writing" : "done", presence };
}
