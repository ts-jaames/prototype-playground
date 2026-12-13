import { defineControls } from "@/components/playground/controls";

import type { EchoRow } from "./types";

export const NAMESPACE = "intent-echo";

export const controls = defineControls({
  speed: { type: "slider", label: "Speed", min: 0.5, max: 1.5, step: 0.05, default: 1 },
  paused: { type: "toggle", label: "Paused", default: false, randomize: false },
});

export const REQUEST = "Move my 1:1 with Sam to next Friday afternoon";

export const ROWS: readonly EchoRow[] = [
  { said: "my 1:1 with Sam", meant: "1:1 with Sam", note: "Tue 10:00, 30 min", guess: false },
  { said: "next Friday", meant: "Fri, Dec 18", note: "from your calendar", guess: false },
  { said: "afternoon", meant: "2:00 PM", note: "my guess", guess: true },
];

export const TIMES = ["1:00 PM", "2:00 PM", "3:30 PM"] as const;
export const PICKED = "3:30 PM";

/** Card geometry inside the design canvas (px). The pointer path is computed from these. */
export const CARD = { w: 420, h: 404 };
export const LAYOUT = {
  pad: 24,
  rowsTop: 112,
  rowGap: 52,
  meantX: 206,
  actionY: 286,
  composerY: 340,
} as const;

/** Timeline in ms. The loop starts and ends on the same quiet frame. */
export const DURATION = 11000;
export const T = {
  typeStart: 500,
  send: 3100,
  quote: 3250,
  rows: 3600,
  rowStagger: 320,
  pointerIn: 5300,
  openPicker: 6050,
  pick: 7050,
  confirm: 8150,
  done: 8350,
  exit: 10200,
} as const;

/** The frame shown when motion is reduced: the echo with its one guess visible. */
export const STILL_AT = 5200;
