#!/bin/sh
set -eu

export VITE_SUNSET_PLACEHOLDER=1

case "${VERCEL_ENV:-}" in
  production)
    exec npx convex deploy --cmd 'npm run build'
    ;;
  preview | development)
    if [ -z "${VITE_CONVEX_URL:-}" ]; then
      echo "vercel-build: VITE_CONVEX_URL is not set for VERCEL_ENV=$VERCEL_ENV; the site would have no Convex backend." >&2
      exit 1
    fi
    echo "vercel-build: VERCEL_ENV=$VERCEL_ENV, skipping convex deploy and running the Vite build only."
    exec npm run build
    ;;
  *)
    echo "vercel-build: unexpected VERCEL_ENV='${VERCEL_ENV:-}'; refusing to guess whether this is production." >&2
    exit 1
    ;;
esac
