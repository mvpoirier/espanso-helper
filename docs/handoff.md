# Handoff

The first thing a new chat reads. Keep it current and short.

## Where Things Stand (2026-12-03)

- Live at https://mvpoirier.github.io/espanso-helper/ (GitHub Pages, from `main`).
- A first visit loads the default bank, `mvp_espanso.yaml` in this repo (64 Espanso comments, no rubric comments; Mike, 14 Dec 2026); a changed file is offered in a banner. MVP Feedback keeps its own separate bank and this app no longer reads it.
- **Reorder comments** (14 Dec 2026): in a criterion's list each comment has ▲/▼ buttons and a drag handle; the order carries into the export and Save as PDF.
- The app is `index.html` plus `vendor/js-yaml.min.js`. No build step, no test suite.
- Mac only (Windows out of scope, see `docs/plan.md`). Mac app: Safari **File → Add to Dock** (manifest and icon are in place).
- Reviewer workflow is set up: `AGENTS.md`, `CLAUDE.md`, `REVIEWER.md`, `docs/review/`.
- **UI and UX review (2026-12-10, Mike's choices of 9 Dec):** the **Feedback Builder is removed** (marking lives in MVP Feedback only). Grids, strands, levels, years and the built-in task rubrics all stay in the bank and the export; the builder's two set-up offers (Add MYP Starter Comments, Use the Codes in Your Comments) now show at the top of that programme's page (`gridSetup`). New **Cards or Compact** switch above the comment list (`listView`, remembered in this browser). Mike also chose to keep the two apps' own looks and names. Left for later from the review: the New Comment dialog's field order, counts with the year switch, the phone sidebar.
- **Task rubrics are MVP Feedback only (Mike, 10 Dec 2026):** this app no longer adds built-in task rubrics (`task-rubrics.js` removed), and the MVP Comment Bank loads without its task rubrics (Y9 U2 Lab Design). Banks that already have Y9 U2 Lab Design keep it. Never add task rubrics here again.
- Older notes (reviews fixes of 5 and 8 Dec, Feedback Builder, Save as PDF, programme reorder, MVP Feedback move) and the milestone table: `docs/handovers/handoff-to-2026-12-16.md`.

## Open Work (Priority Order)

1. Reviewer briefs 01 to 11 are all Checked and their fixes (groups A and B of `docs/review/check-11.md`) are built. Briefs 12 (fix check of 11 to 14 Dec changes) and 13 (proofread) are Open for a reviewer.
2. PR #59 (reorder comments, own default bank) is covered by brief 12.
