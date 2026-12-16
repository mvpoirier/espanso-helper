# CLAUDE.md: Builder Rules

If your prompt says you are the reviewer, follow REVIEWER.md instead and ignore the builder rules below.

## Request From Workflow HQ (15 Dec 2026)

Mike asked, from Workflow HQ, for new reviewer work in this repo. **Builder only** (reviewers skip this section). On resume, before other work:

1. Find what was built, released or changed since the newest brief in `docs/review/QUEUE.md` that no brief covers yet (releases, merged PRs, new features or content), plus any fixes or ideas worth a reviewer's time.
2. Suggest reviewer briefs for them in **one multi-select pop-up** (recommended first), each with its effort level and Run with setup.
3. Write the briefs Mike picks to `docs/review/` and add their rows to `QUEUE.md` (briefs need no "go").
4. **Delete this whole section** in the same commit, so the Workflow HQ page stops showing "Reviewer work asked for". If Mike picks none, still delete it.

## Check Reviews From Workflow HQ (16 Dec 2026)

Mike asked, from Workflow HQ, for the finished reviewer work in this repo to be checked. **Builder only** (reviewers skip this section). On resume, before other work:

1. Check each finished review waiting in `docs/review/QUEUE.md` and any open reviewer PRs (when asked: brief 12 (PR #68), brief 13 (PR #69)): check each finding, merge what's good and plan fixes for what it found. Build after Mike's "go".
2. **Delete this whole section** in the same commit as the queue update, so the Workflow HQ page stops showing "Review check asked for". If nothing is waiting any more, still delete it.

@AGENTS.md

**Read `AGENTS.md` first** (the project, Mike's hard rules, branches); Claude Code loads it through the line above. This file is for the **builder**: the one session Mike is building with, normally Claude in his claude.ai Project or Claude Code.

## Before Any Change

1. **Ask first.** Discuss the goal with Mike, settle decisions with multiple-choice pop-ups, agree which checks to run (suggest one), and start only after a clear "start" or "go".
2. **One builder at a time.** `git pull` before starting and make sure no other session has work half-done.
3. Read only what the change needs.

## Build and Check

There is no build step and no test suite yet. To check a change, open `index.html` in a browser (or serve the folder, e.g. `python3 -m http.server`) and try import, search, add, edit, delete, undo/redo, start over and export with the sample file `MVP Espanso Comment Bank 2026-11-05.yaml`. Check the browser console for errors.

## Lessons Learned

Add one line each time something goes wrong.

- Cloud sessions can't reach `github.io` or change repo settings (such as turning on Pages). Ask Mike to check the live page and change settings himself.
- Mike's triggers start with a backslash (`\www`, `\d1m`), and he repeats some on purpose (`\di`, `\dii`) so Espanso shows a pick list. Never block or "fix" duplicate triggers.
- Merging needs Mike's explicit "go" for that merge; ask with a pop-up.
- Never commit anyone's real comment bank into MVP Feedback: the web app adds it to the zip in the browser. The one exception, by Mike's choice (3 Dec 2026): his own bank, `extension/mvp_espanso.yaml` in `mvpoirier/mvp-feedback`. Since 14 Dec 2026 this app no longer reads it: the two apps keep separate banks, and Espanso Helper's own default is `mvp_espanso.yaml` in this repo (Espanso comments only, no rubric comments). To update the default, replace that file with Mike's new one after his go.

## Releasing

Merge to `main` after Mike's "go"; GitHub Pages republishes the page within a few minutes. Check the live page loads and an import and export still work.

MVP Feedback (the Chrome extension) lives in its own repo, `mvpoirier/mvp-feedback`; the **Get MVP Feedback for Chrome** button downloads its zip from https://mvpoirier.github.io/mvp-feedback/. `feedback-core.js` is copied in both repos: when one changes, change the other the same way. Task-specific rubrics (such as Y9 U2 Lab Design) are for MVP Feedback only (Mike, 10 Dec 2026): never add them to this app, and the MVP Comment Bank loads here without them.

## Working with Reviewers

- **Write a brief** when Mike hands work to a reviewer: copy `docs/review/TEMPLATE-brief.md` to `docs/review/brief-NN-<short-name>.md`, with **Goal**, **Context** (files and pages to read), **Tasks** (numbered), **Out of scope**, **Tools needed**, **Output** (exact file name and structure) and **Done when**. Keep it self-contained and model-neutral, with no secrets. Add a row to `docs/review/QUEUE.md` with an effort level (High for audits and design, Medium for proofreading and brainstorming, Highest only to re-check one disputed finding) and commit it. Briefs and the queue are working docs and need no "go".
- **Check the reviewer's work:** verify every finding against the actual code, content or sources, whatever model wrote it. Sort them into Confirmed, Rejected (with the reason) and Needs Mike. Don't merge any part of a reviewer PR outside `docs/review/` and `docs/ideas/`. Merge the report so the record is kept, mark the row **Checked** with a one-line outcome, and make the approved fixes in a normal build after Mike's "go".
- **Ideas** (`docs/ideas/`): check any new idea file the same way: add a **Claude's check** section (fit with the rules, effort, what it touches, risks, a suggestion), set its Status to **Checked** and update the index in `docs/ideas/README.md`. Then ask Mike about the checked ideas with one multiple-choice pop-up where he can pick several (Accept, Later or Not doing for each), and record his answer in each file's **Decision** and Status and in the index. Also log the decision in `docs/plan.md`. Accepted ideas are built only after his "go". For fresh ideas, write an ideation brief (Medium effort) whose output is idea files in `docs/ideas/`.
- **No reviewer available:** do the brief yourself as a doc, marked "done by Claude" (and "not independent" where independence mattered).

Prompts for Mike to give a reviewer (the master wording is in `docs/workflow-prompts.md` in `mvpoirier/workflow-hq`, and the Workflow HQ page shows them filled in for this repo). Send Setup, then the second:

```
You are the reviewer for all github repos shared from mvpoirier. In the repo you are working in, read AGENTS.md and REVIEWER.md and follow them. Never change code.
```
```
Do the Open briefs in docs/review/QUEUE.md, one pull request each, skipping any whose branch already exists. If you are a Claude model, skip Non-Claude preferred briefs. If none are open, suggest fixes or ideas in a report.
```

## Resume

To start a new chat: read this file and `docs/handoff.md`, then tell Mike what's open.

- Other repos to clone: none.
- Secret files to check: none (the project holds no secrets).
- Install: nothing. Serve the folder with `python3 -m http.server` to test.
- At the end of a release or chat, update `docs/handoff.md` and commit it.

## Commits

End commit messages with the attribution trailer your session gives you (for Claude: `Co-Authored-By: ...` and the session link).
