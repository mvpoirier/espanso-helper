# Report 15: Fix Check of Select, the Tag List and the 28 December Fixes

- **Brief:** [brief-15-fix-check-select-28-dec.md](brief-15-fix-check-select-28-dec.md)
- **Model:** Claude Opus 5.6 · **Effort:** Medium · **Date:** 2026-12-29
- **Version reviewed:** `main` at `c4b01e7` (includes #86, the 29 December fixes)
- **Not independent:** Claude wrote this code.

**In short:** Select and the Tag List are safe: nothing out of sight was changed, and every action was one Undo step. The finding to fix first is in **Add to My Bank**: it can drop a comment and say it was already in your bank (finding 1).

## What I Checked

- `node test/browser.js`: 57 of 57 pass.
- My own scripts in Chromium at 1470 px, and at 390 px with touch, in light and dark. Banks were made up; the built-in bank was used too.
- For task 3, each file was read before and after an export with the two YAML readers named in `CLAUDE.md` (`serde_yaml` 0.8 and `serde_norway` 0.9), and the values compared. I also exported 1,500 comments with random awkward text (quotes, line breaks, `yes`, `null`, `#`, `{{x}}`, invisible characters). Both readers gave back all 1,500 exactly.

## Could Not Check

- Espanso itself. The readers are the same libraries, but the list of fields was my own, so whether Espanso refuses a file with `<<` in it is not known.
- Safari, a real phone and a screen reader.
- Save Over with a real file. I used a stand-in for the file.

## Task by Task

| Task | Result |
|---|---|
| 1. Select | Fine in Cards and Compact, with Shift-click, search and the year switch. A selected comment that goes out of sight is dropped from the selection. Undo gave back exactly the same bank. Findings 3 and 4 |
| 2. Tag List | Fine. Swapping two names, a three-way swap, joining three tags, renaming onto a removed tag, and odd characters all gave the right tags, also after Undo, Redo, export and import. Finding 6 |
| 3. Hand-written files | Triggers, text and labels keep what was typed. Other fields don't always: finding 2 |
| 4. Add to My Bank | Adding the same file twice adds nothing the second time. Finding 1 |
| 5. Search and PDF | Fine for Markdown, HTML, form, image and regex comments, `#tag`, and accents typed either way |
| 6. Keyboard and phone | Everything can be done with the keyboard, but finding 4. At 390 px nothing runs off the screen and the last comment can be scrolled clear of the bar |
| 29 December fixes | Save Over warns, and *Save Over Anyway* works. Finding 5. The programme message is covered by the tests, but see finding 3 |

## Findings

### 1. Add to My Bank drops comments that differ from yours, and says they were already there

- **Severity:** Should fix (first)
- **Confidence:** Certain
- **Where:** `index.html`, `applyImport`, `same1` (compares only the first trigger and the text)
- **Evidence:** each of these gave *Added 0 new comments (1 was already in your bank)*, and the difference was gone:
  - same trigger and text, but different variables (`{{x}}` as a day, then as a year);
  - triggers `:a, :c` when the bank has `:a, :b` with the same text: `:c` is not added;
  - the same comment with `word: true`, a new label or a new tag.

  Also, a file saved by Espanso Helper with one comment in two programmes adds only one of them. **Replace My Bank** keeps both.

  The file still has the dropped parts, so nothing is lost at that moment. But the new Save Over warning tells you to use Add to My Bank to keep the other changes. If the change was one of these, **Save Over Anyway** then removes it from the file too.
- **Suggested fix:** compare all triggers and the other settings as well, and the programme for files saved by Espanso Helper. For a comment that differs only in its label or tags, say so: *3 are in your bank with other tags or labels*.

### 2. Unquoted numbers still change in Markdown, HTML, form and regex comments

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html`, `parseEspanso` (`asTyped` covers trigger, triggers, text and label, not `extra`)
- **Evidence:** `markdown: 8.50` is exported as `8.5`, `html: 007` as `7`, `form: 1.0` as `1` and `regex: 1.10` as `1.1`. The Export box still says *The file has been checked and reads back correctly*.
  In two rarer cases ordinary text changes as well (`replace: 8.50` becomes `8.5`): when any comment in the file uses a type mark such as `!!bool true` or `!!float 2.50`, which turns the protection off for the whole file, and when the value comes in through a `<<` merge.
- **Suggested fix:** use the typed value for these four fields too, and read the file with a schema that accepts type marks. The Export check could compare them as well.

### 3. Moving strand comments with Select puts them in the Espanso export without saying so

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html`, `movePicked`
- **Evidence:** three MYP rubric strand comments moved to General: the export went from 64 comments to 67, and the message says only *Moved 3 comments to General*. Deleting a programme now does say this (#86).
- **Suggested fix:** add the same sentence to the move message.

### 4. With the keyboard, you lose your place after every Select action

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html`, `renderPickBar` (`had`) and the actions that redraw the page
- **Evidence:** after Add Tag, Remove Tag, Move and Delete by keyboard, focus is on the page itself and not on the bar. Getting from the first comment's tick box to the bar took 135 presses of Tab with 64 comments.
- **Suggested fix:** after an action, put focus back on its button, or on **Select All** when that button is greyed out. Put the bar before the comments in the page, or add a key that jumps to it.

### 5. The Save Over warning comes back after you do what it says

- **Severity:** Idea
- **Confidence:** Certain with a stand-in file
- **Where:** `index.html`, `fileSeen` (kept for the first opening of the file only)
- **Evidence:** the file changes elsewhere, and Save Over warns. Import it again with Add to My Bank, as told, then Save Over: the same warning says you would lose those changes, though you now have them.
- **Suggested fix:** when the same file is added (`isSameEntry`), remember its new contents for the open file too.

### 6. Small things

- **Severity:** Idea
- **Confidence:** Certain
- **Where and evidence:**
  - Taking a tag off every comment while on that tag's page jumps to **All Comments**, with your comments still selected somewhere in the list.
  - If a bank has a tag with capitals (`Keep Me`, only possible from a file), clicking its chip under **Add Tag** adds a second tag, `keep me`.
  - The Tags box opens with the ✕ in focus, not the first tag.
  - Add to My Bank with a programme you already have doesn't bring a criterion's own level names (`critLevels`), so a comment at one of those levels has no column in the grid.
- **Suggested fix:** stay on an empty tag page or say where you went; add the chip's tag as it is written; put focus on the first tag; copy `critLevels` in `mergeProgramme` as strands are.

## Questions for the Builder

None.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed | All triggers, the Espanso settings and each place a comment is filed are compared, so changed comments are added. When only tags, stars, short name or place differ, yours are kept and the message says so. |
| 2 | Confirmed | Built for all four fields, type marks and `<<`. The Export check doesn't compare them; a test does. |
| 3 | Confirmed | Built, with the same sentence as deleting a programme. |
| 4 | Confirmed | Focus goes back to the action's button or Select All, the bar comes before the comments, and Return on a tick box jumps to it. |
| 5 | Confirmed | Built. |
| 6 | Confirmed | All four built. An emptied tag page still closes, but the message says so and the selection is cleared. |
