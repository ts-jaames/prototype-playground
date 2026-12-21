import { cn } from "@/lib/utils";

import { inModel } from "./review";
import type { ChangeState } from "./types";

type Props = {
  states: Record<string, ChangeState>;
  selected: string | null;
};

const POCKETS = [
  [78, 62],
  [118, 62],
  [78, 98],
  [118, 98],
];

/** Top-down sketch of the assembly. Parts redraw from the current state of each change. */
export function ModelSketch({ states, selected }: Props) {
  const thin = inModel(states.wall);
  const pockets = inModel(states.pockets);
  const flangeChanged = inModel(states.flange);
  // Hole spacing in mm, drawn at 0.6 sketch units per mm.
  const spacing = (flangeChanged ? 38 : 40) * 0.6;
  const hl = (id: string) => selected === id;

  return (
    <svg viewBox="0 0 320 160" role="img" aria-label="Sketch of the bracket and hinge plate" className="mx-auto h-auto w-full max-w-sm">
      <rect
        x={36}
        y={30}
        width={130}
        height={100}
        rx={6}
        strokeWidth={thin ? 4 : 6}
        className={cn(
          "fill-muted transition-[stroke-width] duration-500 ease-(--ease-smooth)",
          hl("wall") ? "stroke-primary" : thin ? "stroke-chart-2" : "stroke-border",
        )}
      />
      {POCKETS.map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={pockets ? 9 : 0}
          className={cn(
            "fill-background transition-[r] duration-500 ease-(--ease-smooth)",
            hl("pockets") ? "stroke-primary" : "stroke-chart-2",
          )}
          strokeWidth={1.5}
          strokeDasharray={hl("pockets") ? "3 2" : undefined}
        />
      ))}
      <circle cx={150} cy={50} r={4} className="fill-background stroke-border" />
      <circle cx={150} cy={110} r={4} className="fill-background stroke-border" />

      <rect
        x={196}
        y={40}
        width={88}
        height={80}
        rx={6}
        strokeWidth={2}
        strokeDasharray={hl("flange") ? "4 3" : undefined}
        className={cn("fill-card", hl("flange") ? "stroke-primary" : "stroke-border")}
      />
      {[-1, 1].map((side) => (
        <circle
          key={side}
          cx={214}
          cy={80 + (side * spacing) / 2}
          r={4}
          className="fill-background stroke-muted-foreground transition-[cy] duration-500 ease-(--ease-smooth)"
        />
      ))}
      <line x1={166} y1={80} x2={196} y2={80} strokeWidth={2} strokeDasharray="2 3" className="stroke-border" />

      <text x={36} y={150} className="fill-muted-foreground text-[10px]">
        Bracket body · you
      </text>
      <text x={196} y={150} className="fill-muted-foreground text-[10px]">
        Hinge plate · Marco
      </text>
    </svg>
  );
}
