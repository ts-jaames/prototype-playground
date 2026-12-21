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
  return state === "applied" || state === "kept";
}

export function modelGrams(states: Record<string, ChangeState>): number {
  return CHANGES.reduce((g, c) => (inModel(states[c.id]) ? g - c.gramsSaved : g), MODEL.baseGrams);
}

export function actionsFor(change: Change, state: ChangeState): Action[] {
  if (state === "applied") return ["keep", "undo"];
  if (state === "proposed") return isMine(change) ? ["apply", "dismiss"] : ["send", "dismiss"];
  return [];
}

export function nextState(action: Action): ChangeState {
  const map: Record<Action, ChangeState> = {
    keep: "kept",
    undo: "undone",
    apply: "kept",
    dismiss: "dismissed",
    send: "sent",
  };
  return map[action];
}

/** Changes still waiting on you. A change sent to its owner no longer waits on you. */
export function openCount(states: Record<string, ChangeState>): number {
  return Object.values(states).filter((s) => s === "applied" || s === "proposed").length;
}
