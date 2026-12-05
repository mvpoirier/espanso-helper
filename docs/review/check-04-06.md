# Builder's Check: Reports 04 to 06 and the Bug Hunt

Checked by Claude (builder) on 2026-12-05 against `index.html` at `88d71a4` (`main`), for Mike's "Check reviewer work" request from Workflow HQ. Reports: bug hunt (PR #9, not in the queue), 04 Chrome panel (PR #26), 05 code and privacy (PR #27), 06 proofread (PR #28). Every finding was traced in the code. Verdicts: **Confirmed**, **Rejected** (with reason) or **Needs Mike**. Nothing is built until Mike's "go".

## Bug Hunt (PR #9, 30 Nov, at `2bcd7ae`)

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| F1 | Enter in a dialog cancels it | Partly fixed | Should fix | Edit Comment is fixed (its ✕ and Cancel are `type="button"`, line 284). Export for Espanso still has a submit-type ✕ first (line 340), so Enter in File Name closes it without downloading. Programmes and Import have the same ✕ (324, 348). |
| F2 | Deleting a programme or criterion moves its comments to the next one, orphans the last one's, and leaves a stale criterion filter | Confirmed | Must fix | `index.html:1389-1409` still matches renames by position, with no check for a shorter list, and only clears `view.prog`. Can silently move or hide comments. |
| F3 | Triggers of only commas or spaces pass; three "Heads up" warnings hide a real error and re-enable Save | Confirmed | Should fix | `validateEdit()` (1298-1322) has no "no trigger" error and slices to 3 before deciding Save. |

## Report 04: Chrome Panel (PR #26)

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Offline download shows a message saying it downloaded without comments | Confirmed | Should fix | `downloadMVPFeedback()` catch (1702-1705) always says it came without comments, even when nothing downloaded. |
| 2 | Get MVP Feedback for Chrome hidden when the bank is empty | Confirmed | Should fix | Inside `if (lib.comments.length \|\| restore)` (853). README says it is at the bottom of the sidebar. |
| 3 | `form:` comments left out of the MVP Feedback zip | Confirmed | Idea | Filter at 1688. Mike's bank has no forms; a short note in the toast is enough. |
| 4 | Zip could get two `seed-bank.json` entries | Confirmed | Idea | Only if mvp-feedback ever ships one; its `check-release.sh` is the place to guard it. |
| 5 | Brief 04 was overtaken by the move to mvp-feedback | Confirmed | Idea | The extension audit belongs in mvp-feedback's queue; suggest it there next time it asks for reviewer work. |

## Report 05: Code and Privacy (PR #27)

Privacy passed: no uploads, tracking or analytics; only read-only fetches of Mike's bank and the MVP Feedback zip. Imported text can't run scripts.

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | A broken `comment-bank-meta` line crashes import | Confirmed | Should fix | `applyImport` (1470, 1480) takes `meta.programmes` unchecked. Only a hand-edited file triggers it. |
| 2 | Three ✕ buttons have no "Close" label | Confirmed | Should fix | Lines 324, 340, 348. Fix together with F1. |
| 3 | Toasts aren't read out by screen readers | Confirmed | Should fix | Line 405 has no `role="status"`. |
| 4 | No keyboard focus ring | Confirmed | Should fix | Only the search box has one (line 44). Already open from report 03 #5. |
| 5 | Replace My Bank adds the Y9 U2 Lab Design task rubric | Rejected | | By design: Mike chose the task rubric built in for everyone (`docs/plan.md`, 3 Dec). It is added once per bank and can be deleted. |
| 6 | Start Over resets programme order | Confirmed | Idea | `startOver()` uses `emptyLib()`. Undo restores it. |

## Report 06: Proofread (PR #28)

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Three README headings not in Title Case | Confirmed | Must fix | `README.md:9, 42, 52`. |
| 2 | README says 128 starter comments | Confirmed | Should fix | `MYP_STARTER.length` is 127. `docs/handoff.md` says 128 too. |
| 3 | "Clear Sample Comments" vs "Clear Samples"; "organizing" vs "organising"; "First time" | Confirmed | Should fix | Lines 858, 913, `README.md:18`; `README.md:3, 13, 58`; line 387. Suggest UK spelling (the app already says favourites, programmes). |
| 4 | Small wording ideas (WWW/EBI, network note, Level Line, regex, print tip) | Confirmed | Idea | Optional polish. |

## Fix Plan for Mike's "Go"

One release: F2 (Must fix), the README Title Case headings, then the Should fix items (F1 and the ✕ labels together, F3, report 04 #1–2, report 05 #1, 3, 4, report 06 #2–3). Ideas wait. Check: quick (open the page, try delete programme, Enter in Export, import a broken file, download offline).
