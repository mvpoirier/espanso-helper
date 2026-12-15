# Builder's Check: Report 11

Checked by Claude (builder, Sonnet 5.5) on 2026-12-14 against `index.html` on `main` (`3cfdcf2`, which includes PR #59), and the report in PR #58 (Gemini). The review ran on `82c484f`, before PR #59 (comment reordering and the bundled default bank), so it did not test those. Task verdicts 1 to 4 and 6 are Pass. The two apps now keep separate banks (Mike, 14 Dec), so none of the findings assumes the old shared bank.

| # | Finding | Verdict | Priority | Reason |
|---|---|---|---|---|
| 1 | `FB.gridMYP` only looks for criteria A to D, so a programme such as Extended Essay (A to E) that is given a grid is offered "Add MYP Starter Comments", and `isMYPStrand` drops its rubric comments from the default Espanso export | Confirmed | Should fix (reviewer said Must fix) | Real (`feedback-core.js:60`, `index.html:695`, `1108`). It needs a teacher to set up a grid on a non-MYP programme first, and the backup tick box brings the comments back, so it is not data loss. Fix in `index.html` only (name or `p.levels` check), so `feedback-core.js` stays in sync with MVP Feedback. |
| 2 | Focus outline clipped by `overflow: hidden` on `.seg`, `.yr-switch` and Compact rows | Confirmed | Should fix | `:focus-visible` is outward (`index.html:45`) inside `overflow:hidden` containers (`169`, `178`, `184`). Use an inset ring there. |
| 3 | Truncated Compact text can't be expanded with the keyboard | Confirmed | Should fix | The click handler is on a plain `div` (`index.html:966`). Add `tabindex`, `role="button"`, `aria-expanded` and Enter/Space. |
| 4 | On a 390 px phone, Compact clips the `.pill.cell` badge on long rows | Confirmed | Should fix | `.card-top` is `max-width:42%; overflow:hidden` (`188`) next to the 130 px actions. Let it wrap on phones. |
| 5 | Export footer says everything comes back even when the strand tick box is off | Confirmed | Should fix | `index.html:1507` is unconditional. Show a different line when `nStrand > 0 && !exportRubric`. |
| 6 | Add MYP Starter Comments with starter texts present but the tag removed adds 0 and leaves a no-op Undo step and the offer | Confirmed | Should fix | `hasStarter` checks the tag only, `addMYPStarter` checkpoints before skipping (`560`, `565`). Skip the checkpoint when 0 are added, and say so. |
| 7 | Leftover "Feedback Builder" comments and unused `tasksAdded` | Confirmed | Idea | Tidy on the next touch. Header comment in `feedback-core.js` must match MVP Feedback. |

Questions from the reviewer: (1) Comment rows can now be reordered (PR #59, ▲/▼ and drag), added after this review; the sidebar ▲/▼ and `.yml` drop were what existed then. (2) Programme-only pages keep the criterion pill on purpose, so the CSS comment at `index.html:183` is slightly off; fix the comment only.

Fix group A (one small build, after Mike's go): findings 1, 5 and 6 (logic). Fix group B (one build): findings 2, 3 and 4 (keyboard and phone look in Compact). Idea 7 rides along. Not yet tested by anyone: PR #59's comment reordering and bundled bank, a candidate for a short fix check brief.

Built 2026-12-14 (Mike's go), fix group A: findings 1, 5 and 6 in `index.html` (`isMYPSciGrid`, export footer line, `starterMissing`).

Built 2026-12-15 (Mike's go), fix group B: findings 2, 3 and 4 in `index.html` (inset focus ring, keyboard expand with aria-expanded, phone top row wraps).
