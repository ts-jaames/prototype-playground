import { Collapse } from "@/components/playground/collapse";
import { Spinner } from "@/components/ui/spinner";

import type { ChangeState, Handoff } from "./types";

/** The note the agent drafts for a part's owner, then the owner's answer. Inline, so the row stays the place where it happens. */
export function HandoffPanel({ handoff, owner, state }: { handoff: Handoff; owner: string; state: ChangeState }) {
  const show = state === "drafting" || state === "sent" || state === "approved";
  if (!show) return null;

  return (
    <Collapse>
      <div className="flex flex-col gap-3 rounded-lg bg-muted p-3 text-sm">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">
            {state === "drafting" ? `Draft to ${owner}` : `Sent to ${owner}`}
          </span>
          {handoff.note.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {state === "sent" && (
          <p className="flex items-center gap-2 text-muted-foreground" aria-live="polite">
            <Spinner className="size-4" />
            Waiting on {owner}
          </p>
        )}
        {state === "approved" && (
          <Collapse>
            <p className="border-l-2 border-chart-2 pl-3" aria-live="polite">
              <span className="text-muted-foreground">{owner}: </span>
              {handoff.reply}
            </p>
          </Collapse>
        )}
      </div>
    </Collapse>
  );
}
