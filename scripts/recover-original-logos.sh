#!/usr/bin/env bash
set -euo pipefail
root=src/LceWeb.Api/wwwroot/img
mkdir -p "$root"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
while read -r digest name; do
  if [[ -f "$root/$name" ]]; then
    printf '%s  %s\n' "$digest" "$root/$name" | sha256sum --check
    continue
  fi
  curl --fail --silent --show-error --location --proto '=https' --proto-redir '=https' --connect-timeout 20 --max-time 120 --retry 2 \
    --resolve lce.com.mx:443:217.196.54.191 --resolve www.lce.com.mx:443:217.196.54.191 \
    --output "$tmp/$name" "https://lce.com.mx/wp-content/uploads/2022/06/$name"
  printf '%s  %s\n' "$digest" "$tmp/$name" | sha256sum --check
  mv "$tmp/$name" "$root/$name"
done <<'HASHES'
2be67c48fa871249cf7466ca28b076fe74cef6173ec0c579293815d1c541f48a AM_denmark-logo.png
59302973d712818caa03f1b3db761547ee4ac2b07d9781d8287b545f0369f897 Dometic-logo.png
ecf69b351f87703901fd98977a88f37557996f39d8f8c7f2fe3a94f50bbd12a1 LCE-logo.png
9e2c66056bf19815f6cb397bbf3ad1a231a313ea41b0b5a7ad7784e686ee19c8 RICOM-logo.png
HASHES
