"use client";

import { LockIcon } from "lucide-react";

/** The line the agent won't cross on its own. Dashed, quiet, and lit only while something waits at it. */
export function Horizon({ lit, label }: { lit: number; label: string }) {
  return (
    <div className="relative h-px w-full">
      <div className="absolute inset-0 border-t border-dashed border-border" />
      <div className="absolute inset-0 border-t border-dashed border-[color:var(--loop-accent)]" style={{ opacity: lit }} />
      <span className="absolute top-1/2 right-0 flex -translate-y-1/2 items-center gap-1 bg-card pl-2 text-[11px] text-muted-foreground">
        <LockIcon className="size-3" />
        {label}
      </span>
    </div>
  );
}
