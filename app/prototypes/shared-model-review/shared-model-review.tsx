"use client";

import { useState } from "react";

import { ControlPanel, ControlsLayout, useControls } from "@/components/playground/controls";

import { NAMESPACE, controls } from "./data";
import { ReviewSession } from "./review-session";
import type { Autonomy } from "./types";

export function SharedModelReview() {
  const c = useControls(NAMESPACE, controls);
  const [run, setRun] = useState(0);
  const autonomy = c.values.autonomy as Autonomy;

  return (
    <ControlsLayout panel={<ControlPanel controls={c} />}>
      {/* A new key restarts the session whenever the autonomy setting changes. */}
      <ReviewSession key={`${autonomy}-${run}`} autonomy={autonomy} onRestart={() => setRun((r) => r + 1)} />
    </ControlsLayout>
  );
}
