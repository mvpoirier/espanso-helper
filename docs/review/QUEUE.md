# Review Queue

Statuses: Open → In progress (model) → Done (PR #n) → Checked (by builder)

The builder writes the briefs and adds rows here. Reviewers take the next Open brief from the top (see `REVIEWER.md`). Briefs are numbered in sequence and never renumbered. **Suggested reviewer** says "any" or the capability needed (for example "needs a browser"), not a model.

| # | Brief | Status | Suggested reviewer | Effort | Notes |
|---|---|---|---|---|---|
| 01 | [Espanso Round-Trip Audit](brief-01-round-trip.md) | Open | any (browser helps) | High | Most important: export must never break expansions. |
| 02 | [Data Safety Playtest](brief-02-data-safety.md) | Open | needs a browser | High | Hunts for silent loss of comments. |
| 03 | [Non-Coder Teacher Walkthrough](brief-03-usability.md) | Open | needs a browser | High | Tests the "no coding needed" promise. |

## Later (Not Yet Briefed)

- Code and privacy review of `index.html` (unsafe handling of imported text, anything sent out of the browser, accessibility basics). High.
- README and in-app help proofread. Medium.
