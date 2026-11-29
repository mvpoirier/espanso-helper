# Brief 01: Espanso Round-Trip Audit

## Goal

Find out whether importing a comment bank, editing it and exporting it ever changes something it shouldn't. A broken export means broken text expansions for the teacher.

## Context

- `AGENTS.md` (the project and rules), `README.md` (what the app promises).
- `index.html`: the import (`yaml.load`) and export (`yaml.dump`) code, and the `# comment-bank-meta:` line.
- `MVP Espanso Comment Bank 2026-11-05.yaml`: the owner's real bank (62 comments).
- Live page: https://mvpoirier.github.io/espanso-helper/ (or serve the repo folder with `python3 -m http.server`).
- Espanso match file format: https://espanso.org/docs/matches/basics/

## Tasks

1. Import the sample file and export it straight away with no edits. Compare the export with the original, entry by entry: every trigger, replacement and any other key. List every difference and say whether it changes what Espanso does.
2. Import that export again and export once more. Check the second export matches the first exactly.
3. Make one edit of each kind (add, edit text, change trigger, move to another criterion, add a tag, delete), export, and check only the intended entry changed.
4. Build a small test file with the tricky cases and round-trip it: multi-line replacements, leading and trailing spaces, blank lines inside a comment, quotes, colons, `#`, emoji and accented letters, backslash triggers (`\www`), repeated triggers (`\di` twice, used on purpose for pick lists), `triggers:` lists, `vars`, `form`, `word: true`, `propagate_case`, and a `global_vars` block. Add the file to your report folder.
5. Check the exported file is valid YAML that Espanso would load, and that the `comment-bank-meta` line is a comment Espanso ignores.

## Out of Scope

Look, layout and usability (other briefs cover these). Don't change any file outside `docs/review/`.

## Tools Needed

A browser, and a way to compare text files (a diff tool or careful reading). Espanso itself is optional; say whether you used it.

## Output

`docs/review/report-01-round-trip.md`, using `report-template.md`, plus your test file as `docs/review/report-01-test-bank.yml`.

## Done When

Every task has a result, each difference is listed with evidence and severity, and the queue row says **Done (PR #n)**.
