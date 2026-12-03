# Handoff

The first thing a new chat reads. Keep it current and short.

## Where Things Stand (2026-12-03)

- Live at https://mvpoirier.github.io/espanso-helper/ (GitHub Pages, from `main`).
- The app is `index.html` plus `vendor/js-yaml.min.js`. No build step, no test suite.
- Mike's real bank (62 comments, `MVP Espanso Comment Bank 2026-11-05.yaml`) imports and exports cleanly.
- **Save as PDF** (PR #8) prints a readable copy of the bank grouped by programme and criterion. Not yet tried in Safari by Mike.
- **Reorder programmes** (PR #10): hover a programme in the side panel for ▲/▼ arrows. The order drives the side panel, export sections and Save as PDF, and survives re-import.
- Mac only (Windows out of scope, see `docs/plan.md`). Mac app: Safari **File → Add to Dock** (manifest and icon are in place).
- **MVPraise** (`extension/`, v1.0, was the "Chrome side panel"): Mike's marking add-on for Chrome, now its own program next to the web app. Tabs: Comments (Favourites pinned on top, folding groups and criteria, rubric grid comments hidden unless a Setup switch is on, drag to reorder, add/edit/delete with Undo, click to Insert), Rubrics (task rubrics such as the built-in Y9 U2 Lab Design for MYP 3 B, marks 1–8, from `extension/task-rubrics.js`, with ✎/+ editing and Duplicate for a New Task; DP IA grid set up by itself once from D1M-style codes; tap a level per strand to turn comments on, then Insert or Copy), Setup (Export Backup .json / Export for Espanso .yml, Import with Merge or Replace All, rubric grid editor, settings, sites). Fixed extension ID via the manifest `key`, so stars and edits survive updates. The web app's **Download MVPraise** adds the current bank to `downloads/mvpraise.zip` in the browser as `seed-bank.json` (used on first install; later downloads offer Merge/Replace/Ignore in Setup). Send to Chrome Panel, Paste Bank and auto-sync are gone. Insert works in Google Doc comments; Docs body copies. May move to its own repo later.
- **Feedback Builder** (PR #18, merged 2026-12-03; MYP starter comments in the next PR): grid of strands × levels per criterion (DP IA grid from the D1M-style codes; MYP A–D grid with an MYP 3 / MYP 5 year switch shown everywhere), tick list for other comments, opening and level lines, extra lines, Copy. Side panel 0.3.0 added a Build tab with Insert All (replaced by the Rubrics tab in MVPraise 1.0). Also Favourites (web app, merged into the panel's), Recently Used, Same Wording check, and a "Made by Mike Poirier" credit linking to https://mvpoirier.github.io/. Mockups: project files `feedback-builder/`. MYP Sciences grid and year switch now come ready (one-time upgrade for saved banks), with 128 original starter comments (`myp-starter.js`) added by a button in the builder.
- Reviewer workflow is set up: `AGENTS.md`, `CLAUDE.md`, `REVIEWER.md`, `docs/review/`.

## Open Work (Priority Order)

1. Reviewer briefs 01 to 03 are done and checked (`docs/review/check-01-03.md`). The 5 Must-fix findings are fixed in PR #4. Next: the Should-fix ones, after Mike's "go".
2. Two more briefs listed under Later in the queue.

## Milestones

| PR | What | Merged |
|---|---|---|
| #1 | Serve from GitHub Pages | 2026-11-28 |
| #2 | Logo, quick delete with undo/redo, start over | 2026-11-28 |
| #3 | Reviewer workflow | 2026-11-29 |
| #4 | Handoff, review templates, briefs 01 to 03, the 5 must-fixes | 2026-11-29 |
| #5 to #7 | Reviewer reports for briefs 01 to 03 | 2026-11-29 |
| #8 | Save as PDF; Return key saves in Edit Comment | 2026-12-02 |
| #10 | Move programmes up and down in the side panel | 2026-12-02 |
