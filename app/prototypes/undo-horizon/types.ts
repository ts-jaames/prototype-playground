/** A finished step the agent took. Everything above the horizon keeps its Undo. */
export type Step = { label: string; at: number };

export type RunPhase = "working" | "waiting" | "done";
