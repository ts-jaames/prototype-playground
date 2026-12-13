# Undo Horizon

## What It Does
An agent's finished steps stack up, each keeping its Undo, above a dashed line marked 'Can't be undone past here'. The one step that can't be taken back (deleting files) stops at the line, outlined, and waits. A person chooses Delete; only then does the step cross the line and settle below it, locked. The earlier steps still offer Undo afterwards. Reversibility becomes a place on the screen.

## Architecture
```
LoopPlayer (components/playground/loop)
   │  useLoopTime(): rAF clock, or seek(ms) in capture mode
   ▼
t (ms, 0..DURATION)
   │
   ▼
HorizonScene(t, size)  pure: every element's opacity/position is a function of t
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
- The horizon is always present, so the boundary is visible before anything reaches it. It lights in the accent only while a step waits at it.
- The question opens from the waiting row and closes faster than it opened; the step then moves across the line with ease-in-out and works while it crosses.
- `phase.ts` derives the run status (Working, Waiting for you, Done) from time; the label crossfades in place.

## Key Dependencies
Shared loop player and pointer (`components/playground/loop`), shared timing helpers (`lib/loop/ease.ts`), shared control panel, `lucide-react` icons. No animation library.

## Component Tree
```
UndoHorizon
├── ControlsLayout (panel: ControlPanel)
└── LoopPlayer
    └── HorizonScene
        ├── header (title + RunStatus)
        ├── StepRow × 3 (check, label, Undo)
        ├── FinalRow (waits at the line, then locked)
        ├── Gate (Keep them / Delete)
        ├── Horizon
        └── Pointer
```

## Error Handling
No network or storage. Time is clamped and wrapped by the player, so any `t` renders a valid frame. Seeking in capture mode renders synchronously (`flushSync`) so a screenshot never catches a half-updated frame.

## File Structure
```
undo-horizon/
├── page.tsx
├── undo-horizon.tsx
├── horizon-scene.tsx
├── step-row.tsx
├── gate.tsx
├── horizon.tsx
├── phase.ts
├── data.ts
├── types.ts
├── metadata.json
└── HOW_IT_WORKS.md
```
