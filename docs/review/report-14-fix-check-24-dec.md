# Report 14: Fix Check of the 24 December Releases

- **Brief:** [brief-14-fix-check-24-dec.md](brief-14-fix-check-24-dec.md)
- **Model:** Claude Opus 5.6 · **Effort:** Medium · **Date:** 2026-12-24
- **Version reviewed:** `main` at `7d9dbb4` (PRs #74, #76 and #77)
- **Not independent:** Claude also wrote these releases. This was a separate thread that had not seen the build.

## Summary

The day's fixes hold up. No Must fix. Five Should fix (three can cost the owner work or part of a backup, two are smaller) and three Ideas. None of findings 1, 2, 3 and 5 is new code gone wrong: they are older gaps that the new features make easier to meet, or that the fixes stopped short of.

## What I Checked

Chromium through Playwright, on a local copy of the site. `node test/browser.js`: 35 of 35 pass. The rest came from throwaway scripts, not saved here.

| Task | Result |
|---|---|
| 1. Export and import | 150 made-up banks of 30 awkward comments each (blank endings, tabs, emoji, quotes, `{{x}}`, repeated triggers, forms, images, Markdown, variables, invisible characters), plus the default bank. All came back the same in the app. Three other readers (PyYAML, and Rust's `serde_yaml` 0.8 and 0.9) read every file with identical matches, once control characters were kept out of tags: see finding 4. Regex comments were not in these banks; the existing test covers them. Findings 1, 2 and 4. |
| 2. Undo and the export reminder | 4,800 random steps of star, delete, Undo, Redo and export: it never said "All changes exported" when that was false. Save Over named the right file after Replace, Restore Previous Bank and Undo. Findings 1, 2 and 7 are about cases outside that run. |
| 3. Edit form | Esc, Cancel, Ctrl+Return (the same code as ⌘Return), Keep Editing twice in a row, Delete and Undo. The text always went to the right comment. Findings 3 and 6. |
| 4. Offline copy | Opens offline, also at the bare address with `?x=1`. Back online, a changed page showed at once. The offline copy held 8 app files and none held comment text; the code only fetches the app's own files and sends nothing else. Finding 8. |
| 5. Look | Cards, Compact, More menu, New Comment and More Options at 1280 × 800, 1470 × 956 and 390 px wide, light and dark. The two desktop sizes are clean. All 34 Tab stops I stepped through had a visible focus ring, and the More menu works from the keyboard. Finding 5. |
| 6. Code read | The whole `index.html` diff for the day, and `sw.js`. Led to findings 1, 3 and 4. |

## Could Not Check

- **Safari:** not available here, so the Esc fix, storage and the offline copy are still untested there.
- **A real Espanso install:** not available. `serde_yaml` is a stand-in, and I did not confirm which YAML reader or version Espanso uses.
- **The live site:** I tested a local copy of the same commit.
- **A real Save Over:** the file was imitated, not written to disk.

## Findings

### 1. Opening two Espanso Helper files at once loses the second file's programmes

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html:1573` (`results.find(r=>r.meta)?.meta`), used at 1651 and 1658. PR #77 lets Chrome's file picker choose several files (line 1556), so this is now easier to do.
- **Evidence:** I imported `a.yml` (programme Alpha) and `b.yml` (programme Beta) together.
  - **Replace:** the sidebar lists only Alpha. Beta's comment is still in All Comments, but its programme has no page.
  - **Add to My Bank:** the same; Alpha is added and Beta is not.
  - **After Replace,** the top right says "All changes exported", though no file holds this combined bank. That also happens with one Espanso Helper file and one plain file.
  - The Import box says programmes "come back exactly as you left them", which isn't true here. With a plain file in the mix, its comments skip the usual sorting by headings.
- **Suggested fix:** merge the programmes from every file, not only the first. Sort the comments of files without settings by their headings. After a Replace from more than one file, count one change to export.

### 2. Save Over can strip the MYP strand comments out of a full backup

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html:1674` (the tick box starts off each time) with the Save Over button at 1713 to 1717
- **Evidence:** I opened a full backup of 191 comments and clicked Export, then the main button, Save Over. The file then held 64 comments: the 127 strand comments were gone from it. The box does say so, but in small text at the bottom, and step 1 only says "update your file where it is". The status afterwards is honest ("Exported without 127 strand comments"), but by then the backup has been overwritten. The comments are still in the browser.
- **Suggested fix:** when the open file already holds strand comments, start with the box ticked for Save Over. Or ask first: "full.yml has 127 strand comments that this would remove."

### 3. Duplicate throws away unsaved typing without offering it back

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html:1389` (the `dup` answer is left out of Keep Editing) and 1418 to 1422 (the copy is made from the saved comment)
- **Evidence:** open a comment, change its text, click Duplicate. The new form shows the old text, no message appears, and the typing is in neither comment.
- **Suggested fix:** fill the copy from what is in the boxes, which is probably what someone who edits and then clicks Duplicate wants. Or offer Keep Editing for the first comment.

### 4. A control character in a tag makes strict readers refuse the whole file

- **Severity:** Should fix
- **Confidence:** Certain for PyYAML and `serde_yaml` 0.9; unknown for Espanso
- **Where:** `index.html:805` (tags line) and 795 (heading line). PR #77 cleans three invisible characters there; the settings line (`oneLine`) already cleans them all.
- **Evidence:** the tag box accepts a control character (tested with U+0007) and it is written raw into the `# tags:` line. PyYAML and `serde_yaml` 0.9 then refuse the whole file; `serde_yaml` 0.8 reads it. The Export box still says "checked and reads back correctly", because its check (line 1681) uses the app's own reader and compares only the number of comments. Such characters are rare, but can arrive in text pasted from a PDF. Line 795 has the same pattern; I tested only tags.
- **Suggested fix:** replace every character that `oneLine` covers with a space on both lines. Having the Export check also compare triggers and text would make its promise stronger.

### 5. The Use the Codes button runs off a phone screen

- **Severity:** Should fix (small)
- **Confidence:** Certain
- **Where:** the green box at the top of DP Internal Assessment, 390 px wide; `gridSetup`, `index.html:1220`. The button is older than these releases.
- **Evidence:** the button ends at 450 px on a 390 px screen, so its label is cut off. The "doesn't scroll sideways" test misses it because it only opens All Comments. Screenshot: `shots/14/phone-grid-button-cut-off.png`.
- **Suggested fix:** let button text wrap inside that box on a phone.

### 6. Keep Editing doesn't cover the drop-down boxes or the Programmes box

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `index.html:1389` and the Programmes box's close step
- **Evidence:** changing only the programme and pressing Esc gives no message. Retyping the whole Programmes list and pressing Esc also loses it silently, and that is more typing than most comments. By keyboard, Keep Editing took 345 presses of Tab to reach, and it goes away after about 6 seconds.
- **Suggested fix:** offer Keep Editing for the Programmes box too, and put keyboard focus on the button when it appears.

### 7. Saving without changing anything counts as a change

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `index.html:1402` and 1511
- **Evidence:** open a comment or the Programmes box and click Save: the top right says "1 change to export" and an Undo step that does nothing is added.
- **Suggested fix:** skip the step when nothing is different, as was done for dropping a comment where it was.

### 8. A stalled connection still leaves the app waiting

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `sw.js`, the `fetch` step, which has no time limit
- **Evidence:** with a server that accepts the connection but never answers, as on poor school wifi, the page was still blank after 8 seconds although the offline copy was ready. Separately, if one file fails while the rest load, a new page runs with an older saved helper file. I forced this with `feedback-core.js`. It did no harm with today's files, but could if a release changes both together.
- **Suggested fix:** use the saved copy if the page hasn't answered in about 4 seconds. For the mix, add a version to the helper files' addresses when they change.

## Questions for the Builder

- Which YAML reader does the current Espanso use? If it is `serde_yaml` 0.8, finding 4 drops to an Idea.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed | Every file's programmes come in, plain files are still sorted by their headings, and joining files counts as a change to export. |
| 2 | Confirmed | The box starts ticked only when the open file already holds strand comments, and says why. |
| 3 | Confirmed | The copy starts from what is in the boxes; the first comment stays as saved. |
| 4 | Confirmed | Both lines are cleaned, and the Export check now compares every trigger and text. |
| 5 | Confirmed | Built. |
| 6 | Partly built | the Programmes box and an existing comment's drop-downs are covered. Moving keyboard focus to the button is not, because it would take focus away from the list. |
| 7 | Confirmed | Built. |
| 8 | Partly built | the saved copy opens after 4 seconds, and its other files then come from the saved copy too. Versioned file addresses are not built. |

**YAML reader:** Espanso 2.3.0 uses `serde_yaml` 0.8.17 and its development version uses `serde_norway` 0.9 (from their `Cargo.toml` files), so finding 4 matters for the next Espanso. Both libraries read 40 of 40 stress-test exports with matching triggers and text.
