#!/usr/bin/env bash
# Pre-deployment readiness checker (M28-readiness).
# Safe: does not send SMS, email, or push; does not mutate production.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND="${ROOT}/backend"
ENV_FILE="${ENV_FILE:-${BACKEND}/.env.production}"
DOMAIN="${DOMAIN:-api.rodworkapp.com}"

BLOCKERS=()
WARNINGS=()

ok() { echo "  OK  $*"; }
fail() { echo "  FAIL $*"; BLOCKERS+=("$*"); }
warn() { echo "  WARN $*"; WARNINGS+=("$*"); }

echo "========================================"
echo " Rodwork deployment readiness"
echo " Root: ${ROOT}"
echo " Env:  ${ENV_FILE}"
echo "========================================"
echo

# --- helpers ---
get_env() {
  local key="$1"
  if [[ ! -f "${ENV_FILE}" ]]; then
    echo ""
    return
  fi
  grep -E "^${key}=" "${ENV_FILE}" 2>/dev/null | tail -n1 | cut -d= -f2- | sed 's/^"//;s/"$//' || true
}

require_nonempty() {
  local key="$1"
  local val
  val="$(get_env "${key}")"
  if [[ -z "${val}" ]]; then
    fail "${key} is empty or missing"
  else
    ok "${key} is set"
  fi
}

# --- 1) Backend production env ---
echo "=== 1) Backend production env ==="
if [[ ! -f "${ENV_FILE}" ]]; then
  fail "Env file missing: ${ENV_FILE} (set ENV_FILE=...)"
else
  APP_ENV_VAL="$(get_env APP_ENV)"
  APP_DEBUG_VAL="$(get_env APP_DEBUG)"
  if [[ "${APP_ENV_VAL}" == "production" ]]; then
    ok "APP_ENV=production"
  else
    fail "APP_ENV must be production (got: '${APP_ENV_VAL}')"
  fi
  if [[ "${APP_DEBUG_VAL}" == "false" || "${APP_DEBUG_VAL}" == "0" ]]; then
    ok "APP_DEBUG=false"
  else
    fail "APP_DEBUG must be false (got: '${APP_DEBUG_VAL}')"
  fi

  require_nonempty DB_HOST
  require_nonempty DB_PASSWORD
  require_nonempty PAYSTACK_SECRET_KEY
  require_nonempty PAYSTACK_PUBLIC_KEY
  require_nonempty FIREBASE_PROJECT_ID
  require_nonempty FIREBASE_PRIVATE_KEY
  require_nonempty FIREBASE_CLIENT_EMAIL
  require_nonempty TERMII_API_KEY
  require_nonempty RESEND_API_KEY

  FS_DISK="$(get_env FILESYSTEM_DISK)"
  if [[ -z "${FS_DISK}" ]]; then
    fail "FILESYSTEM_DISK is empty"
  elif [[ "${FS_DISK}" == "public" || "${FS_DISK}" == "s3" || "${FS_DISK}" == "local" ]]; then
    ok "FILESYSTEM_DISK=${FS_DISK}"
  else
    warn "FILESYSTEM_DISK=${FS_DISK} (expected public or s3)"
  fi
fi
echo

# --- 2) Test / seed data (uses Laravel DB from ENV_FILE via --env if present) ---
echo "=== 2) Provider / coverage / FCM seed checks ==="
if [[ -f "${BACKEND}/vendor/autoload.php" ]]; then
  # Prefer current backend .env for DB access (local/staging verification).
  # Production DB checks require network + credentials; failures become warnings when unreachable.
  SEED_OUT="$(
    cd "${BACKEND}" && php -r '
      require "vendor/autoload.php";
      $app = require "bootstrap/app.php";
      $kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
      $kernel->bootstrap();
      try {
        $providers = App\Models\ProviderProfile::query()->count();
        $specific = App\Models\ProviderCoverageArea::query()
          ->where("is_active", true)
          ->whereNotNull("service_category_id")
          ->pluck("provider_id")->unique()->count();
        $tokens = App\Models\User::query()
          ->whereNotNull("fcm_token")->where("fcm_token", "!=", "")->count();
        echo $providers."|".$specific."|".$tokens;
      } catch (Throwable $e) {
        fwrite(STDERR, $e->getMessage());
        exit(2);
      }
    ' 2>/tmp/rodwork_ready_seed_err.txt
  )" || SEED_OUT=""

  if [[ -z "${SEED_OUT}" ]]; then
    warn "Could not query DB for seed checks: $(head -c 200 /tmp/rodwork_ready_seed_err.txt 2>/dev/null || true)"
  else
    IFS='|' read -r PROVIDER_COUNT SPECIFIC_COVERAGE FCM_COUNT <<< "${SEED_OUT}"
    echo "  providers=${PROVIDER_COUNT} specific_category_coverage_providers=${SPECIFIC_COVERAGE} fcm_tokens=${FCM_COUNT}"
    if [[ "${PROVIDER_COUNT}" -ge 4 ]]; then
      ok "At least 4 providers seeded (${PROVIDER_COUNT})"
    else
      fail "Need at least 4 providers (found ${PROVIDER_COUNT}). Run SEED_TEST_DATA=true php artisan db:seed --class=RodworkTestSeeder"
    fi
    if [[ "${SPECIFIC_COVERAGE}" -ge 1 ]]; then
      ok "Providers with specific category coverage: ${SPECIFIC_COVERAGE}"
    else
      fail "No specific (non-null) category coverage rows — re-seed after M28-fixes"
    fi
    if [[ "${FCM_COUNT}" -ge 1 ]]; then
      ok "Users with fcm_token: ${FCM_COUNT}"
    else
      warn "No fcm_token registered yet (expected until a provider opens the app with PushBootstrap)"
    fi
  fi
