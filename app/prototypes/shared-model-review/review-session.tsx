"use client";

import { RotateCcwIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { ActivityLog } from "./activity-log";
import { ChangeRow } from "./change-row";
import type { CheckStatus } from "./check-line";
import { CHANGES, MODEL, PARTS, PEOPLE, REQUEST } from "./data";
import { ModelSketch } from "./model-sketch";
import { initialStates, isMine, modelGrams, nextState, openCount, ownerOf, percentSaved } from "./review";
import type { Action, Autonomy, Change, ChangeState, LogEntry } from "./types";

function agentEntry(change: Change, state: ChangeState): string {
  const part = PARTS[change.partId].name;
  if (state === "applied") return `Changed ${change.label.toLowerCase()} on ${part}: ${change.before} → ${change.after}.`;
  if (!isMine(change)) return `Proposed ${change.label.toLowerCase()} for ${PEOPLE[ownerOf(change)].name}'s ${part}. Didn't apply it.`;
  return `Proposed ${change.label.toLowerCase()} on ${part}.`;
}

const CHECK_MS = 1400;
const REPLY_MS = 2600;

function userEntry(change: Change, action: Action): string | null {
  const label = change.label.toLowerCase();
  const part = PARTS[change.partId].name;
  const owner = PEOPLE[ownerOf(change)].name;
  switch (action) {
    case "check":
      return `Asked for a stress check on ${label}.`;
    case "confirm-send":
      return `Sent ${owner} a note about ${label} on ${part}.`;
    case "cancel":
      return null;
    case "keep":
      return `Kept ${label} on ${part}.`;
    case "undo":
      return `Undid ${label}. ${part} is back to ${change.before}.`;
    case "apply":
      return `Applied ${label} on ${part}.`;
    case "dismiss":
      return `Dismissed ${label}.`;
    case "send":
      return null;
  }
}

export function ReviewSession({ autonomy, onRestart }: { autonomy: Autonomy; onRestart: () => void }) {
  const [states, setStates] = useState(() => initialStates(autonomy));
  const [selected, setSelected] = useState<string | null>(null);
  const [checks, setChecks] = useState<Record<string, CheckStatus>>({});
  const nextId = useRef(CHANGES.length);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  function addLog(who: string, text: string) {
    nextId.current += 1;
    const id = nextId.current;
    setLog((l) => [...l, { id, who, text }]);
  }
  function later(ms: number, fn: () => void) {
    timers.current.push(window.setTimeout(fn, ms));
  }
  const [log, setLog] = useState<LogEntry[]>(() =>
    CHANGES.map((c, i) => ({ id: i, who: "Agent", text: agentEntry(c, initialStates(autonomy)[c.id]) })),
  );

  // The agent's own summary describes what it did at the start, so it doesn't change as you review.
  const [applied] = useState(() => Object.values(initialStates(autonomy)).filter((st) => st === "applied").length);
  const grams = modelGrams(states);
  const open = openCount(states);

  function act(change: Change, action: Action) {
    setSelected(change.id);
    const entry = userEntry(change, action);
    if (entry) addLog("You", entry);

    if (action === "check") {
      setChecks((c) => ({ ...c, [change.id]: "running" }));
      later(CHECK_MS, () => {
        setChecks((c) => ({ ...c, [change.id]: "done" }));
        if (change.check.onRun) addLog("Agent", change.check.onRun);
      });
      return;
    }

    setStates((s) => ({ ...s, [change.id]: nextState(action) }));

    if (action === "confirm-send" && change.handoff) {
      const owner = PEOPLE[ownerOf(change)].name;
      const reply = change.handoff.reply;
      later(REPLY_MS, () => {
        setStates((s) => (s[change.id] === "sent" ? { ...s, [change.id]: "approved" } : s));
        addLog(owner, reply);
        addLog("Agent", `Applied ${change.label.toLowerCase()} after ${owner} approved it.`);
      });
    }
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
            {grams !== MODEL.baseGrams && <span> · {percentSaved(grams)}% lighter</span>}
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
              checkStatus={checks[change.id] ?? "idle"}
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
