import { defineControls } from "@/components/playground/controls";

export const NAMESPACE = "right-of-way";

export const controls = defineControls({
  speed: { type: "slider", label: "Speed", min: 0.5, max: 1.5, step: 0.05, default: 1 },
  paused: { type: "toggle", label: "Paused", default: false, randomize: false },
});

export const TITLE = "Launch notes";
export const BEFORE = "We’re shipping the new onboarding on Monday";
export const HUMAN = ", starting with self-serve teams";
export const AFTER = ". The first screen now asks one question instead of four";
/** What the agent was writing when the person stepped in. */
export const AGENT_FIRST = ", so new teams reach their first project";
/** Kept when the agent backs up, then the revision that follows the person's edit. */
export const AGENT_KEEP = ", so ";
export const AGENT_SECOND = "those teams reach their first project twice as fast.";

export const DURATION = 12500;
export const T = {
  agentStart: 600,
  pointerIn: 1500,
  humanClick: 2500,
  humanType: 2900,
  clickAway: 5900,
  resume: 6400,
  backspaceMs: 30,
  settle: 10300,
  exit: 11800,
} as const;
export const AGENT_MS = 58;
export const AGENT_MS_SECOND = 44;
export const HUMAN_MS = 52;

export const CARD = { w: 420, h: 320 };

/** Reduced motion still: the agent waiting while the person types. */
export const STILL_AT = 4600;
