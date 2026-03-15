#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CORE_WORKSPACE="${ROOT_DIR}/apps/ModuSnap-Website"
CORE_PORT="${MODUSNAP_CORE_PORT:-3000}"

serve_core_status() {
  local reason="$1"
  CORE_WORKSPACE="$CORE_WORKSPACE" CORE_PORT="$CORE_PORT" REASON="$reason" python3 - <<'PY'
import http.server
import os
import socketserver

port = int(os.environ["CORE_PORT"])
workspace = os.environ["CORE_WORKSPACE"]
reason = os.environ["REASON"]

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"""ModuSnap-Website\nstatus: standby\nreason: {reason}\nworkspace: {workspace}\nport: {port}\n\nTo enable full app:\n1) create apps/ModuSnap-Website/package.json\n2) ensure npm run dev --workspace=apps/ModuSnap-Website works\n"""
        data = body.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *_):
        return

with socketserver.TCPServer(("0.0.0.0", port), Handler) as httpd:
    print(f"[ModuSnap-Website] Standby status server on http://localhost:{port}")
    httpd.serve_forever()
PY
}

if [ -f "${CORE_WORKSPACE}/package.json" ]; then
  npm run dev --workspace=apps/ModuSnap-Website
else
  echo "[ModuSnap-Website] apps/ModuSnap-Website not found. Serving standby endpoint."
  serve_core_status "apps/ModuSnap-Website not found"
fi
