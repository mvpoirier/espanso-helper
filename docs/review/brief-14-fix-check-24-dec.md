# Brief 14: Fix Check of the 24 December Releases

**Suggested reviewer:** needs a browser · **Effort:** High · **Run with:** Neon High · Opus Medium · **Branch:** `review/14-fix-check-24-dec` · **Output:** `docs/review/report-14-fix-check-24-dec.md` · **Version to review:** `main` once the pull request that adds this brief is merged

## Goal

Find anything the three 24 December releases broke or missed. They changed export, import, Undo and the main screens, and the exported file is the owner's only backup.

## Context

- PR #74 (data safety, everyday bugs, tests), PR #76 (Tidy Cards look) and the pull request that adds this brief (export of odd characters, offline copy, smaller helpers). Read their descriptions and diffs.
- `docs/review/check-12-13.md`: what the audit found and what was done.
- `test/browser.js`: what the automatic tests already cover. Look for what they don't.
- Never tested: Safari, and loading an exported file in a real Espanso install.

## Tasks

1. **Export and import.** Build a bank with your own awkward text (blank lines at the end, tabs, emoji, quotes, `{{variables}}`, repeated triggers, comments with forms, images or regex). Export, import with Replace My Bank and compare. Read the export with a second YAML reader too.
2. **Undo and the export reminder.** Mix edits, imports, exports, Undo and Redo. Does the count at the top right stay true, and does Save Over always name the right file?
3. **Edit form.** Try Esc, Cancel, ⌘Return, Keep Editing, Duplicate, Delete and changing programme in different orders, for new and existing comments. Can typing ever be lost, or saved to the wrong comment?
4. **Offline copy (`sw.js`).** Visit once, go offline and reload. Go back online with a changed `index.html`: is the new version always shown? Can a mix of old and new files be served? Confirm that no comment text is ever stored or sent by it.
5. **Look.** Cards, Compact, More menu, New Comment and More Options at 1280 × 800, 1470 × 956 and 390 px, in light and dark. Tab through with the keyboard only.
6. **Code read.** Read the `index.html` diff for the day for mistakes that none of the above would show.

## Out of Scope

- The phone menu, bigger phone arrows and Programmes preview (the owner chose Later).
- Blocking repeated triggers (they are deliberate), and task rubrics (MVP Feedback only).

## Tools Needed

A browser and `node test/browser.js`. If Safari or Espanso is available, use it for tasks 1 and 3; if not, say so in the report.

## Output

The file named above, following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/14/`.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/14-fix-check-24-dec` and the queue row says **Done (PR #n)**.
