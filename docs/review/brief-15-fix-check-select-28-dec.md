# Brief 15: Fix Check of Select, the Tag List and the 28 December Fixes

**Suggested reviewer:** needs a browser · **Effort:** High · **Run with:** Neon High · Opus Medium · **Branch:** `review/15-fix-check-select-28-dec` · **Output:** `docs/review/report-15-fix-check-select-28-dec.md` · **Version to review:** `main` at `b1b0617` or later

## Goal

Find anything that Select, the Tag List or the 28 December fixes broke or missed. They change many comments at once and how files are read, and the exported file is the owner's only backup.

## Context

- PR #80 (Select and the Tag List) and PR #82 (import, trigger, search and PDF fixes). Read their descriptions and diffs.
- The 29 December fixes: Save Over warns when the file changed since it was opened, and deleting a programme clears its strands and says what joins the export. Try both (Save Over needs Chrome or Edge and a real file).
- `docs/review/report-14-fix-check-24-dec.md`: the last check. Don't repeat it.
- `test/browser.js`: what the automatic tests already cover. Look for what they don't.

## Tasks

1. **Select.** Move, tag, untag and delete several comments, with Shift-click, search, the year switch, Cards and Compact. Is anything out of sight ever changed? Is each action one Undo step?
2. **Tag List.** Rename, swap two names, join and remove tags, then Undo, Redo, export and import. Does every comment end up with the right tags?
3. **Hand-written files.** Import files with unquoted numbers, dates, `yes`/`no`, `null`, triggers with commas or spaces, repeated forms and regexes, anchors and `<<` merges. Compare each value with what Espanso would read, before and after an export.
4. **Add to My Bank.** Add the same file twice, then a changed copy. Is anything dropped, doubled or filed in the wrong place?
5. **Search and PDF.** Markdown, HTML, form, image and regex comments, `#tag`, and accents typed both ways.
6. **Keyboard and phone.** Use Select and the Tag List with the keyboard only, and at 390 px, in light and dark.

## Out of Scope

- Fill-In Blanks and Find and Replace (ideas, not built), and the phone menu, bigger phone arrows and Programmes preview (the owner chose Later).
- Blocking repeated triggers (they are deliberate), and task rubrics (MVP Feedback only).

## Tools Needed

A browser and `node test/browser.js`. If Safari or Espanso is available, use it for tasks 1 and 3; if not, say so in the report.

## Output

The file named above, following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/15/`.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/15-fix-check-select-28-dec` and the queue row says **Done (PR #n)**.
