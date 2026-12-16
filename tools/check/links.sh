#!/usr/bin/env bash
#
# Check that internal links and images in the built site work.
# External links are checked monthly by .github/workflows/external-links.yml.
#
# Usage: bash tools/check/links.sh [site_dir]

set -euo pipefail

site="${1:-_site}"
status=0

# html-proofer skips localhost links as "external", so look for them separately.
if grep -rnoE --include='*.html' --exclude-dir=slides \
  '(href|src)="https?://(localhost|127\.0\.0\.1|0\.0\.0\.0)[^"]*"' "$site"; then
  echo "Found links to a local development server (listed above)."
  status=1
fi

# Links to our own domain are checked against the build, not the live site.
# Browsers read /../assets as /assets, so treat them the same here.
bundle exec htmlproofer "$site" \
  --checks Links,Images \
  --disable-external \
  --no-enforce-https \
  --no-check-external-hash \
  --ignore-missing-alt \
  --allow-missing-href \
  --ignore-files '/\/slides\//' \
  --swap-urls '^https?\://(www\.)?chrislovejoy\.me:,^/\.\./:/' || status=1

exit $status
