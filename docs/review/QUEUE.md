# Review Queue

Statuses: Open → In progress (model) → Done (PR #n) → Checked (by builder)

The builder writes the briefs and adds rows here. Reviewers take the next Open brief from the top (see `REVIEWER.md`). Briefs are numbered in sequence and never renumbered. **Suggested reviewer** says "any" or the capability needed (for example "needs a browser"), not a model.

| # | Brief | Status | Suggested reviewer | Effort | Notes |
|---|---|---|---|---|---|
| 01 | [Espanso Round-Trip Audit](brief-01-round-trip.md) | Checked (PR #5) | any (browser helps) | High | Gemini. 3 Confirmed to fix (trailing spaces Must fix), 2 Ideas. Mike decided: export drops the file's top notes (`docs/plan.md`). See `check-01-03.md`. |
| 02 | [Data Safety Playtest](brief-02-data-safety.md) | Checked (PR #6) | needs a browser | High | Gemini. 6 Confirmed to fix (3 Must fix), 1 Idea, 1 Rejected. See `check-01-03.md`. |
| 03 | [Non-Coder Teacher Walkthrough](brief-03-usability.md) | Checked (PR #7) | needs a browser | High | Gemini. 5 Confirmed (Title Case Must fix). Mike decided: Mac only, Windows out of scope (`docs/plan.md`). See `check-01-03.md`. |

## Later (Not Yet Briefed)

- Code and privacy review of `index.html` (unsafe handling of imported text, anything sent out of the browser, accessibility basics). High.
- README and in-app help proofread. Medium.
