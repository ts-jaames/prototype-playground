import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";

import { Spinner } from "@/components/ui/spinner";

import type { Check } from "./types";

export type CheckStatus = "idle" | "running" | "done";

/** What the agent verified. A missing check can be run on request, and the result replaces the warning. */
export function CheckLine({ check, status }: { check: Check; status: CheckStatus }) {
  if (status === "running") {
    return (
      <p className="flex items-start gap-2 text-sm text-muted-foreground" aria-live="polite">
        <Spinner className="mt-0.5 size-4 shrink-0" />
        Running the stress check…
      </p>
    );
  }
  const ran = check.ran || status === "done";
  const text = status === "done" && check.onRun ? check.onRun : check.text;
  return (
    <p className="flex items-start gap-2 text-sm" aria-live="polite">
      {ran ? (
        <CircleCheckIcon className="mt-0.5 size-4 shrink-0 text-chart-2" aria-label="Checked" />
      ) : (
        <CircleAlertIcon className="mt-0.5 size-4 shrink-0 text-chart-1" aria-label="Not checked" />
      )}
      {text}
    </p>
  );
}
