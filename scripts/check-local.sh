#!/usr/bin/env bash
# Run the official Stage 1 checker against both local sites.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHECK="$ROOT/vendor/agentic-web/conformance/check_site.mjs"
PARTNER="$ROOT/vendor/agentic-web/skills/agentify-website/scripts/check_partner.mjs"
OUT="$ROOT/conformance-output"
mkdir -p "$OUT"
node "$CHECK" "http://127.0.0.1:8080/" --local-site | tee "$OUT/career-check.txt"
node "$CHECK" "http://localhost:8081/" --local-site | tee "$OUT/jobs-check.txt"
node "$PARTNER" "http://localhost:8081/sample_employer_jobs" --origin "http://127.0.0.1:8080" | tee "$OUT/partner-check.txt"
node "$PARTNER" "http://127.0.0.1:8080/cvotter_career" | tee "$OUT/career-partner-view.txt"
