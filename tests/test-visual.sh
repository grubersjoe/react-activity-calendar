#!/usr/bin/env bash
set -euo pipefail

PLAYWRIGHT_VERSION=$(node -p "require('./package.json').devDependencies['@playwright/test']")
export PLAYWRIGHT_VERSION

docker compose run --build --rm -p 9001:9001 playwright \
  bash -c 'pnpm i --ignore-scripts && pnpm exec playwright test "$@"' -- "$@"
