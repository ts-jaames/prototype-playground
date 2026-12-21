"use client";

import { CornerDownRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { CheckLine, type CheckStatus } from "./check-line";
import { PARTS, PEOPLE } from "./data";
import { HandoffPanel } from "./handoff-panel";
import { actionsFor, isMine, ownerOf } from "./review";
import type { Action, Change, ChangeState } from "./types";

type Props = {
  change: Change;
  state: ChangeState;
  selected: boolean;
  checkStatus: CheckStatus;
  onSelect: () => void;
  onAction: (action: Action) => void;
};

function stateLabel(change: Change, state: ChangeState): string {
  const owner = PEOPLE[ownerOf(change)].name;
  switch (state) {
    case "applied":
      return "Applied, not reviewed";
    case "proposed":
      return isMine(change) ? "Proposed" : `Needs ${owner}`;
    case "kept":
      return "Kept";
    case "undone":
      return "Undone";
    case "drafting":
      return `Draft to ${owner}`;
    case "sent":
      return `Waiting on ${owner}`;
    case "approved":
      return `Approved by ${owner}`;
    case "dismissed":
      return "Dismissed";
  }
}

function actionLabel(change: Change, action: Action): string {
  const owner = PEOPLE[ownerOf(change)].name;
  const labels: Record<Action, string> = {
    keep: "Keep",
    undo: "Undo",
    apply: "Apply",
    dismiss: "Dismiss",
    send: `Ask ${owner}`,
    "confirm-send": `Send to ${owner}`,
    cancel: "Cancel",
    check: "Run check",
  };
  return labels[action];
}

export function ChangeRow({ change, state, selected, checkStatus, onSelect, onAction }: Props) {
  const owner = PEOPLE[ownerOf(change)];
  const actions = checkStatus === "running" ? [] : actionsFor(change, state, checkStatus === "done");
  const struck = state === "undone" || state === "dismissed";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border bg-card p-4 transition-[border-color,opacity] duration-300 ease-(--ease-smooth)",
        selected ? "border-primary" : "border-border",
        struck && "opacity-60",
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        className="flex min-h-11 flex-col gap-2 text-left focus-visible:outline-none"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{change.label}</span>
          <span className="text-sm text-muted-foreground">{PARTS[change.partId].name}</span>
          <Badge
            variant={state === "applied" || state === "proposed" || state === "drafting" ? "secondary" : "outline"}
            className="ml-auto"
          >
            {stateLabel(change, state)}
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground line-through">{change.before}</span>
          <span aria-hidden className="text-muted-foreground">→</span>
          <span className={cn(struck && "line-through")}>{change.after}</span>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
            {!isMine(change) && (
              <span className="flex size-6 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-foreground">
                {owner.initials}
              </span>
            )}
            Owner: {owner.name}
          </span>
        </div>
      </button>

      <p className="text-sm text-muted-foreground">{change.reason}</p>
      {/* Once the owner approves, their answer is the check. */}
      <CheckLine check={change.check} status={state === "approved" ? "done" : checkStatus} />
      {change.touches.length > 0 && (
        <p className="flex items-start gap-2 text-sm text-muted-foreground">
          <CornerDownRightIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
          Touches {change.touches.join(", ")}, owned by {owner.name}.
        </p>
      )}

      {change.handoff && <HandoffPanel handoff={change.handoff} owner={owner.name} state={state} />}

      {actions.length > 0 && (
        <div className="flex gap-2">
          {actions.map((action, i) => (
            <Button
              key={action}
              size="sm"
              variant={i === 0 ? "default" : "outline"}
              className="min-h-11 flex-1 sm:flex-none"
              onClick={() => onAction(action)}
            >
              {actionLabel(change, action)}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
