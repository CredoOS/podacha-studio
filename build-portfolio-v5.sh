#!/usr/bin/env bash
set -euo pipefail

# Keep the existing, integrity-checked v8 public asset source. Code is now versioned here.
mkdir -p public-release/assets
(
 cd public-release
 origin=https://podacha-directions.credorus.chatgpt.site
 export origin
 awk '{print $2}' ../portfolio/media.sha256 | xargs -P 5 -I FILE curl -fsSL --connect-timeout 12 --max-time 70 --retry 3 "$origin/FILE?v=8" -o FILE
 sha256sum --quiet -c ../portfolio/media.sha256
)
node portfolio/build.cjs
