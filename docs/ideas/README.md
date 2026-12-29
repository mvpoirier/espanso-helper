# Ideas Inbox

A shared inbox for ideas and mock-ups for Espanso Helper, from Mike, reviewers and the builder. **One file per idea**: `docs/ideas/YYYY-MM-DD-short-name.md`. Mock-up images or HTML go next to it with the same name (`…-short-name.png` / `.html`).

## Flow

1. **Proposed:** anyone adds an idea file and a row in the index below. Reviewers may add ideas on any brief (see `REVIEWER.md`), on their review branch, in a pull request.
2. **Checked:** the builder adds a "Claude's check" section: fit with the rules, how hard it is, what it touches, risks, and a suggestion.
3. **Decided:** the builder asks Mike about checked ideas with a multiple-choice pop-up (he can pick several), then sets the status Mike chose. Accepted ideas get a target version, and Mike's decision is also logged in `docs/plan.md`.
4. **Built:** once released, the status becomes **Built (version)**.

The builder keeps the index current whenever an idea's status changes.

## Template

```
# Idea: <Title Case Name>
Status: Proposed | Checked | Accepted (target version) | Built (version) | Later | Not doing
From: Mike | <reviewer model> | Claude · Date: YYYY-MM-DD
Area: Import and export | Editing | Organising | Creating comments | Help | Data safety

## The problem or chance
Who it helps (teacher) and why.

## The idea
What they would see and do. Link any mock-up.

## Why it should help
Evidence or reasoning.

## Claude's check
(added by the builder)

## Decision
(added by Mike, via the builder)
```

## Rules for ideas

- Check the index first: it may already be there, planned, built or turned down.
- Everything in `AGENTS.md` applies. Never put passwords, tokens, keys or access codes in an idea or mock-up.
- Mock-ups show the look and flow only; the real thing is built in code to match the site.
- Small polish points found during a review go in the report as severity **Idea**; an idea file is for something worth deciding on its own.

## Index

| Idea | Area | From · Date | Status |
|---|---|---|---|
| [Row-Based Programmes and Criteria Editor](2026-12-05-programmes-row-editor.md) | Organising | Gemini (Antigravity) · 2026-12-05 | Later |
| [Live Preview Beside Programmes Text Editor](2026-12-05-programmes-live-preview.md) | Organising | Gemini (Antigravity) · 2026-12-05 | Later |
| [Collapsible Sidebar Drawer on Narrow Screens](2026-12-05-phone-sidebar-drawer.md) | Organising | Gemini (Antigravity) · 2026-12-05 | Later |
| [Compact Phone Header and Sticky Copy Bar](2026-12-05-phone-compact-toolbar.md) | Editing | Gemini (Antigravity) · 2026-12-05 | Later |
| [Fill-In Blanks](2026-12-28-fill-in-blanks.md) | Creating comments | Claude · 2026-12-28 | Checked, waiting for Mike |
| [Find and Replace](2026-12-28-find-and-replace.md) | Editing | Claude · 2026-12-28 | Checked, waiting for Mike |
| [Backup History](2026-12-29-backup-history.md) | Data safety | Claude · 2026-12-29 | Checked, waiting for Mike |
| [Changes Since Last Export](2026-12-29-changes-since-last-export.md) | Data safety | Claude · 2026-12-29 | Checked, waiting for Mike |
