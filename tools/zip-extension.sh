#!/bin/sh
# Rebuilds downloads/mvpraise.zip from the extension/ folder.
# Run from the repo root whenever extension/ changes (and bump the version in extension/manifest.json).
# The web app's Download MVPraise button adds the teacher's own bank (seed-bank.json) to this zip in the browser,
# so no one's comments are ever stored in the repo.
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
cp -R extension "$tmp/MVPraise"
rm -f "$tmp/MVPraise/seed-bank.json"
rm -f downloads/mvpraise.zip
(cd "$tmp" && zip -qrX - "MVPraise" -x '*.DS_Store') > downloads/mvpraise.zip
rm -rf "$tmp"
echo "Built downloads/mvpraise.zip (version $(grep '"version"' extension/manifest.json | sed 's/[^0-9.]//g'))"
