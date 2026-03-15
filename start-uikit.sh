#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
UIKIT_WORKSPACE="${ROOT_DIR}/apps/ModuSnap-UI-Kit"
UIKIT_PORT="${MODUSNAP_UIKIT_PORT:-3005}"

serve_uikit_status() {
  local reason="$1"
  UIKIT_WORKSPACE="$UIKIT_WORKSPACE" UIKIT_PORT="$UIKIT_PORT" REASON="$reason" python3 - <<'PY'
import http.server
import os
import socketserver

port = int(os.environ["UIKIT_PORT"])
workspace = os.environ["UIKIT_WORKSPACE"]
reason = os.environ["REASON"]

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"""ModuSnap-UI-Kit\nstatus: standby\nreason: {reason}\nworkspace: {workspace}\nport: {port}\n\nTo enable full app:\n1) create apps/ModuSnap-UI-Kit/package.json\n2) ensure npm run dev --workspace=apps/ModuSnap-UI-Kit works\n"""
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
    print(f"[ModuSnap-UI-Kit] Standby status server on http://localhost:{port}")
    httpd.serve_forever()
PY
}

if [ -f "${UIKIT_WORKSPACE}/package.json" ]; then
  npm run dev --workspace=apps/ModuSnap-UI-Kit
else
  echo "[ModuSnap-UI-Kit] apps/ModuSnap-UI-Kit not found. Serving standby endpoint."
  serve_uikit_status "apps/ModuSnap-UI-Kit not found"
fi
