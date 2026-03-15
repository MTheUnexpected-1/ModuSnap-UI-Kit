#!/bin/bash
set -euo pipefail

GITHUB_DIR="apps/ModuSnap-GitHub"
GITHUB_PORT="${MODUSNAP_GITHUB_PORT:-3003}"

if [ ! -f "${GITHUB_DIR}/server.js" ]; then
  echo "[ModuSnap-GitHub] server.js not found in ${GITHUB_DIR}; skipping."
  exit 1
fi

echo "[ModuSnap-GitHub] Starting on http://localhost:${GITHUB_PORT}"
MODUSNAP_GITHUB_PORT="${GITHUB_PORT}" node "${GITHUB_DIR}/server.js"
