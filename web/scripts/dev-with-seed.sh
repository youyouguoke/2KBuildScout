#!/usr/bin/env bash
set -uo pipefail

# Local dev script for 2KBuildScout
# Workaround: wrangler pages dev creates a new empty D1 DB on startup.
# We seed a D1 DB first, then copy it over the empty DB after pages dev starts.

cd "$(dirname "$0")/.."

PORT=8788

fuser -k ${PORT}/tcp 2>/dev/null || true
sleep 1

rm -rf .wrangler/tmp

echo "[dev] Seeding local D1 database..."
npx wrangler d1 execute 2kbuildscout-db --local --file=../db/schema.sql >/dev/null
npx wrangler d1 execute 2kbuildscout-db --local --file=../db/seed.sql >/dev/null

DB_DIR=".wrangler/state/v3/d1/miniflare-D1DatabaseObject"
SEEDED=""
for f in "$DB_DIR"/*.sqlite; do
  if [ "$(basename "$f")" = "metadata.sqlite" ]; then continue; fi
  if sqlite3 "$f" "SELECT name FROM sqlite_master WHERE type='table' AND name='game_versions';" 2>/dev/null | grep -q game_versions; then
    SEEDED="$f"
  fi
done

if [ -z "$SEEDED" ]; then
  echo "[dev] Could not find seeded D1 DB. Aborting."
  exit 1
fi

echo "[dev] Seeded DB found: $SEEDED"

echo "[dev] Starting wrangler pages dev on port $PORT..."
nohup npx wrangler pages dev dist --port=$PORT --log-level=info > /tmp/wrangler-dev.log 2>&1 &
PID=$!

# Wait for server to be ready
for i in $(seq 1 30); do
  if curl -s http://localhost:$PORT/api/v1/health >/dev/null 2>&1; then
    break
  fi
  sleep 1
done

# Find any empty DB file created by pages dev and copy seeded data over it
for f in "$DB_DIR"/*.sqlite; do
  if [ "$(basename "$f")" = "metadata.sqlite" ]; then continue; fi
  if [ "$f" != "$SEEDED" ]; then
    if ! sqlite3 "$f" "SELECT name FROM sqlite_master WHERE type='table' AND name='game_versions';" 2>/dev/null | grep -q game_versions; then
      echo "[dev] Copying seeded DB over empty pages-dev DB: $f"
      cp "$SEEDED" "$f"
    fi
  fi
done

echo "[dev] Smoke tests:"
curl -s http://localhost:$PORT/api/v1/health
echo

sleep 1

curl -s http://localhost:$PORT/api/v1/versions | head -c 300
echo "..."

echo "[dev] Dev server running on http://localhost:$PORT (PID $PID)"
echo "[dev] Logs: tail -f /tmp/wrangler-dev.log"
wait $PID
