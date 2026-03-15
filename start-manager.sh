#!/bin/bash
set -euo pipefail

MANAGER_DIR="apps/ModuSnap-ComfyUI-Manager"
MANAGER_PORT="${MODUSNAP_MANAGER_PORT:-3002}"

serve_manager_status() {
  local reason="$1"
  MANAGER_DIR="$MANAGER_DIR" REASON="$reason" MANAGER_PORT="$MANAGER_PORT" python3 - <<'PY'
import http.server
import os
import socketserver

port = int(os.environ["MANAGER_PORT"])
manager_dir = os.environ["MANAGER_DIR"]
reason = os.environ["REASON"]

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"""ModuSnap-ComfyUI-Manager\nstatus: standby\nreason: {reason}\npath: {manager_dir}\nport: {port}\n\nTo enable full UI:\n1) ensure manager package.json exists at {manager_dir}/package.json\n2) run npm run dev --workspace={manager_dir}\n"""
        data = body.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *_):
        return

with socketserver.TCPServer(("0.0.0.0", port), Handler) as httpd:
    print(f"[ModuSnap-ComfyUI-Manager] Standby status server on http://localhost:{port}")
    httpd.serve_forever()
PY
}

if [ ! -d "${MANAGER_DIR}" ]; then
  echo "[ModuSnap-ComfyUI-Manager] manager directory not found: ${MANAGER_DIR}"
  serve_manager_status "manager directory missing"
fi

if [ -f "${MANAGER_DIR}/package.json" ]; then
  npm run dev --workspace="${MANAGER_DIR}"
  exit 0
fi

echo "[ModuSnap-ComfyUI-Manager] manager repo present but no runnable package; serving standby endpoint."
serve_manager_status "no runnable manager package found"
