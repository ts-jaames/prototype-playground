import { CHANGES, ME, MODEL, PARTS } from "./data";
import type { Action, Autonomy, Change, ChangeState } from "./types";

export function ownerOf(change: Change): string {
  return PARTS[change.partId].ownerId;
}

export function isMine(change: Change): boolean {
  return ownerOf(change) === ME;
}

/** The agent applies only to parts you own, and only when you allow it. */
export function initialState(change: Change, autonomy: Autonomy): ChangeState {
  return autonomy === "apply-own" && isMine(change) ? "applied" : "proposed";
}

export function initialStates(autonomy: Autonomy): Record<string, ChangeState> {
  return Object.fromEntries(CHANGES.map((c) => [c.id, initialState(c, autonomy)]));
}

/** True when the change is currently in the model. */
export function inModel(state: ChangeState): boolean {
  return state === "applied" || state === "kept" || state === "approved";
}

export function modelGrams(states: Record<string, ChangeState>): number {
  return CHANGES.reduce((g, c) => (inModel(states[c.id]) ? g - c.gramsSaved : g), MODEL.baseGrams);
}

/** `checked` is true once the agent has run a check that was missing. */
export function actionsFor(change: Change, state: ChangeState, checked = false): Action[] {
  const canCheck = !change.check.ran && !!change.check.onRun && !checked;
  if (state === "applied") return canCheck ? ["check", "keep", "undo"] : ["keep", "undo"];
  if (state === "proposed") {
    if (!isMine(change)) return ["send", "dismiss"];
    return canCheck ? ["check", "apply", "dismiss"] : ["apply", "dismiss"];
  }
  if (state === "drafting") return ["confirm-send", "cancel"];
  return [];
}

/** The state an action moves a change to. `check` leaves the state as it is. */
export function nextState(action: Exclude<Action, "check">): ChangeState {
  const map: Record<Exclude<Action, "check">, ChangeState> = {
    keep: "kept",
    undo: "undone",
    apply: "kept",
    dismiss: "dismissed",
    send: "drafting",
    "confirm-send": "sent",
    cancel: "proposed",
  };
  return map[action];
}

export function percentSaved(grams: number): number {
  return Math.round(((MODEL.baseGrams - grams) / MODEL.baseGrams) * 100);
}

/** Changes still waiting on you. A change sent to its owner no longer waits on you. */
export function openCount(states: Record<string, ChangeState>): number {
  return Object.values(states).filter((s) => s === "applied" || s === "proposed" || s === "drafting").length;
}
