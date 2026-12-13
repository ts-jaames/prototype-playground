# Confidence Ink

## What It Does
An answer writes itself in, and the specific claims in it (a number, a name, a date) arrive softer than the rest. As each claim is checked against a source it firms up to full ink and its source chip shows a check. The one claim nothing backs stays soft and marked, and hovering it says why. Confidence is shown in the text itself, not in a separate score.

## Architecture
```
LoopPlayer (components/playground/loop)
   │  useLoopTime(): rAF clock, or seek(ms) in capture mode
   ▼
t (ms, 0..DURATION)
   │
   ▼
InkScene(t, size)  pure: every element's opacity/position is a function of t
   │
   ▼
lib/loop/ease.ts: seg(), envelope(), typedCount(), pathAt(), riseStyle()
```

## Frontend
- Timeline-driven: the scene is a pure function of time, so the loop is seamless and a capture is frame-exact. `?capture=1&aspect=1:1|16:9` hides the chrome and exposes `window.__loop = { duration, seek(ms), ready }` for recording.
- Motion follows the playground rules: strong ease-out to enter, ease-in-out to move, exits faster than entrances, no bounce, entrances from scale ≥ 0.95 and opacity, blur ≤ 2px on crossfades. Only transform, opacity and filter animate.
- Colors are tokens only. The accent is `--loop-accent` (chart-3 in light, chart-1 in dark), set on the stage.
- Controls: speed and pause (shared control panel with Reset and Randomize).
- Reduced motion: the player starts paused on a still frame that tells the whole story (`STILL_AT`), with a play button to run it.
- The stage has `role="img"` and an `aria-label` that describes the loop in words.
- Words enter one by one with a short rise and ≤2px blur. Claim words render at half ink with a dotted accent underline, then firm up with a brief highlight when their check resolves.
- Source chips show a quiet sweep while checking, then a check or a dash. 'No source' is shown, not hidden.
- A plain sentence states what couldn't be confirmed, so the meaning doesn't depend on reading the styling.

## Key Dependencies
Shared loop player and pointer (`components/playground/loop`), shared timing helpers (`lib/loop/ease.ts`), shared control panel, `lucide-react` icons. No animation library.

## Component Tree
```
ConfidenceInk
├── ControlsLayout (panel: ControlPanel)
└── LoopPlayer
    └── InkScene
        ├── question bubble
        ├── Answer (word runs, claim styling)
        ├── SourceChip × 3
        ├── unconfirmed note + tooltip
        └── Pointer
```

## Error Handling
No network or storage. Time is clamped and wrapped by the player, so any `t` renders a valid frame. Seeking in capture mode renders synchronously (`flushSync`) so a screenshot never catches a half-updated frame.

## File Structure
```
confidence-ink/
├── page.tsx
├── confidence-ink.tsx
├── ink-scene.tsx
├── answer.tsx
├── source-chip.tsx
├── data.ts
├── types.ts
├── metadata.json
└── HOW_IT_WORKS.md
```
