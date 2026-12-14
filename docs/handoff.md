# Handoff

The first thing a new chat reads. Keep it current and short.

## Where Things Stand (2026-12-03)

- Live at https://mvpoirier.github.io/espanso-helper/ (GitHub Pages, from `main`).
- A first visit loads the default bank, `mvp_espanso.yaml` in this repo (64 Espanso comments, no rubric comments; Mike, 14 Dec 2026); a changed file is offered in a banner. MVP Feedback keeps its own separate bank and this app no longer reads it.
- **Reorder comments** (14 Dec 2026): in a criterion's list each comment has ▲/▼ buttons and a drag handle; the order carries into the export and Save as PDF.
- The app is `index.html` plus `vendor/js-yaml.min.js`. No build step, no test suite.
- Mike's real bank (62 comments, `MVP Espanso Comment Bank 2026-11-05.yaml`) imports and exports cleanly.
- **Save as PDF** (PR #8) prints a readable copy of the bank grouped by programme and criterion. Not yet tried in Safari by Mike.
- **Reorder programmes** (PR #10): hover a programme in the side panel for ▲/▼ arrows. The order drives the side panel, export sections and Save as PDF, and survives re-import.
- Mac only (Windows out of scope, see `docs/plan.md`). Mac app: Safari **File → Add to Dock** (manifest and icon are in place).
- **MVP Feedback** (was MVPraise, and before that the "Chrome side panel"): Mike's marking add-on for Chrome. Moved on 2026-12-03 to its own repo, `mvpoirier/mvp-feedback` (v1.0.2, same extension ID so data carries over); see its `docs/handoff.md`. The web app's **Get MVP Feedback for Chrome** fetches https://mvpoirier.github.io/mvp-feedback/downloads/mvp-feedback.zip and adds the current bank as `seed-bank.json` in the browser. `feedback-core.js` is copied in both repos; keep them the same.
- **Feedback Builder** (PR #18, merged 2026-12-03; MYP starter comments in the next PR): grid of strands × levels per criterion (DP IA grid from the D1M-style codes; MYP A–D grid with an MYP 3 / MYP 5 year switch shown everywhere), tick list for other comments, opening and level lines, extra lines, Copy. Side panel 0.3.0 added a Build tab with Insert All (replaced by the Rubrics tab in MVPraise 1.0). Also Favourites (web app, merged into the panel's), Recently Used, Same Wording check, and a "Made by Mike Poirier" credit linking to https://mvpoirier.github.io/. Mockups: project files `feedback-builder/`. MYP Sciences grid and year switch now come ready (one-time upgrade for saved banks), with 127 original starter comments (`myp-starter.js`) added by a button in the builder.
- Reviewer workflow is set up: `AGENTS.md`, `CLAUDE.md`, `REVIEWER.md`, `docs/review/`.

- **Review fixes (2026-12-05):** from reports 04 to 06 and the bug hunt (`docs/review/check-04-06.md`): deleting a programme or criterion moves its comments to Unsorted or No Criterion (no longer to the next line); empty triggers and errors hidden by notes can't be saved; Return in Export downloads; honest offline message for Get MVP Feedback (button always shown); a damaged meta line can't break import; focus ring, Close labels, toast for screen readers; README tidy-up.

- **Fixes from reviews 07 and 08 (2026-12-08):** Add to My Bank brings in new criteria and grids for programmes you have and keeps a backup; the first-visit MVP bank load leaves no Undo step; Undo carries the task rubric and MYP grid state and brings a newer-bank offer back; the Programmes editor matches lines by name and pairs a rename next to a delete (`pairRenames`); merge toast counts; damaged tags dropped. Ideas from brief 09 are Later.

- **UI and UX review (2026-12-10, Mike's choices of 9 Dec):** the **Feedback Builder is removed** (marking lives in MVP Feedback only). Grids, strands, levels, years and the built-in task rubrics all stay in the bank and the export; the builder's two set-up offers (Add MYP Starter Comments, Use the Codes in Your Comments) now show at the top of that programme's page (`gridSetup`). New **Cards or Compact** switch above the comment list (`listView`, remembered in this browser). Mike also chose to keep the two apps' own looks and names. Left for later from the review: the New Comment dialog's field order, counts with the year switch, the phone sidebar.
- **Task rubrics are MVP Feedback only (Mike, 10 Dec 2026):** this app no longer adds built-in task rubrics (`task-rubrics.js` removed), and the MVP Comment Bank loads without its task rubrics (Y9 U2 Lab Design). Banks that already have Y9 U2 Lab Design keep it. Never add task rubrics here again.

## Open Work (Priority Order)

1. Reviewer briefs 01 to 11 are all Checked. Brief 11 (`docs/review/check-11.md`): 6 Should-fix findings waiting for Mike's go, in fix group A (grid check for non-MYP programmes, export footer, no-op starter Undo) and B (Compact keyboard focus and expand, phone badge clip).
2. PR #59 (reorder comments, own default bank) is merged but no reviewer has tested it yet.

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
