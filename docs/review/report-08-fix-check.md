# Report 08: Independent Fix Check of the 5 December Fixes (PR #34)

**Brief:** `brief-08-fix-check.md` · **Reviewer:** Gemini (Antigravity) (independent, non-Claude) · **Date:** 5 Dec 2026 · **Commit checked:** `5bc9661` (PR #34 `8f64a0c`)

## Summary

Independently checked all fixes from PR #34 (`8f64a0c`) across `index.html` and `README.md` covering reports 04–06 and the focused bug hunt (`check-04-06.md`), plus Node fuzz tests on `parseEspanso` with 10 damaged `# comment-bank-meta:` inputs.

- **Browser note:** Audited via code inspection and Node verification of `parseEspanso` / `vendor/js-yaml.min.js`; interactive Safari/Chrome screen-reader and click-through testing could not be run in this headless VM.
- **Overall:** **0 Must fix**, **1 Should fix** (two remaining edge cases in the plain-text Programmes & Criteria editor: renaming one line while deleting another, and reordering two programmes with equal criterion counts), **1 Idea** (filter non-string entries out of `mm.t` so a damaged `null` tag doesn't appear as `"null"` in the sidebar). All other fixes in PR #34 **Pass** cleanly!

## Task-by-Task Results

| Task | Result | Notes |
|---|---|---|
| 1. Programmes and Criteria | **Should fix (1)** | Deleting first/middle/last programme or deleting a criterion cleanly moves comments to Unsorted / No Criterion, resets `view.prog`/`view.crit`, and Undo/Redo restores them. Two edge cases remain (Finding #1 below): (a) renaming one programme/criterion while deleting another in the same Save drops the renamed line's comments to Unsorted / No Criterion; (b) swapping the order of two programmes that have the same criterion count can mismatch positional criterion checks. |
| 2. Edit Comment | **Pass** | Comma/space-only triggers are blocked (`index.html:1337`), errors sort ahead of `"Heads up"` notes and always disable Save (`index.html:1339–1341`), and Return in `#fTags`/`#fTrigger`/`#fLabel` submits `#btnSave` cleanly (`✕`, Delete, Duplicate, Cancel all have `type="button"`). |
| 3. Export | **Pass** | Return in `File name` calls `doDownload()` (`index.html:1556`); `withTrig` matches `back.matches.length` and reports comments with no trigger (`index.html:1535–1536`). |
| 4. Get MVP Feedback for Chrome | **Pass** | Button is always visible in the sidebar (`index.html:870`); offline check runs for both empty/sample banks and non-empty banks (`index.html:1725, 1740`); blocked online fetch falls back to plain download with accurate message (`index.html:1742`); Espanso forms omitted are counted and reported (`index.html:1738`). |
| 5. Import (damaged meta) | **Pass (1 Idea)** | Tested 10 damaged `# comment-bank-meta:` lines in Node (broken JSON, array, `null`, `programmes: null`, mixed `null`/number/blank entries, bad `levels`/`strands`, `items` with `null` or wrong types, `programmes: []`, `__proto__`): zero crashes and clean fallback to defaults. Tiny polish in Finding #2 below (`mm.t.map(String)` turns `null` into `"null"`). |
| 6. Accessibility | **Pass** | `:focus-visible` ring is global (`index.html:45`); all 6 dialog `✕` buttons have `type="button" data-close aria-label="Close"` (`index.html:285, 325, 341, 349, 361, 383`); Feedback Builder extra-line `✕` has `aria-label="Remove this line"` (`index.html:1204`); `#toast` has `role="status" aria-live="polite" aria-atomic="true"` (`index.html:406`). |
| 7. Wording | **Pass** | `README.md` and `index.html` match: `127` MYP starter comments, `Clear Sample Comments`, `First Time`, `Level Line for …`, Title Case headings, Start Over warning mentions programmes & order (`index.html:500`), Privacy notes the MVP Comment Bank and MVP Feedback downloads. |
| 8. Regression | **Pass** | Code audit and Node YAML checks found no regressions in import, search, add, edit, delete, undo/redo, start over, export, or Save as PDF. |

## Findings

| # | Task · File & Line | Severity | What is wrong (with evidence) | Suggested fix |
|---|---|---|---|---|
| 1 | Task 1 · `index.html:1408–1437` | **Should fix** | **Two edge cases in Programmes & Criteria rename/reorder matching:** <br>(a) *Rename one while deleting another:* Because `sameProgs` is `old.length === progs.length` (line 1411), deleting one programme while renaming another in the same Save sets `sameProgs = false`, so `old.find(x => x.name === p.name)` returns `undefined` for the renamed programme and lines 1432–1435 dump its comments into **Unsorted**. The same occurs when deleting one criterion while renaming another in the same programme (`o.criteria.length === p.criteria.length` is `false`, dropping the renamed criterion's comments into **No Criterion**). <br>(b) *Reordering two programmes with equal criterion counts:* When `sameProgs` is `true` and two programmes swap positions, line 1413 uses `o = old[i]` (positional) rather than matching by name first — if both swapped programmes have the same number of criteria and share a criterion name, the positional criterion loop on line 1417 compares criteria across two *different* programmes. | Match by name first: `const o = old.find(x => x.name === p.name) || (sameProgs ? old[i] : null);` (fixing the reorder bug cleanly). For simultaneous rename + delete in the plain-text box, add a short hint in `#dlgProgs` ("Rename and delete in separate saves"), or replace the textarea with a row-based editor (see Brief 09). |
| 2 | Task 5 · `index.html:666` | **Idea** | When a damaged `# comment-bank-meta:` line has `t: [null, 1, "ok"]`, `Array.isArray(mm.t) ? mm.t.map(String) : []` turns `null` into the literal tag `"null"` in the sidebar. | Filter to non-empty strings: `Array.isArray(mm.t) ? mm.t.filter(x => typeof x === "string" && x.trim()) : []`. |
