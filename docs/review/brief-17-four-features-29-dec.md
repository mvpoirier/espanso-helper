# Brief 17: Check of the Four 29 December Features

**Suggested reviewer:** needs a browser · **Effort:** High · **Run with:** Neon High · Opus Medium · **Branch:** `review/17-four-features-29-dec` · **Output:** `docs/review/report-17-four-features-29-dec.md` · **Version to review:** `main` once all four are merged (Backup History, Changes Since Last Export, Find and Replace, Fill-In Blanks)

## Goal

Find anything the four features break or miss. Two of them keep copies of the bank, one changes many comments at once, and one changes what goes into the Espanso file.

## Context

- The four pull requests of 29 December 2026 and `docs/handoff.md` (Where Things Stand). The ideas are in `docs/ideas/`.
- `docs/review/report-15-fix-check-select-28-dec.md`: the last check. Don't repeat it.
- `test/browser.js`: what the automatic tests already cover. Look for what they don't.

## Tasks

1. **Backup History.** Start Over, Replace My Bank, Add to My Bank and Restore in different orders, with reloads between. Are the right three banks kept? Does Undo and Redo leave the list right? What happens with a very large bank?
2. **Changes Since Last Export.** Add, reword, move, retag, reorder, star and delete comments, then open the list. Is every line right, with repeated triggers too? Try Put Back, Undo, an export that leaves out strand comments, an import, and two tabs.
3. **Find and Replace.** Odd characters, `$`, emoji, accents typed both ways, text that matches inside a blank or `{{variable}}`, a search or tag on show, and several hundred matches. Is anything out of sight changed? Is it one Undo step?
4. **Fill-In Blanks.** Make comments with typed, several-line and list blanks and Today's Date; edit, rename and remove blanks; export and import. Import hand-written forms (the verbose `vars` form too) and check nothing you don't touch changes. Compare the file with Espanso's forms documentation.
5. **In Espanso, if available.** Load an exported file with each kind of blank, a form that also has `{{today}}`, and a list with one choice. Say exactly what Espanso showed.
6. **Keyboard, phone and dark.** Each new box with the keyboard only, at 390 px, in light and dark.

## Out of Scope

- The phone menu, bigger phone arrows and Programmes preview (the owner chose Later).
- Blocking repeated triggers (they are deliberate), and task rubrics (MVP Feedback only).

## Tools Needed

A browser and `node test/browser.js`. Task 5 needs Espanso on a Mac; if it isn't available, say so in the report.

## Output

The file named above, following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/17/`.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
