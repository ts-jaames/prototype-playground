"use client";

import { easeOut, seg } from "@/lib/loop/ease";

import { CHECK_MS, CLAIMS, RUNS, T } from "./data";

/**
 * The answer, word by word. Every word holds its place from the start, so nothing reflows as
 * it writes in. Words in an unchecked claim settle at a softer ink with a dotted underline;
 * when a source backs the claim the ink firms up and the underline lets go.
 */
export function Answer({ t }: { t: number }) {
  let index = 0;

  return (
    <p className="text-[16px] leading-[1.6] text-foreground">
      {RUNS.map((run, r) => {
        const claim = run.claim === null ? null : CLAIMS[run.claim];
        const confirmedAt = claim ? claim.checkAt + CHECK_MS : 0;
        const firm = claim?.source ? seg(t, confirmedAt, 420, easeOut) : 0;
        const ink = claim ? 0.5 + 0.5 * firm : 1;
        const underline = claim ? 1 - firm : 0;
        const flash = claim?.source ? Math.max(0, 1 - Math.abs(t - confirmedAt - 200) / 500) : 0;

        const words = run.text.split(" ");
        return (
          <span key={r}>
            {words.map((word, w) => {
              const i = index++;
              const p = seg(t, T.answer + i * T.wordStagger, 300);
              const blur = (1 - p) * 2;
              return (
                <span key={w}>
                  <span
                    className="inline-block rounded-[3px]"
                    style={{
                      opacity: p * ink,
                      textDecorationLine: claim ? "underline" : undefined,
                      textDecorationStyle: "dotted",
                      textDecorationThickness: 2,
                      textUnderlineOffset: 5,
                      textDecorationColor: `color-mix(in oklab, var(--loop-accent) ${Math.round(underline * 90)}%, transparent)`,
                      backgroundColor: flash > 0 ? `color-mix(in oklab, var(--loop-accent) ${Math.round(flash * 12)}%, transparent)` : undefined,
                      transform: `translate3d(0, ${((1 - p) * 4).toFixed(2)}px, 0)`,
                      filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined,
                    }}
                  >
                    {word}
                  </span>
                  {w < words.length - 1 || r < RUNS.length - 1 ? " " : null}
                </span>
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
