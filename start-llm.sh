#!/usr/bin/env bash
# Start ModuSnap-LLM app if present
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LLM_DIR="$SCRIPT_DIR/apps/ModuSnap-LLM"
if [ -d "$LLM_DIR" ]; then
  echo "[LLM] Starting ModuSnap-LLM"
  cd "$LLM_DIR"

  # Ensure Python venv + deps are ready before starting the API
  API_DIR="$LLM_DIR/apps/api"
  VENV="$API_DIR/.venv"
  if [ -d "$API_DIR" ]; then
    if [ ! -f "$VENV/bin/python" ]; then
      echo "[LLM] Creating Python venv..."
      python3 -m venv "$VENV"
    fi
    echo "[LLM] Installing Python deps..."
    "$VENV/bin/pip" install -q -r "$API_DIR/requirements.txt"
  fi

  if [ -f package.json ]; then
    npm install --no-audit --no-fund >/dev/null 2>&1 || true
    # prefer npm run dev if defined
    if npm run | sed -n '1,200p' | grep -q "dev"; then
      npm run dev
    else
      echo "[LLM] No dev script found; skipping"
    fi
  else
    echo "[LLM] package.json not found; skipping"
  fi
else
  echo "[LLM] ModuSnap-LLM submodule not present; skipping"
fi
