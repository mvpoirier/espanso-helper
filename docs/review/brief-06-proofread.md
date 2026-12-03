# Brief 06: README and In-App Help Proofread

## Goal

Proofread every piece of text a teacher reads, so it is short, plain, correct and consistent with what the app and the Chrome panel actually do.

## Context

- `AGENTS.md` (Title Case for headings and buttons; plain language; Mike is a teacher, not a programmer).
- `README.md`.
- All visible text in `index.html` (buttons, dialogs, toasts, empty screens, the sample banner, the Chrome Side Panel dialog, Save as PDF dialog).
- All visible text in `extension/sidepanel.html` and `extension/sidepanel.js` (messages in `FALLBACK`, toasts, Settings).

## Tasks

1. Check spelling, grammar and Title Case on every heading and button.
2. Check each instruction matches what really happens (for example the install steps, Paste Bank, Export, Save as PDF). Try them if you can.
3. Flag jargon a teacher wouldn't know, and suggest plainer wording.
4. Flag the same thing called by different names (for example "comment bank" vs "bank", "Chrome panel" vs "side panel").
5. Suggest cuts where text is longer than it needs to be.

## Out of Scope

- `docs/` files other than this brief, `AGENTS.md`, `CLAUDE.md`, `REVIEWER.md`.
- Code changes. Give each fix as "current text → suggested text".

## Tools Needed

The repository. A browser helps for task 2.

## Output

`docs/review/report-06-proofread.md`, using `report-template.md`, with a table of "where, current text, suggested text, why".

## Done When

The report covers all 5 tasks, and the queue row says **Done (PR #n)**.
