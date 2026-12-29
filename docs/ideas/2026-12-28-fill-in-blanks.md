# Idea: Fill-In Blanks
Status: Built (29 Dec 2026), Espanso try waiting
From: Claude · Date: 2026-12-28
Area: Creating comments

## The problem or chance
Several comments in the bank stop where the real feedback starts, such as “✓ what went well (www): ” and “⚠️ even better if (ebi): ”. Espanso can ask for the missing part in a small window (its [forms](https://espanso.org/docs/matches/forms/)), but today that means writing YAML by hand. Espanso Helper keeps such comments but can't make them.

## The idea
Two buttons under the comment text: **Add Blank** and **Today's Date**. A blank gets a name and is either **Type Anything** or **Pick from a List**. Typing the trigger then opens Espanso's window with those blanks. The export writes Espanso's own form settings, so nothing extra is installed.

Mock-up: [2026-12-28-fill-in-blanks.html](2026-12-28-fill-in-blanks.html)

## Why it should help
One comment can stand in for many near-copies, and feedback gets more specific without more typing.

## Claude's check
Fits the rules, and the file stays plain Espanso. Effort: medium. It touches the edit box, search, the PDF and the export check. Risks: MVP Feedback can't fill in Espanso forms, so these comments are left out of its download; the export must be tried in a real Espanso install on Mike's Mac, which can't be done from here. Suggestion: the more useful of the two new ideas.

## Decision
Go (Mike, 29 Dec 2026): build all four ideas in order, one release each.
