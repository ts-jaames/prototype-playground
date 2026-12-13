import { defineControls } from "@/components/playground/controls";

import type { Step } from "./types";

export const NAMESPACE = "undo-horizon";

export const controls = defineControls({
  speed: { type: "slider", label: "Speed", min: 0.5, max: 1.5, step: 0.05, default: 1 },
  paused: { type: "toggle", label: "Paused", default: false, randomize: false },
});

export const TITLE = "Tidy the Q4 folder";

export const STEPS: readonly Step[] = [
  { label: "Renamed 12 files", at: 600 },
  { label: "Moved 4 drafts to Archive", at: 1300 },
  { label: "Merged two duplicate sheets", at: 2000 },
];

export const FINAL = { queued: "Delete 31 old exports", done: "Deleted 31 old exports" };
export const GATE = {
  body: "This removes 31 files for good. Everything above the line can still be undone.",
  keep: "Keep them",
  go: "Delete 31 files",
};
export const HORIZON_LABEL = "Can’t be undone past here";

export const DURATION = 11200;
export const T = {
  queued: 2700,
  reach: 3300,
  gateOpen: 3500,
  pointerIn: 4300,
  click: 5500,
  cross: 5650,
  crossMs: 600,
  resolved: 6600,
  done: 6800,
  hoverUndo: 7900,
  hoverEnd: 9100,
  exit: 10300,
} as const;

export const CARD = { w: 420, h: 392 };
export const LAYOUT = { pad: 24, rowsTop: 78, rowH: 40, rowGap: 4, horizonY: 262, belowY: 276, gateY: 274 } as const;

/** Reduced motion still: the irreversible step waiting at the line. */
export const STILL_AT = 4600;