else
  warn "Backend vendor missing — skip seed DB checks"
fi
echo

# --- 3) Firebase credentials (init only, no send) ---
echo "=== 3) Firebase credentials (dry init, no send) ==="
if [[ -f "${BACKEND}/scripts/diagnose-fcm-firebase.php" && -f "${BACKEND}/vendor/autoload.php" ]]; then
  if (cd "${BACKEND}" && php scripts/diagnose-fcm-firebase.php >/tmp/rodwork_ready_fcm.txt 2>&1); then
    ok "Firebase SDK initializes"
  else
    fail "Firebase SDK init failed — see /tmp/rodwork_ready_fcm.txt"
  fi
else
  warn "Skipping Firebase PHP check (scripts or vendor missing)"
fi
echo

# --- 4) Paystack live vs test ---
echo "=== 4) Paystack keys ==="
PSK="$(get_env PAYSTACK_SECRET_KEY)"
PPK="$(get_env PAYSTACK_PUBLIC_KEY)"
if [[ -n "${PSK}" ]]; then
  if [[ "${PSK}" == sk_test_* ]]; then
    warn "PAYSTACK_SECRET_KEY looks like a TEST key (sk_test_*)"
  elif [[ "${PSK}" == sk_live_* ]]; then
    ok "PAYSTACK_SECRET_KEY looks live (sk_live_*)"
  else
    warn "PAYSTACK_SECRET_KEY does not match sk_live_/sk_test_ prefix"
  fi
fi
if [[ -n "${PPK}" ]]; then
  if [[ "${PPK}" == pk_test_* ]]; then
    warn "PAYSTACK_PUBLIC_KEY looks like a TEST key (pk_test_*)"
  elif [[ "${PPK}" == pk_live_* ]]; then
    ok "PAYSTACK_PUBLIC_KEY looks live (pk_live_*)"
  else
    warn "PAYSTACK_PUBLIC_KEY does not match pk_live_/pk_test_ prefix"
  fi
fi
echo

# --- 5) Termii ---
echo "=== 5) Termii ==="
TERMII="$(get_env TERMII_API_KEY)"
if [[ -n "${TERMII}" ]]; then
  ok "TERMII_API_KEY is set (live vs sandbox cannot be inferred offline — confirm in Termii dashboard)"
else
  fail "TERMII_API_KEY empty"
fi
echo

# --- 6) Resend ---
echo "=== 6) Resend ==="
RESEND="$(get_env RESEND_API_KEY)"
if [[ -n "${RESEND}" ]]; then
  if [[ "${RESEND}" == re_* ]]; then
    ok "RESEND_API_KEY is set (re_* format)"
  else
    warn "RESEND_API_KEY set but unexpected format"
  fi
else
  fail "RESEND_API_KEY empty"
fi
echo

# --- 7) Domain DNS ---
echo "=== 7) Domain DNS (${DOMAIN}) ==="
if command -v dig >/dev/null 2>&1; then
  DNS="$(dig +short "${DOMAIN}" A 2>/dev/null | head -5 | paste -sd' ' - || true)"
  if [[ -z "${DNS}" ]]; then
    warn "${DOMAIN} does not resolve yet (not pointing to AWS?)"
  else
    ok "${DOMAIN} → ${DNS}"
  fi
else
  warn "dig not available — skip DNS check"
fi
echo

# --- 8) SSL ---
echo "=== 8) SSL certificate ==="
if [[ -z "${DNS:-}" ]]; then
  warn "Skip SSL — domain not resolving"
elif command -v curl >/dev/null 2>&1; then
  HTTP_CODE="$(curl -ms 8 -o /dev/null -w '%{http_code}' "https://${DOMAIN}/" 2>/dev/null || echo "000")"
  if [[ "${HTTP_CODE}" != "000" ]]; then
    ok "HTTPS reachable on ${DOMAIN} (HTTP ${HTTP_CODE})"
  else
    warn "HTTPS not reachable on ${DOMAIN} within 8s"
  fi
elif command -v openssl >/dev/null 2>&1; then
  warn "curl missing — SSL deep check skipped (install curl for timed HTTPS probe)"
else
  warn "curl/openssl unavailable — skip SSL check"
fi
echo

# --- 9) Summary ---
echo "========================================"
echo " SUMMARY"
echo "========================================"
if [[ ${#WARNINGS[@]} -gt 0 ]]; then
  echo "Warnings (${#WARNINGS[@]}):"
  for w in "${WARNINGS[@]}"; do echo "  - ${w}"; done
fi
if [[ ${#BLOCKERS[@]} -gt 0 ]]; then
  echo "BLOCKERS (${#BLOCKERS[@]}):"
  for b in "${BLOCKERS[@]}"; do echo "  - ${b}"; done
  echo
  echo "NOT READY"
  exit 1
fi
echo "READY"
exit 0
