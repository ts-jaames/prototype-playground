"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/components/playground/hooks";
import { Button } from "@/components/ui/button";

import { isCaptureMode, useLoopTime } from "./use-loop-time";

type Aspect = "1:1" | "16:9";
const DESIGN: Record<Aspect, { w: number; h: number }> = {
  "1:1": { w: 540, h: 540 },
  "16:9": { w: 960, h: 540 },
};

// The URL doesn't change while a loop is on screen, so there is nothing to subscribe to.
const noSubscribe = () => () => {};
const captureAspect = (): Aspect => (new URLSearchParams(window.location.search).get("aspect") === "16:9" ? "16:9" : "1:1");

/**
 * Plays a timeline-driven scene on a loop inside a fixed design canvas (540×540, or 960×540
 * with `?aspect=16:9` in capture mode) scaled to fit, so the scene looks the same at every size.
 * Reduced motion starts paused on `stillAt`, a frame chosen to explain the idea on its own.
 */
export function LoopPlayer({
  duration,
  stillAt,
  speed = 1,
  paused: pausedSetting = false,
  label,
  children,
}: {
  duration: number;
  stillAt: number;
  speed?: number;
  paused?: boolean;
  label: string;
  children: (t: number, size: { w: number; h: number }) => ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const capture = useSyncExternalStore(noSubscribe, isCaptureMode, () => false);
  const aspect = useSyncExternalStore(noSubscribe, captureAspect, () => "1:1" as Aspect);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? (pausedSetting || reducedMotion);

  const t = useLoopTime(duration, { speed, paused, initial: reducedMotion ? stillAt : 0 });
  const size = DESIGN[capture ? aspect : "1:1"];

  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const fit = () => setScale(Math.min(el.clientWidth / size.w, el.clientHeight / size.h));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [size.w, size.h]);

  const progress = t / duration;

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={frameRef}
        data-loop-stage
        role="img"
        aria-label={label}
        className={
          capture
            ? "fixed inset-0 z-50 overflow-hidden bg-background [--loop-accent:var(--chart-3)] dark:[--loop-accent:var(--chart-1)]"
            : "relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-background [--loop-accent:var(--chart-3)] dark:[--loop-accent:var(--chart-1)]"
        }
      >
        <div
          className="absolute top-1/2 left-1/2"
          style={{ width: size.w, height: size.h, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          {children(t, size)}
        </div>
      </div>

      {!capture && (
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="size-11"
            aria-label={paused ? "Play" : "Pause"}
            onClick={() => setUserPaused(!paused)}
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </Button>
          <div className="relative h-px flex-1 bg-border" aria-hidden>
            <div className="absolute inset-y-0 left-0 w-full origin-left bg-muted-foreground" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      )}
    </div>
  );
}
