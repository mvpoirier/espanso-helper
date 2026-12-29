# Idea: Changes Since Last Export
Status: Accepted (second of four)
From: Claude · Date: 2026-12-29
Area: Data safety

## The problem or chance
The top right counts the changes waiting to be exported but not which ones. A slip, such as a deleted comment or a reworded trigger, goes into the Espanso file unseen.

## The idea
Clicking the count opens a list of what changed since the last export, grouped as Added, Reworded, Moved or Retagged and Deleted. Reworded comments show the old and new words, each line has Show, and a deleted comment has Put Back. Export for Espanso is at the bottom. Mock-up: project files, `espanso-ideas/Changes Since Last Export (29 Dec).png`.

## Why it should help
The exported file replaces the one Espanso uses, so this is the last chance to catch a mistake. The copy kept for comparing is also one more backup: the bank exactly as Espanso last had it.

## Claude's check
Fits the rules: the copy stays in this browser. Effort: medium. It touches `markExported`, the status at the top right and a new box. Risks: the copy doubles the storage a bank uses; a bank first exported before this was built has nothing to compare with until its next export. Goes well with Backup History.

## Decision
Go (Mike, 29 Dec 2026): build all four ideas in order, one release each.
