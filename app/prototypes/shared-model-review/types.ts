export type Person = { id: string; name: string; initials: string };

/** A part of the shared model that a change touches. */
export type Part = { id: string; name: string; ownerId: string };

export type Check = {
  ran: boolean;
  text: string;
  /** What the check finds if the agent runs it on request. */
  onRun?: string;
};

/** How the agent hands a change on someone else's part to its owner. */
export type Handoff = { note: string[]; reply: string };

export type Change = {
  id: string;
  partId: string;
  label: string;
  before: string;
  after: string;
  /** Grams saved when this change is in the model. */
  gramsSaved: number;
  reason: string;
  check: Check;
  /** Parts outside this change that it affects, shown as downstream impact. */
  touches: string[];
  handoff?: Handoff;
};

/**
 * Lifecycle of one change:
 * proposed → applied (agent did it, nobody has looked) → kept | undone
 * proposed → drafting (note to the owner) → sent (waiting on the owner) → approved (owner said yes, applied)
 * proposed → dismissed
 */
export type ChangeState = "proposed" | "applied" | "kept" | "undone" | "drafting" | "sent" | "approved" | "dismissed";

export type Autonomy = "apply-own" | "propose-all";

export type Action = "keep" | "undo" | "apply" | "dismiss" | "send" | "confirm-send" | "cancel" | "check";

export type LogEntry = { id: number; who: string; text: string };
