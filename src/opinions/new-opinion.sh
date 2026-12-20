#!/usr/bin/env bash
set -euo pipefail

today=$(date +%F)
id=1

while [[ -e "${today}-$(printf '%02d' "$id").md" ]]; do
  ((id += 1))
done

filename="${today}-$(printf '%02d' "$id").md"
touch -- "$filename"
printf 'Created %s\n' "$filename"
