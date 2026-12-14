# Builder's Check: Report 10

Checked by Claude (builder, Sonnet 5.5) on 2026-12-14 against `index.html` on `main`, and the report in PR #49 (Gemini). Task verdicts 1 to 4, 6 and 7 are Pass; findings traced in the code.

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | `pairRenames` leaves two neighbouring renamed lines unpaired (shared prefix tie, or unrelated names), so their comments go to Unsorted / No Criterion | Confirmed | Should fix | In a stretch with 2 old and 2 new names, only `nameLikeness >= 0.6` with a strict winner pairs them (`index.html:1235`). Fix: when the stretch has equal counts, pair leftovers by position after the likeness matches. Undo restores the comments. |
| 2 | Add to My Bank toast has no inline Undo, Replace does | Confirmed | Idea | Cosmetic; toolbar Undo works. Pass `{label: "Undo", run: undo}` to the merge toast. |

Fix group A (one small build): findings 1 and 2.

Built on 2026-12-14 (Mike's go): `pairRenames` pairs leftovers by position when a stretch has equal counts; merge toast has Undo. Checked by running `pairRenames` on the report's cases.
