#!/bin/bash
set -euo pipefail
export PATH="/usr/bin:/bin:/usr/sbin:/sbin:/opt/homebrew/bin:/usr/local/bin:${PATH:-}"
ROOT="/Users/apple/Desktop/DevProjects/rodwork"
OUT="/tmp/m25_audit_raw.txt"
: > "$OUT"

scan_repo() {
  local name="$1"
  local path="$2"
  {
    echo "===== REPO:$name ====="
    echo "--- SECRETS_TRACKED ---"
    (cd "$path" && git ls-files | grep -E '(^|/)\.env$|\.keystore$|\.jks$' || true)
    echo "--- SECRETS_GREP ---"
    (cd "$path" && rg -n --no-heading "sk_live_|pk_live_|AKIA|AIza" -g '!node_modules' -g '!vendor' -g '!.git' . 2>/dev/null | head -40 || true)
    echo "--- CONSOLE_COUNT ---"
    if [ -d "$path/src" ]; then
      (cd "$path" && rg -n "console\.(log|error|warn|debug)" src -g '!*test*' -g '!*spec*' -g '!**/__tests__/**' 2>/dev/null | wc -l | tr -d ' ')
    else
      echo 0
    fi
    echo "--- TODO_COUNT ---"
    (cd "$path" && rg -n "TODO|FIXME|HACK" -g '!node_modules' -g '!vendor' -g '!.git' -g '!*.md' . 2>/dev/null | wc -l | tr -d ' ')
    echo "--- HARDCODED_IP ---"
    (cd "$path" && rg -n "192\.168\.1\." -g '!node_modules' -g '!vendor' -g '!.git' -g '!*.md' . 2>/dev/null | head -20 || true)
    echo "--- HARDCODED_URL_SAMPLE ---"
    if [ -d "$path/src" ]; then
      (cd "$path" && rg -n "https?://" src -g '!**/config/**' -g '!*test*' -g '!*spec*' -g '!**/__tests__/**' 2>/dev/null | head -25 || true)
    fi
    echo "--- GITIGNORE ---"
    local gi="$path/.gitignore"
    for pat in node_modules vendor .env keystore .env.staging .jks; do
      if grep -qF "$pat" "$gi" 2>/dev/null; then
        echo "has:$pat"
      else
        echo "missing:$pat"
      fi
    done
  } >> "$OUT"
}

scan_repo backend "$ROOT/backend"
scan_repo app "$ROOT/app"
scan_repo admin "$ROOT/admin"
scan_repo website "$ROOT/website"

echo "Wrote $OUT"
wc -l "$OUT"
