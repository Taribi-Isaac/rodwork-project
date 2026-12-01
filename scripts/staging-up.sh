#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BACKEND="$ROOT/backend"
COMPOSE_FILE="$BACKEND/docker-compose.staging.yml"
ENV_FILE="$BACKEND/.env.staging"

if [[ ! -f "$ENV_FILE" ]]; then
  if [[ -f "$BACKEND/.env.staging.example" ]]; then
    cp "$BACKEND/.env.staging.example" "$ENV_FILE"
    echo "Created $ENV_FILE from .env.staging.example"
  else
    echo "Missing $ENV_FILE (and no .env.staging.example)." >&2
    exit 1
  fi
fi

# shellcheck disable=SC1090
set -a
source "$ENV_FILE"
set +a

if [[ -z "${APP_KEY:-}" ]]; then
  # Generate a local staging key if empty (not a production secret).
  APP_KEY="base64:$(openssl rand -base64 32 | tr -d '\n')"
  if grep -q '^APP_KEY=' "$ENV_FILE"; then
    sed -i.bak "s|^APP_KEY=.*|APP_KEY=${APP_KEY}|" "$ENV_FILE" && rm -f "$ENV_FILE.bak"
  else
    echo "APP_KEY=${APP_KEY}" >> "$ENV_FILE"
  fi
  export APP_KEY
  echo "Generated APP_KEY for staging."
fi

cd "$BACKEND"
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" up -d --build

echo "Waiting for MySQL..."
for _ in $(seq 1 60); do
  if docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T mysql \
    mysqladmin ping -h 127.0.0.1 -uroot -p"${DB_ROOT_PASSWORD:-root}" --silent; then
    break
  fi
  sleep 2
done

docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T app \
  php artisan migrate --force
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T app \
  php artisan db:seed --class=PermissionSeeder --force || true
docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" exec -T app \
  php artisan db:seed --class=PlanSeeder --force || true

echo "Staging ready at http://localhost:8000"
