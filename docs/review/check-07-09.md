# Builder's Check: Reports 07 to 09

Checked by Claude (builder) on 2026-12-06 against `index.html` on `main` (after PR #41), and the reports in PRs #36, #37 and #38 (Gemini). Every finding was traced in the code.

Mike approved all fixes and small ideas from reports 07 and 08 on 2026-12-07 (built after his go).

## Report 07: MVP Comment Bank Loading and Newer-Bank Banner (PR #36)

Tasks 3, 6 and 7 pass (offline, MYP starter 127, export round trip).

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Two tabs overwrite each other | Fixed already | | PR #41 (6 Dec) shows a Reload banner when another tab saves the bank. |
| 2a | Add to My Bank skips new criteria and grids on a programme you already have | Confirmed | Should fix | `applyImport` only adds programmes whose name is new (`index.html:1544`). A newer MVP bank adding a criterion to MYP Sciences would leave its comments under a criterion the sidebar doesn't list. |
| 2b | Add to My Bank keeps no backup | Confirmed | Should fix | Only Replace calls `backupBank()` (`:1532`). Cheap to back up before a merge too. |
| 2c | Undo after accepting a newer bank leaves the banner gone | Confirmed | Idea | `markShipped()` runs first (`:1746`). Undo works; the offer just doesn't come back. |
| 3a | Undo right after the first-visit load empties the bank | Confirmed | Should fix | The automatic load records an Undo step to an empty bank. Skip that step for the quiet first load. |
| 3b | `useShipped` skips sorting by headings | Rejected | | The served bank is always exported by Espanso Helper, so it always has its meta line. |
| 4 | Undo can leave "task rubric already added" set | Confirmed | Should fix | `snapshot()` (`:471`) leaves out `tasksAdded` and `mypGridDone`. Add them. |
| 5 | Merge toast could say how many were new | Confirmed | Idea | Cheap wording change. |

## Report 08: Fix Check of PR #34 (PR #37)

7 of 8 tasks pass.

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1a | Renaming one line while deleting another sends the renamed line's comments to Unsorted | Confirmed | Should fix | Known limit of the 5 Dec fix (the toast says so, Undo brings them back). Better: match by name first, then treat one leftover old line and one leftover new line as a rename. |
| 1b | Reordering programmes compares the wrong ones by position | Confirmed | Should fix | `old[i]` is used before matching by name (`:1413`). Low risk today, one-line fix. |
| 2 | A damaged tag `null` shows as "null" | Confirmed | Idea | Filter to real strings. One line. |

## Report 09: Ideas for the Programmes Editor and Phone Layout (PR #38)

Four idea files; each has its Claude's check. Mike chose **Later** for all four on 2026-12-07. Summary:

| Idea | Effort | Suggestion |
|---|---|---|
| Live Preview beside the text editor | Low | Accept: catches missing dashes and shows "12 comments → Unsorted" before Save. |
| Row-Based Programmes Editor | Medium | Later: the bigger fix; revisit after the preview. |
| Sidebar drawer on phones and small tablets | Low | Accept: desktop unchanged. |
| Compact phone header and sticky Copy bar | Low–Medium | Later: Mike marks on a Mac. |

## Fixed

All Confirmed findings and Ideas from reports 07 and 08 were built on 2026-12-08 after Mike's go (quick check in Chromium with the sample bank, including a served newer bank).
