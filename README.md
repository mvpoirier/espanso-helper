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

## Chrome Side Panel (Beta)

A free Chrome add-on that shows your comment bank down the side of Chrome while you mark. Click a comment (or its **Insert** button) and it goes in at your cursor in the box you were typing in, such as a Google Docs comment, ManageBac or Toddle. **Copy** copies it instead. It isn't on the Chrome Web Store, so you install it from a folder.

- **Install (once):** in the web app, click **Get the Chrome Panel** (bottom of the sidebar) and **Download Chrome Panel (.zip)**. Unzip it and move the **Espanso Helper Chrome Panel** folder somewhere it can stay, such as Documents. In Chrome go to `chrome://extensions`, turn on **Developer mode** (top right), click **Load unpacked** and choose that folder. Pin the icon from the puzzle-piece menu.
- **Open it:** click the icon, or press ⌘⇧E.
- **Get your comments in:** click **Send to Chrome Panel** at the top of the web app (in Safari or Chrome), then **Paste Bank** in the panel. Do it again after you change your bank. If the web app is open in Chrome, the panel also updates by itself. You can still use **Settings → Import .yml…** with your exported file.
- **Where Insert works:** ManageBac, Toddle, and boxes in Google Docs such as comments. Add other sites under **Settings → Sites Allowed to Insert**. Anywhere else, or if a box refuses, the comment is copied and the panel tells you to press ⌘V. In the body of a Google Doc it copies for now.
- **Search and favourites:** type to search (⌘K), filter by programme, and star comments to keep them at the top.
- **Triggers** such as `\www` keep working through Espanso itself. The panel shows them as reminders but doesn't expand them, so nothing is typed twice.
- **Privacy:** the panel keeps its copy of your comments in Chrome on your Mac. Nothing is uploaded. Paste Bank reads the clipboard only when you click it.
- **Update it:** download the zip again, replace the files in your folder with the new ones, and click the reload arrow on Espanso Helper at `chrome://extensions`. Keep the same folder so Chrome keeps your favourites and settings. The panel's Settings shows its version.

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript in one file).
- `vendor/js-yaml.min.js`: [js-yaml](https://github.com/nodeca/js-yaml) 4.1.0 (MIT), used to read and write YAML.
- `extension/`: the Chrome side panel add-on (its own copy of js-yaml is in `extension/vendor/`).
- `downloads/espanso-helper-chrome-panel.zip`: the same add-on, zipped for the download button. Rebuild it with `sh tools/zip-extension.sh` whenever `extension/` changes.
- `MVP Espanso Comment Bank 2026-11-05.yaml`: Mike's comment bank, handy for testing.

It also works offline: download the repository and double-click `index.html`.

## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md). Current state and open work: [docs/handoff.md](docs/handoff.md).
