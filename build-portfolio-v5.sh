#!/usr/bin/env bash
set -euo pipefail
mkdir -p public-release/assets
cd public-release
origin=https://podacha-directions.credorus.chatgpt.site
curl -fsSL --retry 3 "$origin/release.sha256?v=8" -o checksums
echo 'b27afd22ad626b79174fe7a6b29dfced54354bc0361a1a76c8d467bd156c29ee  checksums' | sha256sum -c -
awk '{print $2}' checksums | xargs -P 5 -I FILE curl -fsSL --retry 3 "$origin/FILE?v=8" -o FILE
sha256sum -c checksums
mv page.txt index.html
if [[ -n "${RENDER_EXTERNAL_URL:-}" ]]; then
  sed -i "s|property=\"og:image\" content=\"assets/|property=\"og:image\" content=\"$RENDER_EXTERNAL_URL/assets/|" index.html
fi
rm checksums
