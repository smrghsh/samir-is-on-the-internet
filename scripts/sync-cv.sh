#!/bin/bash
# Copy the CV content from the cv repo (the source of truth for the CV page and
# its PDF) into this site. Run after editing ../cv/cv-data.js.
# Usage: scripts/sync-cv.sh [path-to-cv-repo]
set -e
SITE="$(cd "$(dirname "$0")/.." && pwd)"
CV="${1:-$SITE/../cv}"
cp "$CV/cv-data.js" "$SITE/data/cv-data.js"
echo "✓ data/cv-data.js synced from $CV"
