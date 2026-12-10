# Brief 11: Fix Check of the 10 December Changes (Feedback Builder Removed, Compact List)

**Suggested reviewer:** needs a browser · **Effort:** High · **Run with:** Neon High · Opus 5.5 High · **Branch:** `review/11-fix-check-10-dec` · **Output:** `docs/review/report-11-fix-check-10-dec.md` · **Version to review:** `main`

## Goal

Check, independently, that PR #45 (Feedback Builder screen removed, Cards/Compact switch added) works and broke nothing: no lost comments, no dead buttons, no leftover words about the Builder, and a usable phone layout.

## Context

- `index.html` on `main` (look for `compact`, `in-prog`, and the programme page's set-up offers "Add MYP Starter Comments" and "Use the Codes"), `README.md`.
- Decided by Mike, not bugs: the Feedback Builder is removed from this app; the grid data and rubric comments stay in the bank; Compact List is a Cards/Compact switch that remembers its choice; task rubrics are MVP Feedback only; duplicate triggers are on purpose.
- Sample bank: `MVP Espanso Comment Bank 2026-11-05.yaml`. The MVP Comment Bank loads from https://mvpoirier.github.io/mvp-feedback/extension/mvp_espanso.yaml.

## Tasks

1. **Old data:** load a bank that has rubric grids and rubric comments (the MVP Comment Bank). Nothing should be lost or shown twice, the grid data should survive export to `.yml` and re-import, and no screen or button should still lead to the removed Builder.
2. **Set-up offers:** on a programme's page, try "Add MYP Starter Comments" and "Use the Codes". Each should work once, be undoable, and not duplicate comments when pressed twice.
3. **Compact List:** switch Cards and Compact on All Comments, a programme page and search results. Check the choice is remembered after reload, long comments can be read (click a line), edit, copy, delete, star and drag reorder still work, and the programme pill hides only where the heading already names it.
4. **Words:** search `index.html`, `README.md` and in-app help for "Feedback Builder", "builder" and rubric wording that is now wrong. Check Title Case on new buttons.
5. **Phone and keyboard:** at 390 px wide, check both list modes and the switch. Tab through the switch and a compact line: focus should be visible.
6. **Console:** watch it throughout.

## Out of Scope

- The Programmes editor ideas already marked Later. MVP Feedback (its own queue).
- Rewriting code: describe fixes in words.

## Tools Needed

A browser, the sample bank above, a way to resize the window to 390 px.

## Output

`docs/review/report-11-fix-check-10-dec.md` following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/11/`.

## Done When

- Every task is answered ("no findings" counts) or marked not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/11-fix-check-10-dec` and the queue row says **Done (PR #n)**.
