#!/bin/sh
# Rebuilds downloads/espanso-helper-chrome-panel.zip from the extension/ folder.
# Run from the repo root whenever extension/ changes (and bump the version in extension/manifest.json).
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
cp -R extension "$tmp/Espanso Helper Chrome Panel"
rm -f downloads/espanso-helper-chrome-panel.zip
(cd "$tmp" && zip -qrX - "Espanso Helper Chrome Panel" -x '*.DS_Store') > downloads/espanso-helper-chrome-panel.zip
rm -rf "$tmp"
echo "Built downloads/espanso-helper-chrome-panel.zip (version $(grep '"version"' extension/manifest.json | sed 's/[^0-9.]//g'))"
