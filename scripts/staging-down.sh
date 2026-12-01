#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BACKEND="$ROOT/backend"
COMPOSE_FILE="$BACKEND/docker-compose.staging.yml"
ENV_FILE="$BACKEND/.env.staging"

cd "$BACKEND"
if [[ -f "$ENV_FILE" ]]; then
  docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" down
else
  docker compose -f "$COMPOSE_FILE" down
fi

echo "Staging stack stopped (volumes preserved)."
