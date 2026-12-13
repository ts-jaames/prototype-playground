"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

declare global {
  interface Window {
    /** Set in capture mode (`?capture=1`) so a script can step the loop frame by frame. */
    __loop?: { duration: number; seek: (ms: number) => void; ready: boolean };
  }
}

export function isCaptureMode(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("capture");
}

/**
 * Time in ms within a looping timeline of `duration`. Real time by default; paused holds the
 * current frame. In capture mode the clock is driven from outside through `window.__loop.seek`,
 * so every frame of a recording is exact and the last frame meets the first.
 */
export function useLoopTime(
  duration: number,
  { speed = 1, paused = false, initial = 0 }: { speed?: number; paused?: boolean; initial?: number } = {},
): number {
  const [t, setT] = useState(initial);
  const tRef = useRef(initial);
  const speedRef = useRef(speed);
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    if (!isCaptureMode()) return;
    const seek = (ms: number) => {
      const next = ((ms % duration) + duration) % duration;
      tRef.current = next;
      flushSync(() => setT(next));
    };
    window.__loop = { duration, seek, ready: true };
    return () => {
      delete window.__loop;
    };
  }, [duration]);

  useEffect(() => {
    if (paused || isCaptureMode()) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last); // a backgrounded tab shouldn't jump the timeline
      last = now;
      tRef.current = (tRef.current + dt * speedRef.current) % duration;
      setT(tRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, duration]);

  return t;
}
