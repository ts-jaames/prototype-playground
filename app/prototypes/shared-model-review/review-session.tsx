"use client";

import { RotateCcwIcon } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { ActivityLog } from "./activity-log";
import { ChangeRow } from "./change-row";
import { CHANGES, MODEL, PARTS, PEOPLE, REQUEST } from "./data";
import { ModelSketch } from "./model-sketch";
import { initialStates, isMine, modelGrams, nextState, openCount, ownerOf } from "./review";
import type { Action, Autonomy, Change, ChangeState, LogEntry } from "./types";

function agentEntry(change: Change, state: ChangeState): string {
  const part = PARTS[change.partId].name;
  if (state === "applied") return `Changed ${change.label.toLowerCase()} on ${part}: ${change.before} → ${change.after}.`;
  if (!isMine(change)) return `Proposed ${change.label.toLowerCase()} for ${PEOPLE[ownerOf(change)].name}'s ${part}. Didn't apply it.`;
  return `Proposed ${change.label.toLowerCase()} on ${part}.`;
}

function userEntry(change: Change, action: Action): string {
  const label = change.label.toLowerCase();
  const part = PARTS[change.partId].name;
  switch (action) {
    case "keep":
      return `Kept ${label} on ${part}.`;
    case "undo":
      return `Undid ${label}. ${part} is back to ${change.before}.`;
    case "apply":
      return `Applied ${label} on ${part}.`;
    case "dismiss":
      return `Dismissed ${label}.`;
    case "send":
      return `Asked ${PEOPLE[ownerOf(change)].name} to review ${label} on ${part}.`;
  }
}

export function ReviewSession({ autonomy, onRestart }: { autonomy: Autonomy; onRestart: () => void }) {
  const [states, setStates] = useState(() => initialStates(autonomy));
  const [selected, setSelected] = useState<string | null>(null);
  const nextId = useRef(CHANGES.length);
  const [log, setLog] = useState<LogEntry[]>(() =>
    CHANGES.map((c, i) => ({ id: i, who: "Agent", text: agentEntry(c, initialStates(autonomy)[c.id]) })),
  );

  // The agent's own summary describes what it did at the start, so it doesn't change as you review.
  const [applied] = useState(() => Object.values(initialStates(autonomy)).filter((st) => st === "applied").length);
  const grams = modelGrams(states);
  const open = openCount(states);

  function act(change: Change, action: Action) {
    setStates((s) => ({ ...s, [change.id]: nextState(action) }));
    setSelected(change.id);
    nextId.current += 1;
    const id = nextId.current;
    setLog((l) => [...l, { id, who: "You", text: userEntry(change, action) }]);
  }

  const summary =
    autonomy === "apply-own"
      ? `I applied ${applied} ${applied === 1 ? "change" : "changes"} to your Bracket body. The hinge change is Marco's part, so I left it as a proposal.`
      : `I'm proposing ${CHANGES.length} changes. Nothing in the model has changed yet.`;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">You asked</p>
        <h1 className="text-lg font-medium">{REQUEST}</h1>
        <p className="text-sm text-muted-foreground">{summary}</p>
      </header>

      <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <span className="font-medium">
            {MODEL.name} · v{MODEL.version}
            {grams !== MODEL.baseGrams && ` → v${MODEL.version + 1} draft`}
          </span>
          <span className="tabular-nums text-muted-foreground">
            {MODEL.baseGrams} g → <span className="text-foreground">{grams} g</span>
          </span>
        </div>
        <ModelSketch states={states} selected={selected} />
        <p className="text-sm text-muted-foreground">
          {open === 0 ? "Nothing is waiting on you." : `${open} ${open === 1 ? "change is" : "changes are"} waiting on you.`}
        </p>
      </section>

      <ul className="flex flex-col gap-3">
        {CHANGES.map((change) => (
          <li key={change.id}>
            <ChangeRow
              change={change}
              state={states[change.id]}
              selected={selected === change.id}
              onSelect={() => setSelected((s) => (s === change.id ? null : change.id))}
              onAction={(action) => act(change, action)}
            />
          </li>
        ))}
      </ul>

      <ActivityLog entries={log} />

      <Button variant="ghost" size="sm" className="min-h-11 self-start" onClick={onRestart}>
        <RotateCcwIcon />
        Start over
      </Button>
    </div>
  );
}
