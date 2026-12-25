#!/usr/bin/env bash
# Serve both agent sites on different host names so local key cookies stay apart.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SKILL="$ROOT/vendor/agentic-web/skills/agentify-website/scripts/serve_site.mjs"
if [[ ! -f "$SKILL" ]]; then
  echo "Clone the official spec repo into vendor/agentic-web first."
  echo "git clone --depth 1 https://github.com/cognizant-ai-labs/agentic-web.git vendor/agentic-web"
  exit 1
fi
node "$SKILL" "$ROOT/sites/career" --port 8080 --open-as 127.0.0.1 &
CAREER_PID=$!
node "$SKILL" "$ROOT/sites/jobs" --port 8081 --open-as localhost &
JOBS_PID=$!
echo "Career: http://127.0.0.1:8080/"
echo "Jobs:   http://localhost:8081/"
trap 'kill $CAREER_PID $JOBS_PID 2>/dev/null || true' EXIT
wait
