// Pure: where the run is at time t.
import { T } from "./data";
import type { RunPhase } from "./types";

export function phaseAt(t: number): { phase: RunPhase; since: number } {
  if (t >= T.exit + 260) return { phase: "working", since: T.exit + 260 };
  if (t >= T.done) return { phase: "done", since: T.done };
  if (t >= T.click) return { phase: "working", since: T.click };
  if (t >= T.reach) return { phase: "waiting", since: T.reach };
  return { phase: "working", since: -1000 };
}
