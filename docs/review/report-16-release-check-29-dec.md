# Report 16: Release Check of the 29 December Fixes

- **Brief:** none. A check of today's releases, asked for in Mike's Workflow HQ project (29 Dec 2026).
- **Model:** Claude Opus 5.6 · **Effort:** not shown in the session · **Date:** 2026-12-29
- **Version reviewed:** `main` at `c22d4ba` (PRs #82, #85, #86 and #88)
- **Not independent:** Claude wrote this code.

**In short:** No findings. Backups, Undo and Add to My Bank all kept every comment.

## What I Checked

- The changes to `index.html` in #85, #86 and #88.
- `node test/browser.js`: 66 of 66 pass.
- 400 random banks of 8 comments (repeated shortcuts, `yes`, `null`, `1.50`, `007`, line breaks, invisible separators, stars, tags): exporting a bank and adding the file to the same bank added nothing, and replacing the bank with it gave the same comments back.
- The backup copy through Replace, Add to My Bank, Start Over, Restore Previous Bank, three Undos and three Redos: the bank and its backup were right after every step.
- The built-in bank added to itself: 0 new, 64 already there.

## Could Not Check

- Espanso itself, Safari, and Save Over with a real file (the tests use a stand-in).
- PR #89 (Backup History) is still open, so it is not part of this report.

## Findings

No findings.


## Questions for the Builder

None.

## Builder's Check (Filled In by the Builder)

Checked by Claude on 29 Dec 2026, at `c22d4ba`. Not independent either: Claude wrote this code.

| # | Verdict | Reason |
|---|---|---|
| Report | Confirmed: the checks repeat | `node test/browser.js` passes 66 of 66. 200 random banks came back the same after adding and replacing with their own export. The built-in bank added to itself stays at 64. The bank and its backup were right through Replace, Add, Start Over, Restore, three Undos and three Redos. |
| Missed 1 | Confirmed, Should fix (fixed in PR #89) | Restore Previous Bank doesn't say when the bank you had couldn't be kept as a backup. Replace with 10 short comments, then with 1,000 comments of 2,800 letters, then restore: the message says only "Restored 10 comments". Undo still brings the big bank back until the page closes. It needs a bank of over two million letters. Found by the builder's own check, not by this report. |

No new fix group: Missed 1 goes live when Mike merges PR #89.
