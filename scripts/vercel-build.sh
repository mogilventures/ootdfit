#!/bin/sh
# Vercel build entry point (vercel.json "buildCommand").
#
# Production: deploy the Convex functions, then build the site with the
# VITE_CONVEX_URL that `convex deploy` sets. This is the same command the
# Vercel project used before this script existed.
#
# Preview and other non-production builds: build the site only. Convex refuses
# the production CONVEX_DEPLOY_KEY outside production, and a preview must never
# push functions to the production deployment. The site talks to whatever
# VITE_CONVEX_URL the Vercel environment provides.
set -eu

# Fail closed: if Vercel ever stops exposing VERCEL_ENV, a production build must
# not quietly skip the Convex deploy.
if [ -z "${VERCEL_ENV:-}" ]; then
  echo "vercel-build: VERCEL_ENV is not set; refusing to guess whether this is production." >&2
  exit 1
fi

if [ "$VERCEL_ENV" = "production" ]; then
  exec npx convex deploy --cmd 'npm run build'
fi

if [ -z "${VITE_CONVEX_URL:-}" ]; then
  echo "vercel-build: VITE_CONVEX_URL is not set for VERCEL_ENV=$VERCEL_ENV; the site would have no Convex backend." >&2
  exit 1
fi

echo "vercel-build: VERCEL_ENV=$VERCEL_ENV, skipping convex deploy and running the Vite build only."
exec npm run build
