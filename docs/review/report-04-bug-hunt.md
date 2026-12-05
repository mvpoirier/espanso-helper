# Report 04: Focused Bug Hunt (Dialogs, Programmes & Edit Validation)

- **Model:** Gemini (Antigravity) · **Effort:** High · **Date:** 2026-11-30
- **Scope:** Unbriefed bug hunt requested and approved by Mike (chat-first, keepers only), cross-checked against `docs/review/check-01-03.md` and `docs/handoff.md` (zero overlap; PR #8 Save as PDF reviewed separately on PR #8).
- **Commit reviewed:** `2bcd7ae` (`main`)

## What I Checked

- Full read-through of `index.html` and live verification in headless Chromium using `MVP Espanso Comment Bank 2026-11-05.yaml` (dialog keyboard handling, Programmes & Criteria edit/delete behavior, Edit Comment validation, and Export sanity check).

## Findings

### F1: Pressing Enter in Edit Comment (or Export) silently cancels and discards all changes

- **Severity:** Must fix
- **Where:** `index.html:161-162` (and `189-190`), `index.html:211-212` (and `890`, `918`); same close-button markup at `197` and `220`
- **Evidence:** Inside `<form method="dialog" id="formEdit">`, the top-right close button is `<button class="btn ghost" value="cancel" formnovalidate>✕</button>` (`index.html:162`) with no `type="button"`. In HTML forms, `<button>` defaults to `type="submit"`, and the **first** submit button in DOM order is the implicit Enter-key button. Similarly, `#dlgExport` puts `<button class="btn ghost" value="close">✕</button>` (`index.html:212`) before the `File name` `<input>` (`index.html:890`) and `Download` button (`index.html:918`).
  - **Reproduction (verified in Chromium):** Open **+ New Comment** (or **Edit**), type comment text, enter `\enterbug` in **Trigger** (or edit **Tags** / **Short name**), and press **Enter** → dialog closes with `returnValue === "cancel"` and silently discards all edits (not in Undo history). In **Export for Espanso**, pressing **Enter** in **File name** closes the dialog without downloading.
- **Suggested fix:** Add `type="button"` to all dialog header `✕` buttons and `Cancel` buttons (closing via `dlg.close("cancel")` / `dlg.close("close")`), leaving **Save** (or **Download** in `#dlgExport`) as the sole `type="submit"` button in each dialog form.

---

### F2: Deleting a programme or criterion silently reassigns comments to the wrong item, orphans deleted-tail comments, and breaks "All Comments"

- **Severity:** Must fix
- **Where:** `index.html:781-805` (interacting with `index.html:528-529, 572, 576-587, 623-625, 661-664`)
- **Evidence:**
  1. **Positional rename heuristic misfires on deletion (`index.html:790-801`):** `progs.forEach((p, i) => { const o = old[i]; ... })` matches strictly by array index. Deleting a programme or criterion shifts every item below it up by one; because the deleted name is no longer present, `!progs.some(x=>x.name===o.name)` / `!p.criteria.includes(oc)` evaluates to `true` and **silently moves every comment from the deleted programme/criterion onto whichever item slid into its slot**.
  2. **Deleted last programme orphans its comments (`index.html:792, 572, 576-587`):** `progs.forEach` stops at the shorter array's length, leaving the deleted last programme's comments tagged with the removed `c.programme` string — invisible under both **Programmes** and **Unsorted** in the sidebar.
  3. **Stale `view.crit` (`index.html:803`):** Clearing `view.prog = null` never clears `view.crit`, so `matches()` (`index.html:529`) keeps filtering by the old criterion while the heading reads `"All Comments"`.
  - **Reproduction (verified in Chromium with Mike's 62-comment bank):** Click **MYP Sciences → B: Inquiring and designing**, open **Programmes → Edit**, delete `MYP Sciences` (first) and `General` (last), click **Save** → all 24 `MYP Sciences` comments move into `DP Sciences` with rewritten criteria; all 8 `General` comments vanish from sidebar counts; main view displays `"All Comments"` with **0 cards** (`"Nothing here yet."`). Deleting only `- B: Inquiring and designing` from `MYP Sciences` silently merges all 7 Criterion B comments into `C: Processing and evaluating` (11 → 18).
- **Suggested fix:**
  - Only apply the index-based rename heuristic when the programme count (or criterion count within the same programme) did **not** shrink — or track explicit renames/deletes instead of matching by position when list length changes.
  - After saving `lib.programmes`, normalize orphaned comments: move comments whose `programme` no longer exists to `programme: "", criterion: ""` (Unsorted), and clear `criterion: ""` when a criterion no longer exists in its programme.
  - When `view.prog` is removed, clear both `view.prog = null` and `view.crit = null`; when `view.crit` no longer exists in the active programme, clear `view.crit = null`.

---

### F3: Edit Comment validation can be bypassed to save triggerless comments (silently dropped on export) or triggers containing spaces

- **Severity:** Should fix
- **Where:** `index.html:177, 504, 717, 720-743, 887, 892`
- **Evidence:**
  1. **Comma/space-only triggers pass validation (`index.html:177, 717, 722-731`):** `#fTrigger` only uses HTML `required`, which accepts `", , "`. `parseTriggers(", , ")` returns `[]`, so `validateEdit()`'s trigger loop runs zero times and leaves **Save** enabled. Saving creates `triggers: []`, which `toEspansoYaml()` (`index.html:504`) silently skips — while `openExport()` (`index.html:887, 892`) still reports `"63 comments ready. The file has been checked and reads back correctly."` even though only `62` matches were written.
  2. **3+ `"Heads up"` warnings hide hard errors and re-enable Save (`index.html:740-742`):** `.slice(0, 3)` runs *before* computing `$("#btnSave").disabled = unique.some(m=>!m.startsWith("Heads up"))`. Entering `\www, \ebi, \iw, bad trigger` fills all 3 slots with `"Heads up"` warnings, truncating the space-in-trigger error and re-enabling **Save**.
- **Suggested fix:** Track `errors` and `warnings` separately in `validateEdit()`, push an error when `$("#fTrigger").value && !trig.length`, compute `$("#btnSave").disabled = errors.length > 0` from the **unsliced** errors array, and display errors before warnings. Also compare the exported match count against `lib.comments.length` in `openExport()`.

## What I Couldn't Do

- Read-only code audit and headless Chromium checks only; no changes made to `index.html`.
