#!/bin/sh
set -eu
: "${NEXTAUTH_SECRET:?}" "${CALENDSO_ENCRYPTION_KEY:?}" "${CAL_GITHUB_CLIENT_SECRET:?}" "${CAL_GITHUB_CLIENT_ID:?}"
# Only substitute a validated origin into the static assets.
printf '%s\n' "$NEXT_PUBLIC_WEBAPP_URL" | grep -Eq '^https?://[a-zA-Z0-9.-]+(:[0-9]+)?$'
sh scripts/replace-placeholder.sh "$BUILT_NEXT_PUBLIC_WEBAPP_URL" "$NEXT_PUBLIC_WEBAPP_URL"
node_modules/.bin/prisma migrate deploy --schema packages/prisma/schema.prisma
node_modules/.bin/ts-node --transpile-only scripts/seed-app-store.ts
# Run Next directly so Turbo does not filter the GitHub environment variables.
cd apps/web
exec ../../node_modules/.bin/next start
