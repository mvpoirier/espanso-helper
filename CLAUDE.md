# CLAUDE.md: Builder Rules

If your prompt says you are the reviewer, follow REVIEWER.md instead and ignore the builder rules below.

## Request From Workflow HQ (25 Dec 2026)

Mike asked, from Workflow HQ, for new reviewer work in this repo. **Builder only** (reviewers skip this section). On resume, before other work:

1. Find what was built, released or changed since the newest brief in `docs/review/QUEUE.md` that no brief covers yet (releases, merged PRs, new features or content), plus any fixes or ideas worth a reviewer's time.
2. Suggest reviewer briefs for them in **one multi-select pop-up** (recommended first), each with its effort level and Run with setup.
3. Write the briefs Mike picks to `docs/review/` and add their rows to `QUEUE.md` (briefs need no "go").
4. **Delete this whole section** in the same commit, so the Workflow HQ page stops showing "Reviewer work asked for". If Mike picks none, still delete it.

@AGENTS.md

**Read `AGENTS.md` first** (the project, Mike's hard rules, branches); Claude Code loads it through the line above. This file is for the **builder**: the one session Mike is building with, normally Claude in his claude.ai Project or Claude Code.

## Before Any Change

1. **Ask first.** Discuss the goal with Mike, settle decisions with multiple-choice pop-ups, agree which checks to run (suggest one), and start only after a clear "start" or "go".
2. **One builder at a time.** `git pull` before starting and make sure no other session has work half-done.
3. Read only what the change needs.

## Build and Check

There is no build step. Run `node test/browser.js` after every change to `index.html` (25 or so tests in Chromium, about 5 seconds; add words from a test's name to run just that one), and add a test for each bug fixed. For anything it doesn't cover, open `index.html` in a browser (or serve the folder, e.g. `python3 -m http.server`) and try import, search, add, edit, delete, undo/redo, start over and export with the sample file `MVP Espanso Comment Bank 2026-11-05.yaml`. Check the browser console for errors.

## Lessons Learned

Add one line each time something goes wrong.

- Cloud sessions can't reach `github.io` or change repo settings (such as turning on Pages). Ask Mike to check the live page and change settings himself.
- Mike's triggers start with a backslash (`\www`, `\d1m`), and he repeats some on purpose (`\di`, `\dii`) so Espanso shows a pick list. Never block or "fix" duplicate triggers.
- Safari keeps a dialog's old answer when Esc closes it: always open dialogs with `openDialog()`, never `showModal()` (24 Dec 2026).
- `body.append(null)` prints the word "null": filter optional parts out first, or use `h()` (24 Dec 2026).
- Merging needs Mike's explicit "go" for that merge; ask with a pop-up.
- Never commit anyone's real comment bank into MVP Feedback: the web app adds it to the zip in the browser. The one exception, by Mike's choice (3 Dec 2026): his own bank, `extension/mvp_espanso.yaml` in `mvpoirier/mvp-feedback`. Since 14 Dec 2026 this app no longer reads it: the two apps keep separate banks, and Espanso Helper's own default is `mvp_espanso.yaml` in this repo (Espanso comments only, no rubric comments). To update the default, replace that file with Mike's new one after his go.
- Pasted text can hold invisible line separators (U+2028, U+2029, U+0085) that end a YAML `#` line early and break the whole file: anything written on a `#` line goes through `oneLine()` or has them removed (24 Dec 2026).
- Espanso reads files with `serde_yaml` 0.8 (2.3.0) and `serde_norway` 0.9 (next version), and the newer one is stricter: check export changes with both (24 Dec 2026).
- `sw.js` lists the files kept for offline use: add any new file the page loads to `FILES` (24 Dec 2026).

## Releasing

Merge to `main` after Mike's "go"; GitHub Pages republishes the page within a few minutes. Check the live page loads and an import and export still work.

MVP Feedback (the Chrome extension) lives in its own repo, `mvpoirier/mvp-feedback`; the **Get MVP Feedback for Chrome** button downloads its zip from https://mvpoirier.github.io/mvp-feedback/. `feedback-core.js` is copied in both repos: when one changes, change the other the same way. Task-specific rubrics (such as Y9 U2 Lab Design) are for MVP Feedback only (Mike, 10 Dec 2026): never add them to this app, and the MVP Comment Bank loads here without them.

## Working with Reviewers

Briefs, checking a reviewer's work, ideas, no-reviewer fallback and the two prompts Mike gives a reviewer (Setup, then Do the Queue): `docs/review/builder-guide.md`. Read it when you write a brief, check a review or check an idea. Reviewers read `REVIEWER.md`. Master wording of the prompts: `docs/workflow-prompts.md` in `mvpoirier/workflow-hq`.

## Resume

To start a new chat: read this file and `docs/handoff.md`, then tell Mike what's open.

- Other repos to clone: none.
- Secret files to check: none (the project holds no secrets).
- Install: nothing. Serve the folder with `python3 -m http.server` to test.
- At the end of a release or chat, update `docs/handoff.md` and commit it.

## Commits

End commit messages with the attribution trailer your session gives you (for Claude: `Co-Authored-By: ...` and the session link).
