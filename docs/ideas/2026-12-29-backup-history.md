# Idea: Backup History
Status: Built (29 Dec 2026)
From: Claude · Date: 2026-12-29
Area: Data safety

## The problem or chance
The app keeps one backup copy. Each Start Over, Replace My Bank and Add to My Bank writes over it. So after a Start Over, trying one comment and starting over again leaves a backup of that one comment, and the real bank is only in the last exported file. Add to My Bank after a mistaken Replace does the same. Undo covers this only until the page is closed.

## The idea
Keep the last three backups instead of one. **Restore Previous Bank** opens a short list (date, number of comments, what happened, such as “Before Start Over”) with a Restore button on each. The oldest drops off when a fourth is made. Mock-up: project files, `espanso-ideas/Backup History (29 Dec).png`.

## Why it should help
The two ways found on 29 Dec 2026 to lose a bank without a warning both come from the single copy. Three copies of a 64-comment bank are about 100 KB, well inside the browser's 5 MB.

## Claude's check
Fits the rules: nothing leaves the browser. Effort: small to medium. It touches `writeBackup`, `getBackup`, the Restore button and Undo's `backupBefore`. Risk: a very large bank could fill the storage sooner, so drop older copies first when space runs out.

## Decision
Go (Mike, 29 Dec 2026): build all four ideas in order, one release each. Built with three backups.
