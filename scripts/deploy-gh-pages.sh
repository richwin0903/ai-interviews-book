#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_DIR"

REMOTE_URL="$(git remote get-url origin)"
DOCS_BASE_VALUE="${DOCS_BASE:-/ai-interviews-book/}"

echo "Building VitePress with DOCS_BASE=${DOCS_BASE_VALUE} ..."
DOCS_BASE="$DOCS_BASE_VALUE" npm run docs:build

DIST_DIR="$REPO_DIR/docs/.vitepress/dist"
touch "$DIST_DIR/.nojekyll"

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cp -R "$DIST_DIR"/. "$TMP_DIR"/

cd "$TMP_DIR"
git init -b gh-pages
git config user.name "richwin0903"
git config user.email "280580694+richwin0903@users.noreply.github.com"
git add -A
git commit -m "chore: deploy GitHub Pages ($(date '+%Y-%m-%d %H:%M:%S'))"
git push -f "$REMOTE_URL" gh-pages:gh-pages

echo "Deployed dist to gh-pages branch of $REMOTE_URL"
