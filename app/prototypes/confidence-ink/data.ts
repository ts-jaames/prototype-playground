import { defineControls } from "@/components/playground/controls";

import type { Claim, Run } from "./types";

export const NAMESPACE = "confidence-ink";

export const controls = defineControls({
  speed: { type: "slider", label: "Speed", min: 0.5, max: 1.5, step: 0.05, default: 1 },
  paused: { type: "toggle", label: "Paused", default: false, randomize: false },
});

export const QUESTION = "What changed in the March release?";

export const RUNS: readonly Run[] = [
  { text: "The March release added offline mode, cut sync time by", claim: null },
  { text: "about 40%,", claim: 0 },
  { text: "and moved billing to", claim: null },
  { text: "a new provider.", claim: 1 },
  { text: "The Android app follows", claim: null },
  { text: "in April.", claim: 2 },
];

export const DURATION = 11500;
export const T = {
  question: 300,
  answer: 900,
  wordStagger: 52,
  checking: 3100,
  tooltipOpen: 7700,
  tooltipClose: 9300,
  exit: 10700,
} as const;

export const CLAIMS: readonly Claim[] = [
  { id: 0, source: "Release notes", checkAt: 3500 },
  { id: 1, source: "Changelog", checkAt: 4500 },
  { id: 2, source: null, checkAt: 5500 },
];

/** How long a source chip spends checking before it resolves. */
export const CHECK_MS = 650;

export const CARD = { w: 420, h: 380 };

/** Reduced motion still: the checked answer with one claim left unconfirmed. */
export const STILL_AT = 7000;
