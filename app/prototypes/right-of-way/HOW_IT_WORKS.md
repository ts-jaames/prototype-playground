# Right of Way

## What It Does
An agent is writing in a shared doc when the person clicks in and starts typing. The agent yields at once: its unfinished words dim, its caret stops, and its status says 'Paused for you'. When the person clicks away, the agent reads the edit, removes the words that no longer fit, and finishes the sentence so it agrees with what the person wrote. The person always has the right of way.

## Architecture
```
LoopPlayer (components/playground/loop)
   │  useLoopTime(): rAF clock, or seek(ms) in capture mode
   ▼
t (ms, 0..DURATION)
   │
   ▼
WayScene(t, size)  pure: every element's opacity/position is a function of t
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
- `agent.ts` is a pure function `agentAt(t)` that returns the agent's text, phase (writing, yielding, resuming, done) and presence. Backspacing and rewriting are derived from it, not stored.
- While yielding, the agent's pending words drop in opacity with a slight blur and its avatar dims; the person's caret and text are full strength.
- The status label crossfades in place in the header, so nothing in the paragraph moves.

## Key Dependencies
Shared loop player and pointer (`components/playground/loop`), shared timing helpers (`lib/loop/ease.ts`), shared control panel, `lucide-react` icons. No animation library.

## Component Tree
```
RightOfWay
├── ControlsLayout (panel: ControlPanel)
└── LoopPlayer
    └── WayScene
        ├── header (title + AgentStatus with avatars)
        ├── paragraph (person's insert + agent's pending text + AgentCaret)
        └── Pointer
```

## Error Handling
No network or storage. Time is clamped and wrapped by the player, so any `t` renders a valid frame. Seeking in capture mode renders synchronously (`flushSync`) so a screenshot never catches a half-updated frame.

## File Structure
```
right-of-way/
├── page.tsx
├── right-of-way.tsx
├── way-scene.tsx
├── agent.ts
├── agent-caret.tsx
├── agent-status.tsx
├── data.ts
├── types.ts
├── metadata.json
└── HOW_IT_WORKS.md
```
