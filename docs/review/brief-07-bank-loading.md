# Brief 07: MVP Comment Bank Loading and Newer-Bank Banner

## Goal

Check how Espanso Helper starts with the MVP Comment Bank and offers newer versions of it (PR #24), and the shared MYP A i 1–2 comment (PR #25). Make sure no teacher's own comments can be lost or silently changed.

## Context

- `README.md`, `docs/handoff.md`.
- `index.html`: `loadShipped()`, `useShipped()`, `ignoreShipped()`, `shippedSeen()`, `shippedIsNew()`, the newer-bank banner, `applyImport()`, `ensureTaskRubrics()`, `ensureMYPGrid()`, Restore Previous Bank and Undo.
- The bank is read from https://mvpoirier.github.io/mvp-feedback/extension/mvp_espanso.yaml (in `mvpoirier/mvp-feedback`). For testing, serve a local copy and point `SHIPPED_URL` at it in the browser's devtools, or use `MVP Espanso Comment Bank 2026-11-05.yaml`.
- `myp-starter.js` (127 starter comments) and `task-rubrics.js`.
- Decided by Mike: built-in task rubrics are added to every real bank, on purpose. Duplicate triggers are on purpose too (Espanso pick list).

## Tasks

1. **First visit:** with empty storage, check the MVP Comment Bank loads once, with its programmes, grids and task rubrics, and that it isn't reloaded on the next visit.
2. **Newer bank:** change the served file (add, reword and remove a comment). Try Add to My Bank, Replace My Bank and Ignore from the banner. Check what happens to the teacher's own edits, favourites, programme order and task rubrics, and whether Undo and Restore Previous Bank bring everything back.
3. **Offline or unreachable:** block the fetch (offline, 404, a bad YAML). Nothing should change and no error should show.
4. **Sample comments and Start Over:** check the order of events with the sample comments, Clear Samples and Start Over, then a reload.
5. **Two tabs:** open the app in two tabs while a newer bank is offered. Is anything lost or doubled?
6. **MYP starter:** Add MYP Starter Comments gives 127 comments, with one A i 1–2 comment shown for both years. Re-adding doesn't double them.
7. **Export:** after each case above, the exported `.yml` is valid Espanso syntax and re-imports the same.

## Out of Scope

- MVP Feedback itself (reviewed in `mvpoirier/mvp-feedback`).
- Linking to the live Espanso file (parked by Mike).
- Rewriting the code. Describe fixes in words.

## Tools Needed

A desktop browser (Safari is Mike's; Chrome is fine, say which) and a way to serve a local copy of the bank file.

## Output

`docs/review/report-07-bank-loading.md`, using `report-template.md`.

## Done When

The report covers all 7 tasks, and the queue row says **Done (PR #n)**.
