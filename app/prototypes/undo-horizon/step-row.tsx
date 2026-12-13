"use client";

import { CheckIcon, LockIcon, Trash2Icon } from "lucide-react";

import { riseStyle, seg } from "@/lib/loop/ease";

/** A finished, reversible step: check, label, and an Undo that stays available. */
export function StepRow({ t, label, at, hover }: { t: number; label: string; at: number; hover: number }) {
  const enter = seg(t, at, 320);
  const check = seg(t, at + 140, 260);
  const undo = seg(t, at + 220, 260);
  return (
    <div className="flex h-10 items-center gap-2.5 rounded-lg px-3" style={riseStyle(enter, 6)}>
      <span className="grid size-5 place-items-center rounded-full bg-[color:var(--loop-accent)]/15" style={{ opacity: check }}>
        <CheckIcon className="size-3 text-[color:var(--loop-accent)]" strokeWidth={2.75} style={{ transform: `scale(${(0.9 + check * 0.1).toFixed(3)})` }} />
      </span>
      <span className="flex-1 text-[14px] text-foreground">{label}</span>
      <span
        className="relative inline-flex h-7 items-center rounded-md border border-border px-2.5 text-[12px] text-muted-foreground"
        style={{ opacity: undo }}
      >
        <span className="absolute inset-0 rounded-md bg-accent" style={{ opacity: hover }} />
        <span className="relative" style={{ color: hover > 0.5 ? "var(--foreground)" : undefined }}>
          Undo
        </span>
      </span>
    </div>
  );
}

/**
 * The step that can't be taken back. It waits at the horizon with an outline,
 * works while it crosses, then settles below the line locked.
 */
export function FinalRow({
  t,
  enterAt,
  waiting,
  working,
  resolved,
  queued,
  done,
}: {
  t: number;
  enterAt: number;
  waiting: number;
  working: boolean;
  resolved: number;
  queued: string;
  done: string;
}) {
  const enter = seg(t, enterAt, 320);
  const sweep = ((t - enterAt) % 900) / 900;
  return (
    <div className="relative flex h-10 items-center gap-2.5 overflow-hidden rounded-lg px-3" style={riseStyle(enter, 6)}>
      <span
        className="absolute inset-0 rounded-lg border border-dashed border-[color:var(--loop-accent)] bg-[color:var(--loop-accent)]/5"
        style={{ opacity: waiting }}
      />
      {working && (
        <span className="absolute inset-y-0 w-12 bg-foreground/5 blur-md" style={{ transform: `translateX(${(sweep * 460 - 80).toFixed(1)}px)` }} />
      )}
      <span className="relative grid size-5 place-items-center">
        <span className="absolute size-2 rounded-full border border-muted-foreground" style={{ opacity: 1 - resolved }} />
        <Trash2Icon className="absolute size-3.5 text-muted-foreground" style={{ opacity: resolved }} />
      </span>
      <span className="relative flex-1 text-[14px]">
        <span className="absolute inset-0 text-muted-foreground" style={{ opacity: 1 - resolved }}>
          {queued}
        </span>
        <span className="text-foreground" style={{ opacity: resolved }}>
          {done}
        </span>
      </span>
      <span className="relative inline-flex items-center gap-1.5 text-[12px] text-muted-foreground" style={{ opacity: resolved }}>
        <LockIcon className="size-3" />
        Can’t undo
      </span>
    </div>
  );
}
