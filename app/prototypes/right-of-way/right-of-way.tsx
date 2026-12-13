"use client";

import { ControlPanel, ControlsLayout, useControls } from "@/components/playground/controls";
import { LoopPlayer } from "@/components/playground/loop/loop-player";

import { controls as schema, DURATION, NAMESPACE, STILL_AT } from "./data";
import { WayScene } from "./way-scene";

export function RightOfWay() {
  const controls = useControls(NAMESPACE, schema);
  const { speed, paused } = controls.values;

  return (
    <ControlsLayout panel={<ControlPanel controls={controls} />}>
      <LoopPlayer
        duration={DURATION}
        stillAt={STILL_AT}
        speed={speed}
        paused={paused}
        label="An agent is writing a sentence. The person clicks in and types; the agent pauses and dims its unfinished words, then revises them to fit the person's edit."
      >
        {(t, size) => <WayScene t={t} size={size} />}
      </LoopPlayer>
    </ControlsLayout>
  );
}
