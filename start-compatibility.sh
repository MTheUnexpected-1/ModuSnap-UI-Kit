#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COMPATIBILITY_WORKSPACE="${ROOT_DIR}/apps/ModuSnap-Compatibility"
COMPATIBILITY_PORT="${MODUSNAP_COMPATIBILITY_PORT:-3007}"

serve_compatibility_status() {
  local reason="$1"
  COMPATIBILITY_WORKSPACE="$COMPATIBILITY_WORKSPACE" COMPATIBILITY_PORT="$COMPATIBILITY_PORT" REASON="$reason" python3 - <<'PY'
import http.server
import os
import socketserver

port = int(os.environ["COMPATIBILITY_PORT"])
workspace = os.environ["COMPATIBILITY_WORKSPACE"]
reason = os.environ["REASON"]

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"""ModuSnap-Compatibility\nstatus: standby\nreason: {reason}\nworkspace: {workspace}\nport: {port}\n\nTo enable full app:\n1) create apps/ModuSnap-Compatibility/package.json\n2) ensure npm run dev --workspace=apps/ModuSnap-Compatibility works\n"""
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
    print(f"[ModuSnap-Compatibility] Standby status server on http://localhost:{port}")
    httpd.serve_forever()
PY
}

if [ -f "${COMPATIBILITY_WORKSPACE}/package.json" ]; then
  # Vite respects --port flag
  npm run dev --workspace=apps/ModuSnap-Compatibility -- --port ${COMPATIBILITY_PORT} --strictPort
else
  echo "[ModuSnap-Compatibility] apps/ModuSnap-Compatibility not found. Serving standby endpoint."
  serve_compatibility_status "apps/ModuSnap-Compatibility not found"
fi
