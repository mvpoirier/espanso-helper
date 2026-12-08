# Brief 10: Fix Check of the 8 December Fixes

## Goal

Check, independently, that the fixes in PR #44 work and broke nothing else. They came from reports 07 and 08 (`check-07-09.md`).

## Context

- `docs/review/check-07-09.md` (what was found and what was decided), `report-07-bank-loading.md`, `report-08-fix-check.md`.
- `index.html` on `main` (look for `mergeProgramme`, `pairRenames`, `useShipped`, `snapshot`), `README.md`.
- Sample bank: `MVP Espanso Comment Bank 2026-11-05.yaml`. The MVP Comment Bank comes from https://mvpoirier.github.io/mvp-feedback/extension/mvp_espanso.yaml.
- Decided by Mike, not bugs: built-in task rubrics are added to every real bank; duplicate triggers are on purpose.

## Tasks

1. **First visit:** in a fresh browser profile (or after clearing site data), the MVP Comment Bank loads by itself. Undo must not be offered to go back to an empty bank.
2. **Add to My Bank:** make a copy of the sample bank with one new comment under a new criterion, and one programme with levels where yours has none. Import it with Add to My Bank. The new criterion and levels should appear, your own criteria and levels must not change, a backup must be kept, and the message should count new and existing comments correctly.
3. **Newer-bank offer:** when the app offers a newer MVP Comment Bank (you can serve a changed copy locally and point the page at it, or describe how you tested), accept it, then Undo and Redo. Undo should bring the offer back; Redo should hide it. Try Replace My Bank and Ignore too.
4. **Undo and task rubrics:** after Undo and Redo of several steps, the built-in task rubric (Y9 U2 Lab Design) must not be added twice, and the MYP grid must not be set up again.
5. **Programmes editor:** in one save, rename a programme next to one you delete; rename a criterion and delete another; change only the order; rename two neighbours at once. Comments should follow their renamed line, go to Unsorted or No Criterion only when their line is deleted, and never move to a different programme or criterion. Check Undo and Redo.
6. **Damaged tags:** import a file whose `# comment-bank-meta:` line has tags that are numbers, `null` or empty strings. Import should work and only real tags should show.
7. **Regression:** run the usual check (import, search, add, edit, delete, undo/redo, start over, export, Get MVP Feedback for Chrome) and watch the console.

## Out of Scope

- The four brief 09 ideas (Mike chose Later).
- MVP Feedback itself. Rewriting the code: describe fixes in words.

## Tools Needed

A desktop browser (Safari is Mike's; Chrome is fine, say which). A local web server helps for task 3.

## Output

`docs/review/report-10-fix-check-8-dec.md`, using `TEMPLATE-report.md`. For each task say Pass or the finding.

## Done When

The report covers all 7 tasks, and the queue row says **Done (PR #n)**.
