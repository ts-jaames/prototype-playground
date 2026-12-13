"use client";

import { ArrowUpIcon, CheckIcon } from "lucide-react";

import { Pointer } from "@/components/playground/loop/pointer";
import { envelope, pathAt, riseStyle, seg, typedCount, typedEnd } from "@/lib/loop/ease";

import { CARD, LAYOUT, PICKED, REQUEST, ROWS, T, TIMES } from "./data";
import { EchoRowView } from "./echo-row";
import { TimePicker } from "./time-picker";

const TYPE_MS = 48;

export function EchoScene({ t, size }: { t: number; size: { w: number; h: number } }) {
  const cx = (size.w - CARD.w) / 2;
  const cy = (size.h - CARD.h) / 2;

  // Everything that appears during the loop leaves together at the end, back to the first frame.
  const live = 1 - seg(t, T.exit, 260);

  // Composer: typing, then the text lifts out when sent.
  const typed = REQUEST.slice(0, typedCount(t, T.typeStart, REQUEST, TYPE_MS));
  const typingDone = typedEnd(T.typeStart, REQUEST, TYPE_MS);
  const sent = seg(t, T.send, 180);
  const composerText = t < T.send + 180 ? typed : "";
  const caretOn = t < T.send && (t < T.typeStart || t > typingDone) ? Math.floor(t / 530) % 2 === 0 : t < T.send;
  const sendPress = 1 - 0.06 * Math.max(0, 1 - Math.abs(t - T.send) / 90);
  const sendReady = seg(t, typingDone, 160);

  // Echo
  const quote = seg(t, T.quote, 300);
  const label = seg(t, T.rows - 120, 260);
  const action = seg(t, T.rows + ROWS.length * T.rowStagger + 300, 300);
  const actionOut = seg(t, T.done - 120, 160);
  const done = seg(t, T.done, 320);
  const pressMove = 1 - 0.03 * Math.max(0, 1 - Math.abs(t - T.confirm - 60) / 110);

  // Pointer
  const guessY = cy + LAYOUT.rowsTop + 2 * LAYOUT.rowGap;
  const pickerTop = guessY + 44;
  const pointer = pathAt(
    t,
    [
      { at: T.pointerIn, x: cx + CARD.w + 40, y: cy + CARD.h + 30 },
      { at: T.openPicker - 70, x: cx + LAYOUT.meantX + 34, y: guessY + 13 },
      { at: T.pick - 70, x: cx + LAYOUT.meantX + 40, y: pickerTop + 4 + 2 * 32 + 16 },
      { at: T.confirm - 70, x: cx + LAYOUT.pad + 46, y: cy + LAYOUT.actionY + 18 },
      { at: T.done + 900, x: cx + LAYOUT.pad + 150, y: cy + LAYOUT.actionY + 70 },
    ],
    620,
  );
  const pointerVisible = envelope(t, T.pointerIn - 300, T.exit + 200, 300, 260);
  const hoverIndex = t > T.pick - 200 ? 2 : 1;

  return (
    <div className="absolute rounded-2xl border border-border bg-card text-card-foreground shadow-sm" style={{ left: cx, top: cy, width: CARD.w, height: CARD.h }}>
      <div style={{ opacity: live }}>
        {/* What they asked, kept in view while the echo plays back */}
        <div className="absolute inset-x-6 top-6" style={riseStyle(quote, 6)}>
          <p className="text-[12px] text-muted-foreground">You asked</p>
          <p className="mt-1 text-[14px] text-foreground">{REQUEST}</p>
        </div>

        <p className="absolute left-6 text-[12px] text-muted-foreground" style={{ top: LAYOUT.rowsTop - 30, ...riseStyle(label, 4) }}>
          Here’s what I understood
        </p>

        {ROWS.map((row, i) => {
          const isTime = row.guess;
          return (
            <div key={row.said} className="absolute inset-x-0" style={{ top: LAYOUT.rowsTop + i * LAYOUT.rowGap }}>
              <EchoRowView
                row={row}
                t={t}
                start={T.rows + i * T.rowStagger}
                meant={isTime && t >= T.pick + 120 ? PICKED : row.meant}
                note={isTime && t >= T.pick + 120 ? "you set this" : row.note}
                swapAt={isTime ? T.pick + 120 : undefined}
              />
            </div>
          );
        })}

        <div className="absolute" style={{ left: LAYOUT.meantX, top: LAYOUT.rowsTop + 2 * LAYOUT.rowGap + 44 }}>
          <TimePicker t={t} openAt={T.openPicker + 40} closeAt={T.pick + 100} times={TIMES} current={t < T.pick + 120 ? "2:00 PM" : PICKED} hoverIndex={hoverIndex} />
        </div>

        {/* Nothing changes until the person says so */}
        <div className="absolute inset-x-6 flex items-center gap-3" style={{ top: LAYOUT.actionY, opacity: action * (1 - actionOut) }}>
          <span
            className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[13px] font-medium text-primary-foreground"
            style={{ transform: `scale(${pressMove})` }}
          >
            Move it
          </span>
          <span className="text-[12px] text-muted-foreground">Nothing changes until you say so.</span>
        </div>
        <div className="absolute inset-x-6 flex items-center gap-2.5" style={{ top: LAYOUT.actionY + 6, ...riseStyle(done, 5) }}>
          <span className="grid size-5 place-items-center rounded-full bg-[color:var(--loop-accent)] text-background">
            <CheckIcon className="size-3" strokeWidth={3} />
          </span>
          <span className="text-[13px] text-foreground">
            Moved to Fri, Dec 18 at 3:30 PM. <span className="text-muted-foreground">Nothing else changed.</span>
          </span>
        </div>
      </div>

      {/* Composer */}
      <div className="absolute inset-x-6 flex h-11 items-center gap-2 rounded-full border border-border bg-background pr-1.5 pl-4" style={{ top: LAYOUT.composerY }}>
        <span className="relative flex-1 truncate text-[14px]">
          {composerText ? (
            <span className="text-foreground" style={{ opacity: 1 - sent }}>
              {composerText}
            </span>
          ) : (
            <span className="text-muted-foreground">Ask for anything</span>
          )}
          <span
            className="ml-px inline-block h-4 w-px translate-y-[3px] bg-foreground"
            style={{ opacity: caretOn && t < T.send ? 1 : 0 }}
          />
        </span>
        <span
          className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground"
          style={{ opacity: 0.35 + 0.65 * sendReady * (1 - sent), transform: `scale(${sendPress})` }}
        >
          <ArrowUpIcon className="size-4" />
        </span>
      </div>

      <div className="absolute" style={{ left: -cx, top: -cy }}>
        <Pointer t={t} x={pointer.x} y={pointer.y} visible={pointerVisible} pressAt={[T.openPicker, T.pick, T.confirm]} />
      </div>
    </div>
  );
}
