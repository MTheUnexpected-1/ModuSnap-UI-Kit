#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INSTALLER_WORKSPACE="${ROOT_DIR}/apps/ModuSnap-Installer"
INSTALLER_PORT="${MODUSNAP_INSTALLER_PORT:-3006}"

serve_installer_status() {
  local reason="$1"
  INSTALLER_WORKSPACE="$INSTALLER_WORKSPACE" INSTALLER_PORT="$INSTALLER_PORT" REASON="$reason" python3 - <<'PY'
import http.server
import os
import socketserver

port = int(os.environ["INSTALLER_PORT"])
workspace = os.environ["INSTALLER_WORKSPACE"]
reason = os.environ["REASON"]

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"""ModuSnap-Installer\nstatus: standby\nreason: {reason}\nworkspace: {workspace}\nport: {port}\n\nTo enable full app:\n1) create apps/ModuSnap-Installer/package.json\n2) ensure npm run dev --workspace=apps/ModuSnap-Installer works\n"""
        data = body.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *_):
        return

with socketserver.TCPServer(("0.0.0.0", port), Handler) as httpd:
    print(f"[ModuSnap-Installer] Standby status server on http://localhost:{port}")
    httpd.serve_forever()
PY
}

if [ -f "${INSTALLER_WORKSPACE}/package.json" ]; then
  echo "[ModuSnap-Installer] Installer package exists. Serving standby endpoint (GUI must be launched manually)."
  serve_installer_status "Installer ready (Launch manually via apps/ModuSnap-Installer)"
else
  echo "[ModuSnap-Installer] apps/ModuSnap-Installer not found. Serving standby endpoint."
  serve_installer_status "apps/ModuSnap-Installer not found"
fi
