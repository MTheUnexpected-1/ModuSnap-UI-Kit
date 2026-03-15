#!/bin/bash
set -euo pipefail

if [ -f "apps/ModuSnap-ComfyUI-Frontend/package.json" ]; then
  npm run dev --workspace=apps/ModuSnap-ComfyUI-Frontend
else
  echo "[COMFY] apps/ModuSnap-ComfyUI-Frontend not found."
  exit 1
fi
