"use client";

import { Pointer } from "@/components/playground/loop/pointer";
import { easeInOut, envelope, lerp, pathAt, seg } from "@/lib/loop/ease";

import { CARD, FINAL, GATE, HORIZON_LABEL, LAYOUT, STEPS, T, TITLE } from "./data";
import { Gate } from "./gate";
import { Horizon } from "./horizon";
import { phaseAt } from "./phase";
import { RunStatus } from "./run-status";
import { FinalRow, StepRow } from "./step-row";

const { pad, rowsTop, rowH, rowGap, horizonY, belowY, gateY } = LAYOUT;
const finalSlotY = rowsTop + STEPS.length * (rowH + rowGap);

export function HorizonScene({ t, size }: { t: number; size: { w: number; h: number } }) {
  const cx = (size.w - CARD.w) / 2;
  const cy = (size.h - CARD.h) / 2;
  const { phase, since } = phaseAt(t);
  const live = 1 - seg(t, T.exit, 260);

  // The last step waits at the line, then crosses it only after a person says so.
  const waiting = Math.min(seg(t, T.reach, 260), 1 - seg(t, T.click, 180));
  const gate = Math.min(seg(t, T.gateOpen, 260), 1 - seg(t, T.click + 60, 160));
  const cross = seg(t, T.cross, T.crossMs, easeInOut);
  const finalY = lerp(finalSlotY, belowY, cross);
  const resolved = seg(t, T.resolved, 260);
  const working = t >= T.cross && t < T.resolved;
  const pressed = Math.max(0, 1 - Math.abs(t - T.click - 60) / 120);

  // Pointer: answers the gate, then rests on an earlier Undo to show it's still there.
  const deleteBtn = { x: cx + pad + 322, y: cy + gateY + 66 };
  const undoBtn = { x: cx + CARD.w - pad - 30, y: cy + rowsTop + rowH / 2 + 2 };
  const pointer = pathAt(
    t,
    [
      { at: T.pointerIn, x: cx + CARD.w + 40, y: cy + CARD.h + 30 },
      { at: T.click - 120, x: deleteBtn.x, y: deleteBtn.y },
      { at: T.hoverUndo, x: undoBtn.x, y: undoBtn.y },
      { at: T.hoverEnd + 700, x: cx + CARD.w + 40, y: cy + 150 },
    ],
    800,
  );
  const pointerVisible = envelope(t, T.pointerIn - 800, T.hoverEnd + 700, 300, 300);
  const hover = Math.min(seg(t, T.hoverUndo - 60, 150), 1 - seg(t, T.hoverEnd, 150));

  return (
    <div className="absolute rounded-2xl border border-border bg-card text-card-foreground shadow-sm" style={{ left: cx, top: cy, width: CARD.w, height: CARD.h }}>
      <div className="absolute inset-x-6 top-6 flex items-center justify-between">
        <p className="text-[14px] font-medium text-foreground">{TITLE}</p>
        <RunStatus t={t} phase={phase} since={since} />
      </div>
      <div className="absolute inset-x-6 top-[62px] h-px bg-border" />

      <div style={{ opacity: live }}>
        {STEPS.map((s, i) => (
          <div key={s.label} className="absolute inset-x-3" style={{ top: rowsTop + i * (rowH + rowGap) }}>
            <StepRow t={t} label={s.label} at={s.at} hover={i === 0 ? hover : 0} />
          </div>
        ))}

        <div className="absolute inset-x-3" style={{ top: finalY }}>
          <FinalRow t={t} enterAt={T.queued} waiting={waiting} working={working} resolved={resolved} queued={FINAL.queued} done={FINAL.done} />
        </div>

        <div className="absolute inset-x-6" style={{ top: gateY }}>
          <Gate open={gate} body={GATE.body} keep={GATE.keep} go={GATE.go} pressed={pressed} />
        </div>
      </div>

      <div className="absolute inset-x-6" style={{ top: horizonY }}>
        <Horizon lit={waiting} label={HORIZON_LABEL} />
      </div>

      <div className="absolute" style={{ left: -cx, top: -cy }}>
        <Pointer t={t} x={pointer.x} y={pointer.y} visible={pointerVisible} pressAt={[T.click]} />
      </div>
    </div>
  );
}
