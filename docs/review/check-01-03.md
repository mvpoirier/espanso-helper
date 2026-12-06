# Builder's Check: Reports 01 to 03

Checked by Claude (builder) on 2026-11-29 against `index.html` at `f376ac8` and the reports in PRs #5, #6 and #7. Every finding was traced in the code; the reviewer's browser results matched what the code does. Verdicts: **Confirmed**, **Rejected** (with reason) or **Needs Mike**. Priority is the builder's, for Mike's use (a Mac, Safari, a 62-comment bank).

## Report 01: Espanso Round-Trip Audit

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Saving an edit strips trailing spaces | Confirmed | Must fix | `index.html:696` trims the end. Mike's `\www`, `\ebi`, `\iw` and `\fe` end with a space on purpose, so any edit to them breaks the expansion. |
| 2 | `form:` matches get `replace: ""` and can't be edited | Confirmed | Should fix | `index.html:354, 456`. Mike's bank has no forms today, but the app promises to keep advanced settings. |
| 3 | `regex:` matches dropped on export; check says OK | Confirmed | Should fix | `index.html:453` skips items with no trigger, and the check at `:829` counts the same way, so it can't notice. Mike's bank has none today. |
| 4 | Meta line key order differs between exports 1 and 2 | Confirmed | Idea | Cosmetic. Espanso ignores the line and the comments are identical. |
| 5 | A comma inside a trigger is split on save | Confirmed | Idea | `parseTriggers` splits on commas. Rare; a warning is enough. |
| 6 | Export regroups comments and drops the file's own top notes | Decided: keep as is | | Mike decided on 2026-11-29 that export drops the file's top notes (see `docs/plan.md`). The pick-list reorder only matters if one trigger spans criteria; no action. |

## Report 02: Data Safety Playtest

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Storage failure is silent | Confirmed | Must fix | `index.html:321` has an empty `catch`. Safari private windows and full storage would lose edits with no warning. |
| 2 | Two tabs overwrite each other | Confirmed | Should fix | No `storage` listener anywhere. A warning banner is enough. |
| 3 | Empty file or file with no `matches:` offers to replace the bank with 0 comments | Confirmed | Must fix | `index.html:335-337` turns both into an empty list without an error. Cheap to fix. |
| 4 | Start Over plus a reload is permanent | Confirmed | Must fix | Undo lives in memory only, while Start Over saves an empty bank at once. Keep one backup copy before destructive actions. |
| 5 | Save Over doesn't detect outside edits and is lost on reload | Confirmed | Idea | True from code, but Save Over is Chrome/Edge only and Mike uses Safari. |
| 6 | Replace My Bank is the default button | Confirmed | Should fix | `index.html:216`. Make Add the default, or neither, when the bank isn't empty. |
| 7 | An empty `matches:` entry shows a raw JavaScript error | Confirmed | Should fix | `index.html:350` reads `m.triggers` on `null`. One-line guard. |
| 8 | 5,000 comments render slowly | Rejected | | Mike's bank is 62 comments; 2 seconds at 5,000 is acceptable. Revisit if banks grow. |

## Report 03: Non-Coder Teacher Walkthrough

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | Headings and buttons aren't Title Case | Confirmed | Must fix | Breaks a hard rule in `AGENTS.md`; checked `index.html:140-142, 188` and others. Update matching names in `README.md`. |
| 2 | Phone layout leaves little room for comments; small tap targets | Confirmed | Should fix | Nothing breaks (no sideways scroll), but the sidebar takes most of the screen. Collapse it on narrow screens. |
| 3 | Programmes and Criteria editor uses dash-syntax text | Confirmed | Should fix | `index.html:186-199`. A forgotten dash silently makes a criterion into a programme. A live preview is the smaller fix; a form editor is the bigger one. |
| 4 | No hint where the Espanso file lives; Mac-only steps | Confirmed (Mac part) | Should fix | Mike decided on 2026-11-29 that the app is Mac only (see `docs/plan.md`). Add the Mac "where is my Espanso file" hint; no Windows steps. |
| 5 | Tag suggestions stop after the first comma; no focus rings | Confirmed | Should fix | `<datalist>` matches the whole input (`index.html:163`); only the search box has a focus style (`:44`). Tag chips plus a global `:focus-visible` rule. |

## Fixed

The five Must-fix findings (01-1, 02-1, 02-3, 02-4, 03-1) are fixed in PR #4 and were tested in Chromium with Mike's bank.

Fixed on 2026-12-06 (Mike chose the small fixes): 01-2 and 01-3 (form and regex matches kept on export; form matches no longer get an empty `replace:`), 02-2 (banner when another tab changes the bank), 02-6 (Add to My Bank is the main button when a bank exists), 02-7 (blank entries skipped), 03-4 (Copy Path for the Espanso folder in Export; the hint was already there), 03-5 (tag chips; the focus ring was fixed on 2026-12-05). Still open: 03-2 (phone sidebar) and 03-3 (Programmes editor), sent to reviewers as brief 09.

## Process Notes

- The reviewer didn't update the queue rows, so the builder did.
- Reports also asked: in-app Help button (Idea, Needs Mike) and remembering the Save Over file across reloads (not needed while Mike uses Safari).
