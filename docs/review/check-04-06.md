# Builder's Check: Reports 04 to 06 (and the Bug Hunt)

Checked by Claude (builder) on 2026-12-05 against `index.html` on `main` at `88d71a4`, and the reports in PRs #9 (bug hunt, not in the queue), #26, #27 and #28. Every finding was traced in the code. Verdicts: **Confirmed**, **Rejected** (with reason) or **Needs Mike**. Priority is the builder's.

## Bug Hunt (PR #9, unbriefed, reviewed `2bcd7ae`)

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Return in a dialog cancels it | Partly fixed already | Should fix | Edit Comment was fixed in PR #8 (`type="button"` + `data-close`, `index.html:284, 1758`). Still true in Export (`:340`, ✕ is the first submit button, so Return in File name closes without downloading). Programmes and Import have no single-line boxes. |
| 2 | Deleting a programme or criterion moves its comments to the next one, orphans the last one's comments, and leaves a stale criterion filter | Confirmed | Must fix | `index.html:1389-1409` matches old and new by position, so a deleted line looks like a rename. `view.crit` is never cleared (`:1409`). |
| 3 | A trigger of only commas, or 3+ "Heads up" notes, lets a bad trigger save | Confirmed | Should fix | `validateEdit()` (`:1300-1323`) has no "no trigger" error and slices to 3 messages before deciding whether Save is allowed. Export then skips triggerless comments (`:711`) while saying all are ready. |

## Report 04: Chrome Panel Audit (PR #26)

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Offline, the zip fallback says MVP Feedback downloaded when nothing did | Confirmed | Should fix | `downloadMVPFeedback()` `:1702-1705` always runs the plain link and says it came without comments. Check `navigator.onLine` and say so. |
| 2 | Get MVP Feedback for Chrome hidden when the bank is empty | Confirmed | Idea | `:853`. Only on a first offline visit or after Start Over; cheap to show it always. |
| 3 | `form:` comments left out of `seed-bank.json` | Confirmed | Idea | `:1688`. MVP Feedback can't fill Espanso forms, so leaving them out is right; the toast could say how many were left out. Mike's bank has none. |
| 4 | A future zip could already hold `seed-bank.json` | Rejected | | Already guarded: `tools/zip-extension.sh` in `mvp-feedback` deletes it before zipping, and it is git-ignored there. |
| 5 | Brief 04's extension tasks belong in `mvp-feedback` | Confirmed | | Re-queue them as a brief in `mvp-feedback` (Mike's pending request). |

## Report 05: Web App Code and Privacy Review (PR #27)

XSS and privacy pass: confirmed (text goes in with `createTextNode`; the only network calls are read-only GETs to the MVP Feedback site).

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | A crafted `null` in the meta line's programmes crashes import | Confirmed | Should fix | `:1470, 1480` take `meta.programmes` as is. Only a hand-made file can do it; filter bad entries. |
| 2 | Three ✕ buttons have no `aria-label` | Confirmed | Should fix | `:324, 340, 348`. Fix with bug hunt #1. |
| 3 | Toast has no live region | Confirmed | Should fix | `:405`. One attribute. |
| 4 | No keyboard focus ring | Confirmed | Should fix | No `:focus-visible` rule anywhere (also open from Report 03 #5). |
| 5 | Replace My Bank adds Mike's Y9 U2 Lab Design task rubric to anyone's bank | Decided: keep as is | | `ensureTaskRubrics()` (`:564`) runs on every real bank. Mike decided on 2026-12-05 to keep adding the task rubric to every bank. |
| 6 | Start Over resets the programme list and order | Confirmed | Idea | `:502`. Undo brings it back; say so in the confirm message, or keep the programmes. |

## Report 06: README and In-App Help Proofread (PR #28)

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Three README headings not in Title Case | Confirmed | Must fix | `README.md:9, 42, 52` (hard rule). |
| 2 | README says 128 starter comments | Confirmed | Should fix | `myp-starter.js` has 127 since PR #25 (also `docs/handoff.md:15`). |
| 3 | Clear Samples vs Clear Sample Comments; organizing vs organising; "First time" | Confirmed | Should fix | `index.html:858, 913, 387`, `README.md:3, 13, 58`. Use UK spelling to match "favourites" and "programmes". |
| 4 | Small wording ideas (WWW/EBI, privacy note, Level Line, regex, PDF tip) | Confirmed | Idea | Optional polish. Take "Level Line" (Title Case) and the privacy note; skip the rest. |
