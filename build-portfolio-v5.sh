#!/usr/bin/env bash
set -euo pipefail
mkdir -p public-release/assets
cd public-release
origin=https://podacha-directions.credorus.chatgpt.site
curl -fsSL --retry 3 "$origin/release.sha256?v=6" -o checksums
echo 'fef0b544a46728353e885c8b61c0e2effb2279ce67b82c4fc96407c8b3085148  checksums' | sha256sum -c -
awk '{print $2}' checksums | xargs -P 5 -I FILE curl -fsSL --retry 3 "$origin/FILE?v=6" -o FILE
sha256sum -c checksums
mv page.txt index.html
if [[ -n "${RENDER_EXTERNAL_URL:-}" ]]; then
  sed -i "s|property=\"og:image\" content=\"assets/|property=\"og:image\" content=\"$RENDER_EXTERNAL_URL/assets/|" index.html
fi
rm checksums
