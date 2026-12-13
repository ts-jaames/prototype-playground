"use client";

import { CheckIcon } from "lucide-react";

import { easeOut, seg } from "@/lib/loop/ease";

/** A small list of times that opens under the guessed time. Opens from its top edge, closes faster than it opens. */
export function TimePicker({
  t,
  openAt,
  closeAt,
  times,
  current,
  hoverIndex,
}: {
  t: number;
  openAt: number;
  closeAt: number;
  times: readonly string[];
  current: string;
  hoverIndex: number;
}) {
  const open = Math.min(seg(t, openAt, 200, easeOut), 1 - seg(t, closeAt, 150, easeOut));
  if (open <= 0) return null;

  return (
    <div
      className="absolute z-10 w-32 rounded-lg border border-border bg-popover p-1 shadow-lg"
      style={{
        opacity: open,
        transform: `translateY(${((1 - open) * -4).toFixed(2)}px) scale(${(0.97 + open * 0.03).toFixed(3)})`,
        transformOrigin: "top left",
      }}
    >
      {times.map((time, i) => (
        <div
          key={time}
          className={
            i === hoverIndex
              ? "flex h-8 items-center justify-between rounded-md bg-accent px-2 text-[13px] text-accent-foreground"
              : "flex h-8 items-center justify-between rounded-md px-2 text-[13px] text-popover-foreground"
          }
        >
          {time}
          {time === current && <CheckIcon className="size-3.5 text-muted-foreground" />}
        </div>
      ))}
    </div>
  );
}
