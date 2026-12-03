# Handoff

The first thing a new chat reads. Keep it current and short.

## Where Things Stand (2026-12-02)

- Live at https://mvpoirier.github.io/espanso-helper/ (GitHub Pages, from `main`).
- The app is `index.html` plus `vendor/js-yaml.min.js`. No build step, no test suite.
- Mike's real bank (62 comments, `MVP Espanso Comment Bank 2026-11-05.yaml`) imports and exports cleanly.
- **Save as PDF** (PR #8) prints a readable copy of the bank grouped by programme and criterion. Not yet tried in Safari by Mike.
- **Reorder programmes** (PR #10): hover a programme in the side panel for ▲/▼ arrows. The order drives the side panel, export sections and Save as PDF, and survives re-import.
- Mac only (Windows out of scope, see `docs/plan.md`). Mac app: Safari **File → Add to Dock** (manifest and icon are in place).
- **Chrome side panel add-on, step 1** (`extension/`, branch `claude/project-thread-kv6zlh`): search, programme filters, favourites, Insert at the cursor with Copy fallback, Import .yml, sync from the web app when open in Chrome. Installed with Load unpacked. Needs Mike to test in ManageBac and Toddle before merging. Step 2 (Google Docs page insert) not started. Feasibility notes and mockup: project files `chrome-extension/`.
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
