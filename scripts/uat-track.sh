#!/usr/bin/env bash
# Copy UAT_FINAL.md into a dated results tracker for PO sign-off.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="${ROOT}/UAT_FINAL.md"
DATE="$(date +%Y-%m-%d)"
OUT="${ROOT}/UAT_RESULTS_${DATE}.md"

if [[ ! -f "${SRC}" ]]; then
  echo "FAIL: missing ${SRC}"
  exit 1
fi

# Idempotent: if today's file already exists, refresh from UAT_FINAL (overwrite).
{
  echo "# Rodwork UAT Results — ${DATE}"
  echo
  echo "Source checklist: \`UAT_FINAL.md\`"
  echo "Status legend: \`[PENDING]\` → change to \`[PASS]\` or \`[FAIL: reason]\` while testing."
  echo
  # Convert unchecked boxes to PENDING; leave existing [x] as PASS if any.
  sed -e 's/^- \[ \]/- [PENDING]/g' -e 's/^- \[x\]/- [PASS]/g' -e 's/^- \[X\]/- [PASS]/g' "${SRC}"
  echo
  echo "---"
  echo
  echo "## Results Summary"
  echo
  echo "- Tester: __________"
  echo "- Device / OS: __________"
  echo "- Build / commit: __________"
  echo "- Started: ${DATE}"
  echo "- Finished: __________"
  echo
  echo "| Status | Count |"
  echo "|--------|-------|"
  echo "| PASS |  |"
  echo "| FAIL |  |"
  echo "| PENDING |  |"
  echo
  echo "**Overall: [ ] READY TO DEPLOY  [ ] BLOCKED**"
  echo
  echo "Notes:"
  echo
  echo "- "
} > "${OUT}"

echo "Created ${OUT}"
echo
echo "Open UAT_RESULTS_${DATE}.md. Change [PENDING] to [PASS] or [FAIL: reason] as you test."
echo
echo "Tip: count remaining pending with:"
echo "  grep -c '\\[PENDING\\]' ${OUT}"
