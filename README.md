# Espanso Helper

A lightweight helper for organizing, editing and creating [Espanso](https://espanso.org) comment bank files, without having to edit YAML by hand.

**Open it:** https://mvpoirier.github.io/espanso-helper/

Built for teacher feedback comment banks (IB MYP and DP Sciences, DP Internal Assessment, Extended Essay), but it works with any Espanso match file.

## What it does

- **Import** an existing Espanso `.yml` file (button, or drag the file onto the window).
- **Organize** comments by programme and criterion, and add tags. On first import it sorts comments using the headings already in your file.
- **Search** every comment, trigger and tag as you type (⌘K).
- **Add and edit** comments in a simple form. It warns about triggers that clash or overlap.
- **Copy** any comment to the clipboard with one click.
- **Delete** a comment with its trash button, and **undo or redo** any change (⌘Z / ⇧⌘Z, or the arrows at the top).
- **Start Over (Clear All)** at the bottom of the sidebar clears every comment (also undoable). If you tried the sample comments, **Clear Samples** removes them.
- **Restore Previous Bank** brings back the comments you had before your last Start Over or Replace My Bank, even after closing the page.
- **Export for Espanso** to get a clean `.yml` file to put in your Espanso match folder.
- **Save as PDF** to get a readable copy of your bank, grouped by programme and criterion, with each shortcut beside its comment. Choose a title, an optional footer, portrait or landscape, and which programmes to include, then pick **PDF → Save as PDF** in the print window.

## Privacy

Everything runs in your browser. Your comments are never uploaded anywhere. They are kept in the browser's local storage on your computer, and the exported `.yml` file is your backup. If the browser can't save (for example, its storage is full), a red banner asks you to export straight away.

## Installing the exported file

1. Click **Export for Espanso**, then **Download**.
2. In Finder press ⌘⇧G, paste `~/Library/Application Support/espanso/match/` and press Return.
3. Drag the downloaded file in, replacing the old one. Espanso reloads by itself.

In Chrome or Edge, if you opened the file with **Import .yml**, you can instead choose **Save Over** to write straight back to it.

The exported file keeps your programmes, criteria and tags on a single comment line (`# comment-bank-meta: ...`) that Espanso ignores, so importing it again restores everything. Advanced Espanso settings such as forms and variables are kept exactly as they are.

## Use it like a Mac app

In Safari, open the page and choose **File → Add to Dock**. It then opens in its own window with its own icon. Note that the Dock version keeps its own separate copy of your comments, so import your `.yml` there once.

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript in one file).
- `vendor/js-yaml.min.js`: [js-yaml](https://github.com/nodeca/js-yaml) 4.1.0 (MIT), used to read and write YAML.
- `MVP Espanso Comment Bank 2026-11-05.yaml`: Mike's comment bank, handy for testing.

It also works offline: download the repository and double-click `index.html`.

## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md). Current state and open work: [docs/handoff.md](docs/handoff.md).
