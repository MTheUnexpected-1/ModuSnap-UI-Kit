#!/bin/bash
# ModuSnap-Builder Entry Point
# This script launches the Webstudio-based Visual Builder on port 3004.

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="${ROOT_DIR}/apps/ModuSnap-Builder"

echo "[BUILDER] Starting ModuSnap Visual Builder on Port 3004..."
cd "${APP_DIR}"
npm run builder
