# Review Queue

Statuses: Open → In progress (model) → Done (PR #n) → Checked (by builder)

The builder writes the briefs and adds rows here. Reviewers take the next Open brief from the top (see `REVIEWER.md`). Briefs are numbered in sequence and never renumbered. **Suggested reviewer** says "any" or the capability needed (for example "needs a browser"), not a model.

| # | Brief | Status | Suggested reviewer | Effort | Notes |
|---|---|---|---|---|---|
| 01 | [Espanso Round-Trip Audit](brief-01-round-trip.md) | Checked (PR #5) | any (browser helps) | High | Gemini. 3 Confirmed to fix (trailing spaces Must fix), 2 Ideas. Mike decided: export drops the file's top notes (`docs/plan.md`). See `check-01-03.md`. |
| 02 | [Data Safety Playtest](brief-02-data-safety.md) | Checked (PR #6) | needs a browser | High | Gemini. 6 Confirmed to fix (3 Must fix), 1 Idea, 1 Rejected. See `check-01-03.md`. |
| 03 | [Non-Coder Teacher Walkthrough](brief-03-usability.md) | Checked (PR #7) | needs a browser | High | Gemini. 5 Confirmed (Title Case Must fix). Mike decided: Mac only, Windows out of scope (`docs/plan.md`). See `check-01-03.md`. |
| 04 | [Chrome Panel Audit](brief-04-chrome-panel.md) | Checked (PR #26) | needs Chrome | High | Gemini. Web app side only (extension moved to mvp-feedback): 2 Should fix, 3 Ideas. See `check-04-06.md`. |
| 05 | [Web App Code and Privacy Review](brief-05-code-privacy.md) | Checked (PR #27) | needs a browser | High | Gemini. Privacy passed. 4 Should fix, 1 Idea, 1 Rejected (task rubric is by design). See `check-04-06.md`. |
| 06 | [README and In-App Help Proofread](brief-06-proofread.md) | Checked (PR #28) | any (browser helps) | Medium | Gemini. 1 Must fix (README Title Case), 2 Should fix, Ideas. See `check-04-06.md`. |

Unbriefed: **Focused Bug Hunt** (`report-04-bug-hunt.md`, PR #9, Gemini, 30 Nov): Checked 5 Dec, 1 Must fix (deleting a programme moves its comments), 2 Should fix. See `check-04-06.md`.

## Later (Not Yet Briefed)

- *(none)*
