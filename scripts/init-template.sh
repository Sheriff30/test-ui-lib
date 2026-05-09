#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "Initializing project from template…"
echo

read -r -p "Project name (kebab-case, e.g. my-new-app): " PROJECT_NAME
if [ -z "$PROJECT_NAME" ]; then
  echo "Error: project name is required."
  exit 1
fi

read -r -p "Display name shown in UI [${PROJECT_NAME}]: " DISPLAY_NAME
DISPLAY_NAME="${DISPLAY_NAME:-$PROJECT_NAME}"

read -r -p "Reset git history and start fresh? [Y/n] " RESET_GIT
RESET_GIT="${RESET_GIT:-Y}"

echo
echo "→ Updating package.json (name: $PROJECT_NAME, version: 0.1.0)"
node -e "
const fs = require('fs');
const path = './package.json';
const pkg = JSON.parse(fs.readFileSync(path, 'utf8'));
pkg.name = '$PROJECT_NAME';
pkg.version = '0.1.0';
fs.writeFileSync(path, JSON.stringify(pkg, null, 2) + '\n');
"

echo "→ Updating index.html <title>"
sed -i '' "s|<title>.*</title>|<title>$DISPLAY_NAME</title>|" index.html

echo "→ Updating .env defaults (VITE_APP_NAME=$DISPLAY_NAME)"
if [ ! -f .env.local ]; then
  cp .env.example .env.local
fi
sed -i '' "s|^VITE_APP_NAME=.*|VITE_APP_NAME=$DISPLAY_NAME|" .env.local

if [[ "$RESET_GIT" =~ ^[Yy]$ ]]; then
  echo "→ Resetting git history"
  rm -rf .git
  git init -q
  git add -A
  git commit -qm "chore: init from react-starter-app template"
  echo "   • new commit on branch $(git branch --show-current)"
fi

echo
echo "Done. Next steps:"
echo "  1. npm install"
echo "  2. edit .env.local with your API URL"
echo "  3. npm run start"
