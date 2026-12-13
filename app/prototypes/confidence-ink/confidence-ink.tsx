"use client";

import { ControlPanel, ControlsLayout, useControls } from "@/components/playground/controls";
import { LoopPlayer } from "@/components/playground/loop/loop-player";

import { controls as schema, DURATION, NAMESPACE, STILL_AT } from "./data";
import { InkScene } from "./ink-scene";

export function ConfidenceInk() {
  const controls = useControls(NAMESPACE, schema);
  const { speed, paused } = controls.values;

  return (
    <ControlsLayout panel={<ControlPanel controls={controls} />}>
      <LoopPlayer
        duration={DURATION}
        stillAt={STILL_AT}
        speed={speed}
        paused={paused}
        label="An answer writes in. Two softer claims firm up as sources confirm them; one stays marked because nothing backs it."
      >
        {(t, size) => <InkScene t={t} size={size} />}
      </LoopPlayer>
    </ControlsLayout>
  );
}
