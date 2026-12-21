# Shared Model Review — How It Works

## What It Does

An agent has been asked to make a shared design lighter. It applies changes only to parts the person owns, runs a missing check when asked, and hands changes to someone else's part to that owner with a short note. Each change shows what moved, who owns the part, whether it was checked and what it touches.

## Architecture

```
useControls ("pp:shared-model-review:controls")
      │ autonomy: apply-own | propose-all
      ▼
SharedModelReview ──► ControlsLayout ──► ControlPanel
      │ key = autonomy + run (restarts the session)
      ▼
ReviewSession
  states: changeId → proposed | applied | kept | undone | drafting | sent | approved | dismissed
  checks: changeId → idle | running | done   (agent runs a missing check on request)
  log:    agent, person and owner history
  timers: check result (1.4 s), owner reply (2.6 s), cleared on unmount
      │
      ├─► ModelSketch   (redraws parts from states: wall, pockets, flange spacing)
      ├─► ChangeRow ×3  (actionsFor(change, state, checked) → Run check, Keep/Undo, Apply/Dismiss, Ask owner → Send/Cancel)
      │     ├─ CheckLine     (warning → running → result)
      │     └─ HandoffPanel  (draft note → waiting → owner's reply)
      └─► ActivityLog
review.ts (pure): initialState, actionsFor, nextState, modelGrams, percentSaved, openCount
```

Shaped as an MCP App, following Autodesk's public `aps-mcp-app-example` (a tool result plus a `ui://` resource rendered in the chat, with app-side tools the model can call). Here the review panel would be the `ui://` resource, the change list would come from the tool that edited the design, and Keep, Undo and Ask owner would call server tools. This prototype runs on sample data in the browser only; it is not connected to an MCP server or to Autodesk data.

## Frontend

- **State**: `ReviewSession` holds one state per change and the history. Changing the autonomy control or pressing Start over remounts it with fresh state.
- **Ownership rule**: the agent applies a change only when autonomy is `apply-own` and the part's owner is you. Changes to someone else's part start as proposals; you can ask the owner or dismiss, never keep it for them.
- **Sketch**: SVG drawn from token classes; wall stroke, pocket radius and flange hole position animate between states.
- **Selection**: tapping a change highlights its part in the sketch.
- **Check on request**: a change the agent didn't verify offers Run check. The warning becomes a spinner, then the result, and the history records it.
- **Owner handoff**: Ask Marco opens the agent's three-line draft inline. Send moves it to Waiting on Marco; Marco's simulated reply approves it, the change lands in the model and the weight updates.
- **Responsive**: single column; action buttons fill the row on phones and are 44px tall.
- **Shortcuts**: none.

## API

None. Everything runs in the browser on sample data in `data.ts`.

## Key Dependencies

- `@/components/playground/controls` (autonomy select, persistence, Reset/Randomize)
- `@/components/playground/collapse` (history rows animate in)
- shadcn/ui `Badge`, `Button`; `lucide-react` icons

## Component Tree

```
SharedModelReviewPage (page.tsx)
└─ SharedModelReview
   └─ ControlsLayout
      ├─ ReviewSession
      │  ├─ ModelSketch
      │  ├─ ChangeRow ×3
      │  └─ ActivityLog
      └─ ControlPanel
```

## Error Handling

- Saved controls with an unknown autonomy value are dropped by `sanitizeValues` and fall back to the default.
- Settled changes render no actions, so a change can't be acted on twice. Actions hide while a check runs.
- Pending timers are cleared on unmount, and the owner reply only applies if the change is still waiting.

## File Structure

```
shared-model-review/
├── page.tsx               thin route
├── metadata.json
├── HOW_IT_WORKS.md
├── types.ts               Change, ChangeState, Action, LogEntry
├── data.ts                controls, people, parts, sample changes
├── review.ts              pure lifecycle rules
├── shared-model-review.tsx controls + session key
├── review-session.tsx     state, summary, layout
├── model-sketch.tsx       SVG sketch of the assembly
├── change-row.tsx         one change with owner, check, impact, actions
├── check-line.tsx         check status: warning, running, result
├── handoff-panel.tsx      draft note to the owner and their reply
└── activity-log.tsx       history
```
