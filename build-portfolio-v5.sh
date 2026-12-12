#!/usr/bin/env bash
set -euo pipefail
mkdir -p public-release/assets
cd public-release
origin=https://podacha-directions.credorus.chatgpt.site
curl -fsSL --retry 3 "$origin/release.sha256" -o checksums
echo 'ea361be0972593ede8cfef96125a5808c4afb4395048e0e806940d9e3fb9e702  checksums' | sha256sum -c -
awk '{print $2}' checksums | xargs -P 5 -I FILE curl -fsSL --retry 3 "$origin/FILE?v=5" -o FILE
sha256sum -c checksums
mv page.txt index.html
if [[ -n "${RENDER_EXTERNAL_URL:-}" ]]; then
  sed -i "s|property=\"og:image\" content=\"assets/|property=\"og:image\" content=\"$RENDER_EXTERNAL_URL/assets/|" index.html
fi
rm checksums
