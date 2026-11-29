# Handoff

The first thing a new chat reads. Keep it current and short.

## Where Things Stand (2026-11-29)

- Live at https://mvpoirier.github.io/espanso-helper/ (GitHub Pages, from `main`).
- The app is `index.html` plus `vendor/js-yaml.min.js`. No build step, no test suite.
- Mike's real bank (62 comments, `MVP Espanso Comment Bank 2026-11-05.yaml`) imports and exports cleanly.
- Mac only (Windows out of scope, see `docs/plan.md`). Mac app: Safari **File → Add to Dock** (manifest and icon are in place).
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
| #4 | Handoff, review templates, briefs 01 to 03, the 5 must-fixes | open |
