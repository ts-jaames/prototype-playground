# Intent Echo

## What It Does
Before an agent acts on a request, it reflects back what it understood, phrase by phrase: what you said on the left, what it took that to mean on the right, and where each meaning came from. The one part it guessed is marked, and you fix it with a single tap before anything changes. The point is to make the agent's interpretation visible and cheap to correct.

## Architecture
```
LoopPlayer (components/playground/loop)
   │  useLoopTime(): rAF clock, or seek(ms) in capture mode
   ▼
t (ms, 0..DURATION)
   │
   ▼
EchoScene(t, size)  pure: every element's opacity/position is a function of t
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
- Each row crossfades from the person's phrase to the agent's reading, with a dashed connector between them. A guess gets a dotted accent underline and a 'my guess' note.
- The time picker opens from the guessed value (transform-origin at the trigger) and the pick crossfades into the row.
- Nothing changes until 'Move it' is pressed, and the confirmation names exactly what changed.

## Key Dependencies
Shared loop player and pointer (`components/playground/loop`), shared timing helpers (`lib/loop/ease.ts`), shared control panel, `lucide-react` icons. No animation library.

## Component Tree
```
IntentEcho
├── ControlsLayout (panel: ControlPanel)
└── LoopPlayer
    └── EchoScene
        ├── request bubble + 'Here's what I understood'
        ├── EchoRow × 3 (said → meant, guess marked)
        ├── TimePicker
        ├── action + confirmation
        ├── composer (typed request)
        └── Pointer
```

## Error Handling
No network or storage. Time is clamped and wrapped by the player, so any `t` renders a valid frame. Seeking in capture mode renders synchronously (`flushSync`) so a screenshot never catches a half-updated frame.

## File Structure
```
intent-echo/
├── page.tsx
├── intent-echo.tsx
├── echo-scene.tsx
├── echo-row.tsx
├── time-picker.tsx
├── data.ts
├── types.ts
├── metadata.json
└── HOW_IT_WORKS.md
```
