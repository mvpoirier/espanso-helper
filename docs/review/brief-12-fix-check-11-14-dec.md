# Brief 12: Fix Check of the 11 to 14 December Changes (Reorder, Own Default Bank, Strand Export)

**Suggested reviewer:** needs a browser · **Effort:** High · **Run with:** Neon High · Opus 5.5 High · **Branch:** `review/12-fix-check-11-14-dec` · **Output:** `docs/review/report-12-fix-check-11-14-dec.md` · **Version to review:** `main`

## Goal

Check, independently, that the changes merged on 14 December work and broke nothing: reordering comments within a group (PR #59), the bundled default bank (PR #59), leaving MYP strand comments out of the Espanso export (PR #56), the rename and Undo fixes (PR #55), and the MYP-only starter and export check (PR #62).

## Context

- `index.html` on `main` (look for `isMYPSciGrid`, `starterMissing`, `exportRubric`, `pairRenames`, and the ▲/▼ and drag handle on comments), `mvp_espanso.yaml` in the repo root, `README.md`, `docs/handoff.md`.
- Decided by Mike, not bugs: this app and MVP Feedback keep separate banks; the default bank has 63 Espanso comments and no rubric comments; MYP strand comments and task rubrics belong to MVP Feedback; duplicate triggers are on purpose; the export drops the file's own top notes.
- Sample bank: `MVP Espanso Comment Bank 2026-11-05.yaml`. Earlier checks: `docs/review/check-10.md`, `check-11.md`.

## Tasks

1. **First visit:** with empty browser storage, the default bank loads (63 comments, no MYP strand comments). Export and re-import it: nothing lost or duplicated. Change the repo file's content in a local copy and check the "newer bank" banner offers Merge, Replace All or Ignore, and each does what it says, with Undo.
2. **Reorder:** in a criterion's list, move comments with ▲/▼ and by dragging. Check the first and last rows, a list of one, search results and Compact mode, then reload (order kept), export `.yml` and Save as PDF (order carries over), and Undo/Redo.
3. **Strand export:** import a bank with MYP strand comments (the sample bank plus Add MYP Starter Comments on MYP Sciences). The default export leaves them out; tick Include MYP Rubric Strand Comments and they return. The export dialog's footer wording matches the tick box. Give Extended Essay a rubric grid by hand: its comments must stay in the default export and it must not be offered Add MYP Starter Comments.
4. **Starter offer:** Add MYP Starter Comments twice, and after removing the `myp starter` tag from them: no empty Undo step, a clear message, and the offer hides.
5. **Renames:** rename two neighbouring programmes or criteria at once in the editor; comments stay with the right ones; Undo restores them.
6. **Console and phone:** watch the console throughout; at 390 px wide check the reorder controls are usable.

## Out of Scope

- Compact List keyboard and phone-clipping findings already in `check-11.md` (fix group B). MVP Feedback (its own queue).
- Rewriting code: describe fixes in words.

## Tools Needed

A browser, the sample bank above, a way to resize the window to 390 px.

## Output

`docs/review/report-12-fix-check-11-14-dec.md` following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/12/`.

## Done When

- Every task is answered ("no findings" counts) or marked not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/12-fix-check-11-14-dec` and the queue row says **Done (PR #n)**.
