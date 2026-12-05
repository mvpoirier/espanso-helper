# Brief 08: Fix Check of the 5 December Fixes

## Goal

Check, independently, that the fixes in PR #34 work and broke nothing else. They came from reports 04 to 06 and the focused bug hunt (`check-04-06.md`).

## Context

- `docs/review/check-04-06.md` (what was found and what was decided), `report-04-bug-hunt.md`, `report-04-chrome-panel.md`, `report-05-code-privacy.md`, `report-06-proofread.md`.
- `index.html` on `main`, `README.md`.
- Sample bank: `MVP Espanso Comment Bank 2026-11-05.yaml`.
- Decided by Mike, not bugs: built-in task rubrics are added to every real bank; duplicate triggers are on purpose.

## Tasks

1. **Programmes and Criteria:** delete a programme (first, middle and last), delete a criterion, rename one while deleting another, and change only the order. Comments of deleted lines should go to Unsorted or No Criterion and never to a different programme or criterion. Check the side panel, the view heading, Undo and Redo.
2. **Edit Comment:** triggers of only commas or spaces, a trigger with a space among three or more "Heads up" notes, and Return in each box. Save must be blocked only when there is a real error.
3. **Export:** Return in File name downloads; the count matches the file; comments without a trigger are reported.
4. **Get MVP Feedback for Chrome:** offline (and with the fetch blocked while online), an empty bank, sample comments only. Messages must be true, and the button must always be in the sidebar.
5. **Import:** files with a damaged `# comment-bank-meta:` line (wrong types, `null` entries, not JSON). Import should work with no error, and nothing odd should appear in the sidebar.
6. **Accessibility:** tab through the whole app. Check the focus ring is visible everywhere, every ✕ is read as "Close", and toasts are announced (a screen reader if you have one).
7. **Wording:** README and app text match what the app does (127 starter comments, Clear Sample Comments, Start Over warning).
8. **Regression:** run the usual check (import, search, add, edit, delete, undo/redo, start over, export, Save as PDF) and watch the console.

## Out of Scope

- Findings already listed as open in `check-01-03.md` (the older Should fixes), unless a fix made them worse.
- MVP Feedback itself. Rewriting the code: describe fixes in words.

## Tools Needed

A desktop browser (Safari is Mike's; Chrome is fine, say which). A screen reader helps for task 6.

## Output

`docs/review/report-08-fix-check.md`, using `TEMPLATE-report.md`. For each task say Pass or the finding.

## Done When

The report covers all 8 tasks, and the queue row says **Done (PR #n)**.
