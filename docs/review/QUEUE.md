# Review Queue

Statuses: Open → In progress (model) → Done (PR #n) → Checked (by builder)

The builder writes the briefs and adds rows here. Reviewers take the next Open brief from the top (see `REVIEWER.md`). Briefs are numbered in sequence and never renumbered. **Suggested reviewer** says "any" or the capability needed (for example "needs a browser"), not a model.

| # | Brief | Status | Suggested reviewer | Effort | Run with | Notes |
|---|---|---|---|---|---|---|
| 01 | [Espanso Round-Trip Audit](brief-01-round-trip.md) | Checked (PR #5) | any (browser helps) | High | Neon High · Opus 5.5 High | Gemini. 3 Confirmed to fix (trailing spaces Must fix), 2 Ideas. Mike decided: export drops the file's top notes (`docs/plan.md`). See `check-01-03.md`. |
| 02 | [Data Safety Playtest](brief-02-data-safety.md) | Checked (PR #6) | needs a browser | High | Neon High · Opus 5.5 High | Gemini. 6 Confirmed to fix (3 Must fix), 1 Idea, 1 Rejected. See `check-01-03.md`. |
| 03 | [Non-Coder Teacher Walkthrough](brief-03-usability.md) | Checked (PR #7) | needs a browser | High | Neon High · Opus 5.5 High | Gemini. 5 Confirmed (Title Case Must fix). Mike decided: Mac only, Windows out of scope (`docs/plan.md`). See `check-01-03.md`. |
| 04 | [Chrome Panel Audit](brief-04-chrome-panel.md) | Checked (PR #26) | needs Chrome | High | Neon High · Opus 5.5 High | Gemini. Extension moved to `mvp-feedback`, so only the web app's download was audited: 1 Should fix, 2 Ideas, 1 Rejected; extension tasks re-queued in `mvp-feedback`. See `check-04-06.md`. |
| 05 | [Web App Code and Privacy Review](brief-05-code-privacy.md) | Checked (PR #27) | needs a browser | High | Neon High · Opus 5.5 High | Gemini. XSS and privacy pass. 4 Should fix (a11y, crafted meta crash), 1 Needs Mike (task rubric in other banks), 1 Idea. See `check-04-06.md`. |
| 06 | [README and In-App Help Proofread](brief-06-proofread.md) | Checked (PR #28) | any (browser helps) | Medium | Neon Medium · Sonnet 5.5 Medium | Gemini. 1 Must fix (README Title Case), 2 Should fix, small Ideas. See `check-04-06.md`. |
| 07 | [MVP Comment Bank Loading and Newer-Bank Banner](brief-07-bank-loading.md) | Checked (PR #36) | needs a browser | High | Neon High · Opus 5.5 High | Gemini. 4 Should fix (newer-bank merge, backup, first-load Undo, Undo state), 2 Ideas, 1 Rejected; two-tabs Must fix already fixed in #41. See `check-07-09.md`. |
| 08 | [Fix Check of the 5 December Fixes](brief-08-fix-check.md) | Checked (PR #37) | needs a browser | High | Neon High · Opus 5.5 High | Gemini. 7 of 8 tasks pass; 1 Should fix (rename + delete in one save, reorder), 1 Idea. See `check-07-09.md`. |
| 09 | [Ideas for the Programmes Editor and Phone Layout](brief-09-editor-phone-ideas.md) | Checked (PR #38) | needs a browser | Medium | Neon Medium · Sonnet 5.5 Medium | Gemini. 4 idea files with mock-ups; Mike chose Later for all four (7 Dec). |
| 10 | [Fix Check of the 8 December Fixes](brief-10-fix-check-8-dec.md) | Checked (PR #49) | needs a browser | High | Neon High · Opus 5.5 High | Gemini. 6 of 7 tasks pass; 1 Should fix (renaming two neighbouring programmes or criteria at once), 1 Idea. See `check-10.md`. |
| 11 | [Fix Check of the 10 December Changes](brief-11-fix-check-10-dec.md) | Checked (PR #58) | needs a browser | High | Neon High · Opus 5.5 High | Gemini. 6 Should fix (grid check for non-MYP programmes, Compact keyboard focus and expand, phone badge clip, export footer, no-op starter Undo), 1 Idea. See `check-11.md`. |
| 12 | [Fix Check of the 11 to 14 December Changes](brief-12-fix-check-11-14-dec.md) | Checked (PR #68) | needs a browser | High | Neon High · Opus Medium | Gemini. All 6 tasks pass; 2 Should fix (empty Undo step on a same-place drop, strand tick box stays on), 1 Idea (phone arrows). See `check-12-13.md`. |
| 13 | [README and In-App Help Proofread](brief-13-proofread-14-dec.md) | Checked (PR #69) | any (browser helps) | Medium | Neon Medium · Sonnet Medium | Gemini. 3 Should fix (Export step 1, two README points), 2 Ideas, all built. See `check-12-13.md`. |
| 14 | [Fix Check of the 24 December Releases](brief-14-fix-check-24-dec.md) | Checked (PR #78) | needs a browser | High | Neon High · Opus Medium | Claude. No Must fix. 5 Should fix, all built; 3 Ideas, one built and two partly. See the end of the report. |
| 15 | [Fix Check of Select, the Tag List and the 28 December Fixes](brief-15-fix-check-select-28-dec.md) | Checked (PR #87) | needs a browser | High | Neon High · Opus Medium | Claude, not independent. No Must fix. 4 Should fix and 2 Ideas, all confirmed and built. See the end of the report. |
| 16 | [Release Check of the 29 December Fixes](report-16-release-check-29-dec.md) (no brief) | Checked (PR #90) | any | High | Neon High · Opus Medium | Claude, not independent. PRs #82 to #88. No findings; its checks repeat. The builder's check added 1 Should fix (Restore doesn't say when your bank couldn't be kept), fixed in PR #89. See the end of the report. |
| 17 | [Check of the Four 29 December Features](brief-17-four-features-29-dec.md) | Open (run once all four are merged) | needs a browser | High | Neon High · Opus Medium | Task 5 needs Espanso on a Mac. |

Unbriefed: **Focused Bug Hunt** (`report-04-bug-hunt.md`, PR #9, Gemini) is Checked: 1 Must fix (deleting a programme moves its comments), 2 Should fix. See `check-04-06.md`.

## Later (Not Yet Briefed)

- *(none)*
