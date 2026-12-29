# Handoff

The first thing a new chat reads. Keep it current and short.

## Where Things Stand (2026-12-28)

- Live at https://mvpoirier.github.io/espanso-helper/ (GitHub Pages, from `main`).
- A first visit loads the default bank, `mvp_espanso.yaml` in this repo (64 Espanso comments, no rubric comments; Mike, 14 Dec 2026); a changed file is offered in a banner. MVP Feedback keeps its own separate bank and this app no longer reads it.
- **Reorder comments** (14 Dec 2026): in a criterion's list each comment has ▲/▼ buttons and a drag handle; the order carries into the export and Save as PDF.
- The app is `index.html` plus `vendor/js-yaml.min.js`. No build step. Tests: `node test/browser.js`.
- **Audit of 24 Dec 2026:** batches A (data safety and export), B (everyday bugs) and D (upkeep, tests) are built. Batch C (look): Mike chose A, Tidy Cards, desktop only; built the same day. Changes since the last export are counted in `lib.changes` (below 0 means Undos back past the export). Findings and what was done: `docs/review/check-12-13.md`.
- **Second round, 24 Dec 2026:** export fixes for invisible characters and text ending in blank lines, offline copy (`sw.js`), Keep Editing, Show after adding elsewhere, ⌘Return, a warning when an import has the same trigger with other wording, and "for another year" in the count. Safari and a real Espanso install have not been tested, but exports were read with the YAML libraries Espanso uses (`serde_yaml` 0.8.17 in 2.3.0, `serde_norway` in development).
- **Self-check, 28 Dec 2026** (Mike's "Fix and publish" through Workflow HQ): small fixes, each with a test. Numbers and dates in hand-written files stay as typed; editing keeps triggers with a comma or space; Add to My Bank keeps every form and regex; Markdown, form, HTML and image comments are searched and printed; `#tag` search; # lines inside a comment aren't headings; a file dropped while a box is open waits. Speed was measured with 2,000 made-up comments (about 0.1 s to redraw, not counting page layout), so nothing was changed there.
- **Saved comments re-check, 29 Dec 2026** (Mike's "Re-Check and Mock-Ups"): three fixes, each with a test. Undo and Redo now carry the backup copy too (`backupBefore` on the step, set by `writeBackup`), so undoing a Restore, Replace, Add or Start Over leaves Restore Previous Bank offering what it did before; a backup that can't be saved shows a message instead of nothing; a saved bank with damaged parts still opens (`tidyBank`). Not changed: there is still one backup only, see the Backup History idea.
- Mac only (Windows out of scope, see `docs/plan.md`). Mac app: Safari **File → Add to Dock** (manifest and icon are in place).
- Reviewer workflow is set up: `AGENTS.md`, `CLAUDE.md`, `REVIEWER.md`, `docs/review/`.
- **UI and UX review (2026-12-10, Mike's choices of 9 Dec):** the **Feedback Builder is removed** (marking lives in MVP Feedback only). Grids, strands, levels, years and the built-in task rubrics all stay in the bank and the export; the builder's two set-up offers (Add MYP Starter Comments, Use the Codes in Your Comments) now show at the top of that programme's page (`gridSetup`). New **Cards or Compact** switch above the comment list (`listView`, remembered in this browser). Mike also chose to keep the two apps' own looks and names. Left for later from the review: the New Comment dialog's field order, counts with the year switch, the phone sidebar.
- **Task rubrics are MVP Feedback only (Mike, 10 Dec 2026):** this app no longer adds built-in task rubrics (`task-rubrics.js` removed), and the MVP Comment Bank loads without its task rubrics (Y9 U2 Lab Design). Banks that already have Y9 U2 Lab Design keep it. Never add task rubrics here again.
- Older notes (reviews fixes of 5 and 8 Dec, Feedback Builder, Save as PDF, programme reorder, MVP Feedback move) and the milestone table: `docs/handovers/handoff-to-2026-12-16.md`.

## Open Work (Priority Order)

1. Later (Mike, 24 Dec): phone menu and bigger phone arrows, Programmes preview. Mock-ups are in the Workflow HQ project files, `espanso-polish-mockup/`.
2. Reviewer briefs 01 to 13 are all Checked and their fixes are built, except 12's bigger phone arrows (Later). Brief 14 (all three 24 Dec releases) is Checked and its fixes are built the same day; what is left of its ideas is in the report's last table.
3. Select and Act (`changePicked`) and the Tag List (`openTags`), Mike's picks of 24 Dec from mock-ups, are built. Brief 15 (Checked, all six findings built) covers them and the 28 Dec fixes (PR #82, merged 29 Dec).
4. Four ideas wait for Mike's pick (`docs/ideas/`): Fill-In Blanks, Find and Replace, Backup History and Changes Since Last Export. Fable's mock-ups of 29 Dec are in the project files, `espanso-ideas/`. Don't plan or build them yet.
5. The three findings of the 29 Dec recheck are fixed (Mike's go, 29 Dec): Save Over warns if the file changed since it was opened, deleting a programme clears its strands and says what joins the export, and the search box has a name. Brief 15 covers them too.
