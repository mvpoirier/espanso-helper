# Review Report 10: Fix Check of the 8 December Fixes

- **Reviewer:** Gemini (Antigravity) — independent check
- **Model & Effort:** Gemini (Antigravity), High
- **Brief:** `docs/review/brief-10-fix-check-8-dec.md`
- **Version reviewed:** `main` (`036fed3`, after PR #44, #45, #46, #47, #48) — `index.html`, `MVP Espanso Comment Bank 2026-11-05.yaml`
- **Browser:** Desktop Chromium (Playwright, 1440 × 900)
- **Date:** 10 December 2026
- **Checks run:** Live browser execution of all 7 tasks (intercepting `mvp_espanso.yaml` in Playwright to test both first-visit loading and a modified newer-bank offer locally without touching the network), plus code inspection of `snapshot`, `undo`/`redo`, `pairRenames`, `mergeProgramme`, `applyImport`, `parseEspanso`, and `useShipped` in `index.html`.

## Summary

Six of the seven tasks **Pass** cleanly with zero console or page errors: first-visit auto-load leaves no empty-bank Undo step, **Add to My Bank** merges missing criteria and levels without touching existing ones and saves a backup, the newer-bank offer toggles cleanly through Accept / Undo / Redo / Replace / Ignore, Undo/Redo never duplicates MYP grid setup (and PR #46 removed built-in task rubrics from Espanso Helper), damaged tags (`123`, `null`, `""`, `"   "`, `false`, `{}`) are cleanly filtered on import, and the full regression flow works.

I found **0 Must fix**, **1 Should fix** (an edge case in `pairRenames()` when renaming two neighbouring lines at once), and **1 Idea**.

## Findings

| # | Severity | Where | What goes wrong | Evidence | Suggested fix |
|---|---|---|---|---|---|
| 1 | **Should fix** | `index.html:1235–1257` (`pairRenames`) | **Renaming two adjacent programmes or criteria at once can fail to pair them, moving all their comments to Unsorted / No Criterion.** When two neighbours change between kept lines (`og.length === 2, ng.length === 2`), `pairRenames` skips line 1243 (`og.length === 1 && ng.length === 1`) and relies solely on `nameLikeness(o, n) >= 0.6` with strict uniqueness (`scored[0][1] > scored[1][1]`). Two realistic cases both return an empty map `{}`: (a) **shared prefix tie**: `['Criterion A', 'Criterion B', 'Criterion C'] → ['Crit A', 'Crit B', 'Criterion C']` ties `"Criterion A"` and `"Criterion B"` at `4/6 = 0.667` against `"Crit A"`, so neither pairs; (b) **unrelated names**: `['DP', 'IA', 'General'] → ['Physics HL', 'Lab Report', 'General']` scores `< 0.6`, so neither pairs. (Undo does bring comments back cleanly.) | Verified in Playwright against `pairRenames()`: `pairRenames(['Criterion A','Criterion B','Criterion C'], ['Crit A','Crit B','Criterion C'])` → `{}`; `pairRenames(['DP','IA','General'], ['Physics HL','Lab Report','General'])` → `{}`. | When `og.length === ng.length` (same number of lines in the gap—no deletion occurred), pair unmatched entries by position (`og[i] → ng[i]`) after any high-confidence `nameLikeness` matches (or break `nameLikeness` ties using token overlap / same-index preference). |
| 2 | **Idea** | `index.html:1617–1618` (`useShipped`) | Accepting a newer shipped bank via **Replace My Bank** shows an inline **Undo** button in the toast (`line 1618`), whereas **Add to My Bank** (`useShipped("merge")`) shows only the plain `"Added N new comments…"` toast from `applyImport` (`line 1407`) without an inline Undo button (the toolbar Undo button still works). | Code inspection of `index.html:1407, 1617–1618`. | Pass `{label: "Undo", run: undo}` to the `applyImport` merge toast (or in `useShipped("merge")`) so both choices offer one-click Undo in the toast. |

## Task-by-Task Verdicts

1. **First visit:** **Pass.** Cleared storage and loaded `index.html` with `mvp_espanso.yaml` served via Playwright route: all 62 comments loaded automatically, `#btnUndo` and `#btnRedo` were disabled (`undoStack.length === 0`), and `commentBank.v1.shippedBank` was marked.
2. **Add to My Bank:** **Pass.** Cleared `DP Sciences` levels, imported a YAML with a new comment under new criterion `Criterion Z` (with conflicting `MYP Sciences` levels `["CHANGED-1","CHANGED-2"]`), `DP Sciences` `New Crit X` + levels `["L1","L2","L3"]`, and 1 duplicate comment: `MYP Sciences` gained `Criterion Z` while keeping its original levels `['1–2','3–4','5–6','7–8']`, `DP Sciences` gained `New Crit X` and `['L1','L2','L3']`, `commentBank.v1.backup` was saved, and the toast read `"Added 1 new comment (1 was already in your bank)"`.
3. **Newer-bank offer:** **Pass (with Idea #2).** Reloaded with a modified `mvp_espanso.yaml` (`+1` comment): banner appeared (`shippedIsNew() === true`); **Add to My Bank** hid the banner (`63` comments); **Undo** restored `62` comments and brought the offer back (`shippedIsNew() === true`); **Redo** re-applied `63` comments and hid the offer; **Replace My Bank** + **Undo** brought the offer back cleanly; **Ignore** dismissed the offer cleanly.
4. **Undo and task rubrics:** **Pass** *(noting PR #46)*. Since Brief 10 was queued, PR #46 (`9e52a60`) removed built-in task rubrics from Espanso Helper (`withoutTasks()`), so `Y9 U2 Lab Design` is no longer added (`tasks === 0`). Across 3 edits, 3 Undos and 3 Redos, `MYP Sciences` remained `1` and `mypGridDone` remained `true` (never duplicated or re-setup).
5. **Programmes editor:** **Partial pass — Finding #1 (Should fix).** Confirmed passing: rename next to a delete (`['MYP','DP','General'] → ['MYP','General Comments']`), rename criterion + delete another (`{'Criterion B': 'Criterion B (Lab)'}`), order-only change (`{}` — zero comments moved), and renaming two neighbours with distinct substrings (`['Alpha','Beta','Gamma'] → ['Alpha 2','Beta 2','Gamma']`). Fails on renaming two neighbours with a shared prefix or unrelated names (Finding #1). Undo/Redo works cleanly.
6. **Damaged tags:** **Pass.** Imported `# comment-bank-meta:` with `t: [123, null, "", "   ", "real-tag", false, {"a": 1}, "second-tag"]`: import succeeded with zero errors and only `["real-tag", "second-tag"]` were kept and displayed (`index.html:627`).
7. **Regression:** **Pass.** Tested import, add comment, search, export validation (`"2 comments ready. The file has been checked and reads back correctly."`), **Get MVP Feedback for Chrome** modal, Undo/Redo, and Start Over with **zero console or page errors**.
