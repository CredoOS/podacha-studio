#!/usr/bin/env bash
set -euo pipefail
mkdir -p public-release/assets
cd public-release
origin=https://podacha-directions.credorus.chatgpt.site
curl -fsSL --retry 3 "$origin/release.sha256?v=7" -o checksums
echo '3b4a40c03ac2cbc3f8d060dbdd9a48c1028e4b800dd0d3376b96ed6060ae1cb0  checksums' | sha256sum -c -
awk '{print $2}' checksums | xargs -P 5 -I FILE curl -fsSL --retry 3 "$origin/FILE?v=7" -o FILE
sha256sum -c checksums
mv page.txt index.html
if [[ -n "${RENDER_EXTERNAL_URL:-}" ]]; then
  sed -i "s|property=\"og:image\" content=\"assets/|property=\"og:image\" content=\"$RENDER_EXTERNAL_URL/assets/|" index.html
fi
rm checksums
