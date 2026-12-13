"use client";

import { ControlPanel, ControlsLayout, useControls } from "@/components/playground/controls";
import { LoopPlayer } from "@/components/playground/loop/loop-player";

import { controls as schema, DURATION, NAMESPACE, STILL_AT } from "./data";
import { HorizonScene } from "./horizon-scene";

export function UndoHorizon() {
  const controls = useControls(NAMESPACE, schema);
  const { speed, paused } = controls.values;

  return (
    <ControlsLayout panel={<ControlPanel controls={controls} />}>
      <LoopPlayer
        duration={DURATION}
        stillAt={STILL_AT}
        speed={speed}
        paused={paused}
        label="An agent finishes three steps that each keep an Undo. The fourth would delete files for good, so it stops at a dashed line and waits until a person chooses to delete."
      >
        {(t, size) => <HorizonScene t={t} size={size} />}
      </LoopPlayer>
    </ControlsLayout>
  );
}
