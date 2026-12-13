"use client";

import { CheckIcon, MinusIcon } from "lucide-react";

import { riseStyle, seg } from "@/lib/loop/ease";

import { CHECK_MS } from "./data";
import type { Claim } from "./types";

/** A source being checked: a quiet sweep while it reads, then a check, or a dash when nothing backed the claim. */
export function SourceChip({ claim, t }: { claim: Claim; t: number }) {
  const enter = seg(t, claim.checkAt - 200, 260);
  const resolved = t >= claim.checkAt + CHECK_MS;
  const sweep = ((t - claim.checkAt) % 900) / 900;
  const icon = seg(t, claim.checkAt + CHECK_MS, 220);
  const label = claim.source ?? "No source";

  return (
    <span
      className="relative inline-flex h-7 items-center gap-1.5 overflow-hidden rounded-full border border-border px-2.5 text-[12px] text-muted-foreground"
      style={riseStyle(enter, 4)}
    >
      {!resolved && (
        <span
          className="absolute inset-y-0 w-8 bg-foreground/10 blur-md"
          style={{ transform: `translateX(${(sweep * 160 - 40).toFixed(1)}px)` }}
        />
      )}
      <span className="relative grid size-3.5 place-items-center">
        {resolved ? (
          claim.source ? (
            <CheckIcon className="size-3.5 text-[color:var(--loop-accent)]" strokeWidth={2.5} style={{ opacity: icon, transform: `scale(${0.9 + icon * 0.1})` }} />
          ) : (
            <MinusIcon className="size-3.5" style={{ opacity: icon }} />
          )
        ) : (
          <span className="size-1.5 rounded-full bg-muted-foreground" />
        )}
      </span>
      <span className="relative">{label}</span>
    </span>
  );
}
