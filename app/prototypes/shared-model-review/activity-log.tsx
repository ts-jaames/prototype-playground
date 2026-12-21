import { Collapse } from "@/components/playground/collapse";

import type { LogEntry } from "./types";

/** Newest first. Each entry animates in so the list never jumps. */
export function ActivityLog({ entries }: { entries: LogEntry[] }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">History</h2>
      <ol className="flex flex-col">
        {[...entries].reverse().map((e) => (
          <li key={e.id}>
            <Collapse>
              <p className="flex gap-2 py-1 text-sm">
                <span className="w-14 shrink-0 text-muted-foreground">{e.who}</span>
                <span>{e.text}</span>
              </p>
            </Collapse>
          </li>
        ))}
      </ol>
    </section>
  );
}
