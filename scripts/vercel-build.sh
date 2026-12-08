#!/bin/sh
# Vercel build entry point (vercel.json "buildCommand").
#
# Production: run `npx convex deploy --cmd 'npm run build'`, the same command
# the Vercel project used before this script existed. It runs the site build
# with VITE_CONVEX_URL set to the production deployment and pushes the Convex
# functions.
#
# Preview and development builds: build the site only. Convex refuses the
# production CONVEX_DEPLOY_KEY outside production, and a preview must never
# push functions to the production deployment. The site talks to whatever
# VITE_CONVEX_URL the Vercel environment provides.
#
# Anything else fails, so a production build can never quietly skip the
# Convex deploy (for example if Vercel stops exposing VERCEL_ENV).
set -eu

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
