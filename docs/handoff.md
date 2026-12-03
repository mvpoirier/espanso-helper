# Handoff

The first thing a new chat reads. Keep it current and short.

## Where Things Stand (2026-12-02)

- Live at https://mvpoirier.github.io/espanso-helper/ (GitHub Pages, from `main`).
- The app is `index.html` plus `vendor/js-yaml.min.js`. No build step, no test suite.
- Mike's real bank (62 comments, `MVP Espanso Comment Bank 2026-11-05.yaml`) imports and exports cleanly.
- **Save as PDF** (PR #8) prints a readable copy of the bank grouped by programme and criterion. Not yet tried in Safari by Mike.
- **Reorder programmes** (PR #10): hover a programme in the side panel for ▲/▼ arrows. The order drives the side panel, export sections and Save as PDF, and survives re-import.
- Mac only (Windows out of scope, see `docs/plan.md`). Mac app: Safari **File → Add to Dock** (manifest and icon are in place).
- **Chrome side panel add-on** (`extension/`, merged in PR #14, v0.2 in the next PR): search, filters, favourites, Insert at the cursor (works in Google Doc comments, Mike's main use; Docs body copies) with Copy fallback. Bank gets in by **Send to Chrome Panel** (web app) → **Paste Bank** (panel), or Import .yml, or auto-sync when the web app is open in Chrome. Website download: `downloads/espanso-helper-chrome-panel.zip`, rebuilt with `tools/zip-extension.sh` (see CLAUDE.md Releasing). Docs body insert is parked.
- **Feedback Builder** (PR #18, merged 2026-12-03; MYP starter comments in the next PR): grid of strands × levels per criterion (DP IA grid from the D1M-style codes; MYP A–D grid with an MYP 3 / MYP 5 year switch shown everywhere), tick list for other comments, opening and level lines, extra lines, Copy. Side panel 0.3.0 adds a Build tab with Insert All. Also Favourites (web app, merged into the panel's), Recently Used, Same Wording check, and a "Made by Mike Poirier" credit linking to https://mvpoirier.github.io/. Mockups: project files `feedback-builder/`. MYP Sciences grid and year switch now come ready (one-time upgrade for saved banks), with 128 original starter comments (`myp-starter.js`) added by a button in the builder.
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
