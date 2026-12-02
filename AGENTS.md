# AGENTS.md: Shared Rules for Every AI Agent

Every AI agent working in this repo reads this file first, whatever model or tool it is.

## The Project

**Espanso Helper**: a lightweight browser app for organizing, editing and creating Espanso comment bank files (teacher feedback comments) without editing YAML by hand. Live: https://mvpoirier.github.io/espanso-helper/. One self-contained page, `index.html`, with `vendor/js-yaml.min.js`; no build step. Everything runs in the browser and is kept in local storage.

**Owner:** Mike Poirier (teacher). He decides what goes in. Keep replies short and in plain language: Mike is a teacher, not a programmer. Where things stand now: `docs/handoff.md`.

## Roles

The **prompt decides the role, not the model**.

| Role | Does | Read next |
|---|---|---|
| **Builder** | Plans with Mike, changes the code, runs the checks, merges and releases. Writes reviewer briefs, keeps the queue and checks every reviewer finding. Only one builder at a time. | `CLAUDE.md` |
| **Branch builder** | Makes one small, self-contained fix on a `build/<topic>` branch and opens a pull request. Doesn't merge or release. | `CLAUDE.md`, section "Branch Builder" |
| **Reviewer** | Audits, playtests, reviews layouts and code, drafts ideas and content. Never changes the product. | `REVIEWER.md`, then `docs/review/QUEUE.md` |

## Checks

There is no build step and no test suite yet. To check a change, open `index.html` in a browser (or serve the folder, e.g. `python3 -m http.server`) and try import, search, add, edit, delete, undo/redo, start over and export with the sample file `MVP Espanso Comment Bank 2026-11-05.yaml`. Check the browser console for errors.

## Mike's Hard Rules

- **Ask first, then wait for "go".** Before changing code, content, config, the repo or anything published: summarise the plan, ask for any last feedback, and start only after Mike says "start" or "go". Reading, research and review notes need no "go".
- **Ask questions as multiple-choice pop-ups** where your tool has them (recommended option first), not buried in a message.
- **Agree the checks** before building (none, quick or full), suggesting one.
- **Mike's feedback comes first.** Feedback from anyone else (reviewers, other agents, outside sources) is checked and proposed to Mike, never built unasked.
- **Title Case** for headings and buttons.
- **Desktop first;** the page must not break on a phone.
- **Original content only.**
- **Never paste, print, commit or ask for passwords, tokens, keys or access codes.**
- **Privacy:** comments never leave the browser. Don't add tracking, analytics or uploads.
- The exported `.yml` must stay valid Espanso match syntax that Espanso loads unchanged.
- Keep `README.md` up to date with user-visible changes.

## Branches and Files

- Reviewers: `review/NN-<topic>`, and write only in `docs/review/` and `docs/ideas/`.
- Branch builders: `build/<topic>`, finishing with a pull request.
- **Pushing to `main` updates the live site** (GitHub Pages), so only the builder merges to `main`, after Mike's "go".
- Review work lives in `docs/review/`: `QUEUE.md`, the builder's `brief-NN-<name>.md`, and reviewers' `report-NN-<name>.md` or `draft-NN-<name>.md`.
- Ideas live in `docs/ideas/`: one file per idea, with the template and an index of every idea and its status in `docs/ideas/README.md`. Anyone may add one; the builder checks it and Mike decides.

## Your Role

Your prompt tells you your role. A reviewer follows REVIEWER.md. A builder follows CLAUDE.md (the Branch Builder section if you don't hold release secrets). With no role given, act as a reviewer.
