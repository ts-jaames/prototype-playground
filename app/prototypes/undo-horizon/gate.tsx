"use client";

/** The question at the line. Opens from the row above it; closes faster than it opened. */
export function Gate({
  open,
  body,
  keep,
  go,
  pressed,
}: {
  open: number;
  body: string;
  keep: string;
  go: string;
  pressed: number;
}) {
  return (
    <div
      className="rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg"
      style={{
        opacity: open,
        transform: `translateY(${((1 - open) * -4).toFixed(2)}px) scale(${(0.97 + open * 0.03).toFixed(3)})`,
        transformOrigin: "top center",
      }}
    >
      <p className="text-[13px] leading-5 text-muted-foreground">{body}</p>
      <div className="mt-3 flex justify-end gap-2">
        <span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-[13px] text-foreground">{keep}</span>
        <span
          className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-[13px] font-medium text-primary-foreground"
          style={{ transform: `scale(${(1 - pressed * 0.03).toFixed(3)})` }}
        >
          {go}
        </span>
      </div>
    </div>
  );
}
