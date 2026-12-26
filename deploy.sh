#!/usr/bin/env bash
# Rebuilds the public Amjad walkthrough from the glenwood project and publishes it to GitHub Pages.
#   ./deploy.sh ["commit message"]     build, commit and push
#   DRY_RUN=1 ./deploy.sh              build and check only; changes nothing here

set -euo pipefail

REPO_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="${APP_DIR:-$REPO_DIR/../glenwood/app}"
COMMIT_MESSAGE="${1:-Update Amjad walkthrough}"

if [[ ! -f "$APP_DIR/scripts/build-public.mjs" ]]; then
  printf 'App not found at %s (set APP_DIR to the glenwood app folder)\n' "$APP_DIR" >&2
  exit 1
fi

BUILD_DIR="$(mktemp -d)"
trap 'rm -rf "$BUILD_DIR"' EXIT

node "$APP_DIR/scripts/build-public.mjs" "$BUILD_DIR"

if [[ -n "${DRY_RUN:-}" ]]; then
  rsync -ani --checksum --exclude='.DS_Store' "$BUILD_DIR/" "$REPO_DIR/" | grep '^[<>]f' || printf 'No changes.\n'
  exit 0
fi

rsync -a --checksum --exclude='.DS_Store' "$BUILD_DIR/" "$REPO_DIR/"
git -C "$REPO_DIR" add -A -- . ':!*.DS_Store'

if git -C "$REPO_DIR" diff --cached --quiet; then
  printf 'No changes to commit.\n'
  exit 0
fi

git -C "$REPO_DIR" commit -q -m "$COMMIT_MESSAGE"
git -C "$REPO_DIR" push
printf 'Published. Live in a minute or two at https://jojyalex.github.io/house3d/\n'
