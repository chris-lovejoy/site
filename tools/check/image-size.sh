#!/usr/bin/env bash
#
# Fail if an image added or changed since <base> is too big.
# Images that were only moved or renamed (identical contents) are skipped.
#
# Usage: bash tools/check/image-size.sh <base_commit>

set -euo pipefail

limit_kb=500
base="$1"
status=0

while IFS= read -r -d '' file; do
  kb=$(($(wc -c <"$file") / 1024))
  if ((kb > limit_kb)); then
    echo "$file is ${kb}KB (limit ${limit_kb}KB). Resize or compress it."
    status=1
  fi
done < <(git diff -z --name-only -M100% --diff-filter=AM "$base" HEAD -- \
  ':(icase)*.png' ':(icase)*.jpg' ':(icase)*.jpeg' ':(icase)*.gif' ':(icase)*.webp' ':(exclude)slides')

((status)) || echo "No oversized images."
exit $status
