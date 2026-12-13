"use client";

import { ControlPanel, ControlsLayout, useControls } from "@/components/playground/controls";
import { LoopPlayer } from "@/components/playground/loop/loop-player";

import { controls as schema, DURATION, NAMESPACE, STILL_AT } from "./data";
import { EchoScene } from "./echo-scene";

export function IntentEcho() {
  const controls = useControls(NAMESPACE, schema);
  const { speed, paused } = controls.values;

  return (
    <ControlsLayout panel={<ControlPanel controls={controls} />}>
      <LoopPlayer
        duration={DURATION}
        stillAt={STILL_AT}
        speed={speed}
        paused={paused}
        label="An agent plays a request back with its guesses filled in. The person changes the guessed time before confirming."
      >
        {(t, size) => <EchoScene t={t} size={size} />}
      </LoopPlayer>
    </ControlsLayout>
  );
}
