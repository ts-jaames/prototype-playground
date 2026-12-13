"use client";

import { Pointer } from "@/components/playground/loop/pointer";
import { envelope, pathAt, riseStyle, seg } from "@/lib/loop/ease";

import { Answer } from "./answer";
import { CARD, CHECK_MS, CLAIMS, QUESTION, RUNS, T } from "./data";
import { SourceChip } from "./source-chip";

const WORDS = RUNS.reduce((n, r) => n + r.text.split(" ").length, 0);

export function InkScene({ t, size }: { t: number; size: { w: number; h: number } }) {
  const cx = (size.w - CARD.w) / 2;
  const cy = (size.h - CARD.h) / 2;
  const live = 1 - seg(t, T.exit, 260);

  const question = seg(t, T.question, 300);
  const checking = seg(t, T.checking, 260);
  const unconfirmed = CLAIMS[CLAIMS.length - 1];
  const noteAt = unconfirmed.checkAt + CHECK_MS + 250;
  const note = seg(t, noteAt, 320);
  const answerDone = T.answer + WORDS * T.wordStagger + 300;

  // Pointer rests on the one claim nothing backed up, and the reason opens.
  const april = { x: cx + 302, y: cy + 152 };
  const pointer = pathAt(
    t,
    [
      { at: T.tooltipOpen - 900, x: cx + CARD.w + 30, y: cy + CARD.h - 10 },
      { at: T.tooltipOpen - 120, x: april.x, y: april.y },
      { at: T.exit + 200, x: april.x + 90, y: april.y + 140 },
    ],
    700,
  );
  const pointerVisible = envelope(t, T.tooltipOpen - 1100, T.exit + 150, 300, 260);
  const tip = Math.min(seg(t, T.tooltipOpen, 200), 1 - seg(t, T.tooltipClose, 150));

  return (
    <div className="absolute rounded-2xl border border-border bg-card text-card-foreground shadow-sm" style={{ left: cx, top: cy, width: CARD.w, height: CARD.h }}>
      <div style={{ opacity: live }}>
        <div className="absolute top-6 right-6 rounded-2xl rounded-br-md bg-muted px-3.5 py-2 text-[14px] text-foreground" style={riseStyle(question, 6)}>
          {QUESTION}
        </div>

        <div className="absolute inset-x-6 top-[84px]">
          <Answer t={t} />
        </div>

        <div className="absolute inset-x-6" style={{ top: 244, opacity: checking }}>
          <p className="text-[12px] text-muted-foreground">
            {t < answerDone + 2000 && t < unconfirmed.checkAt + CHECK_MS ? "Checking each claim" : "Checked against your sources"}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {CLAIMS.map((c) => (
              <SourceChip key={c.id} claim={c} t={t} />
            ))}
          </div>
        </div>

        <p className="absolute inset-x-6 text-[12px] leading-5 text-[color:var(--loop-accent)]" style={{ top: 306, ...riseStyle(note, 4) }}>
          I couldn’t confirm “in April,” so I left it marked.
        </p>

        <div
          className="absolute z-10 w-52 rounded-lg border border-border bg-popover px-3 py-2 text-[12px] leading-5 text-popover-foreground shadow-lg"
          style={{
            left: april.x - cx - 96,
            top: april.y - cy + 22,
            opacity: tip,
            transform: `translateY(${((1 - tip) * -4).toFixed(2)}px) scale(${(0.97 + tip * 0.03).toFixed(3)})`,
            transformOrigin: "top center",
          }}
        >
          No source mentions a date for Android. Treat it as unconfirmed.
        </div>
      </div>

      <div className="absolute" style={{ left: -cx, top: -cy }}>
        <Pointer t={t} x={pointer.x} y={pointer.y} visible={pointerVisible} />
      </div>
    </div>
  );
}
