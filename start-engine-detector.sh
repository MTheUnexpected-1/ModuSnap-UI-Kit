#!/bin/bash
set -euo pipefail

ENGINE_DIR="apps/ModuSnap-Engine-Detector"
ENGINE_PORT="${MODUSNAP_ENGINE_PORT:-8190}"
KEY="${MODUSNAP_ENGINE_KEY:-}"
WS_URL="${MODUSNAP_ENGINE_WS_URL:-}"
COMFY_HOST="${MODUSNAP_ENGINE_COMFY_HOST:-}"
PYTHON_BIN="${MODUSNAP_ENGINE_PYTHON:-python3}"
VENV_DIR="${ENGINE_DIR}/.venv"
REQ_FILE="${ENGINE_DIR}/requirements.txt"

bootstrap_python_env() {
  if [ ! -d "${VENV_DIR}" ]; then
    echo "[ModuSnap-Engine-Detector] Creating virtualenv at ${VENV_DIR}"
    "${PYTHON_BIN}" -m venv "${VENV_DIR}"
  fi

  local venv_python="${VENV_DIR}/bin/python"
  local venv_pip="${VENV_DIR}/bin/pip"

  if [ ! -x "${venv_python}" ] || [ ! -x "${venv_pip}" ]; then
    echo "[ModuSnap-Engine-Detector] Invalid virtualenv detected; rebuilding ${VENV_DIR}"
    rm -rf "${VENV_DIR}"
    "${PYTHON_BIN}" -m venv "${VENV_DIR}"
    venv_python="${VENV_DIR}/bin/python"
    venv_pip="${VENV_DIR}/bin/pip"
  fi

  if [ -f "${REQ_FILE}" ]; then
    local stamp="${VENV_DIR}/.deps_stamp"
    if [ ! -f "${stamp}" ] || [ "${REQ_FILE}" -nt "${stamp}" ]; then
      echo "[ModuSnap-Engine-Detector] Installing Python dependencies from ${REQ_FILE}"
      "${venv_python}" -m pip install --upgrade pip >/dev/null
      "${venv_pip}" install -r "${REQ_FILE}"
      touch "${stamp}"
    fi
  fi
}

serve_engine_status() {
  local reason="$1"
  ENGINE_DIR="$ENGINE_DIR" REASON="$reason" ENGINE_PORT="$ENGINE_PORT" KEY_SET="$([ -n "${KEY}" ] && echo yes || echo no)" python3 - <<'PY'
import http.server
import os
import socketserver

port = int(os.environ["ENGINE_PORT"])
engine_dir = os.environ["ENGINE_DIR"]
reason = os.environ["REASON"]
key_set = os.environ["KEY_SET"]

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f"""ModuSnap-Engine-Detector\nstatus: standby\nreason: {reason}\npath: {engine_dir}\nkey_configured: {key_set}\nport: {port}\n\nTo enable runtime:\nexport MODUSNAP_ENGINE_KEY=...\noptional: MODUSNAP_ENGINE_WS_URL, MODUSNAP_ENGINE_COMFY_HOST\n"""
        data = body.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *_):
        return

class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True

with ReusableTCPServer(("0.0.0.0", port), Handler) as httpd:
    print(f"[ModuSnap-Engine-Detector] Standby status server on http://localhost:{port}")
    httpd.serve_forever()
PY
}

if [ ! -f "${ENGINE_DIR}/main.py" ]; then
  echo "[ModuSnap-Engine-Detector] main.py not found; serving standby endpoint."
  serve_engine_status "main.py not found"
fi

if [ -z "${KEY}" ]; then
  echo "[ModuSnap-Engine-Detector] MODUSNAP_ENGINE_KEY is not set; serving standby endpoint."
  serve_engine_status "MODUSNAP_ENGINE_KEY missing"
fi

echo "[ModuSnap-Engine-Detector] Starting detector runtime from ${ENGINE_DIR}/main.py"
bootstrap_python_env

ENGINE_PYTHON="${VENV_DIR}/bin/python"
if ! "${ENGINE_PYTHON}" -c "import websockets" >/dev/null 2>&1; then
  echo "[ModuSnap-Engine-Detector] 'websockets' missing; forcing dependency install."
  "${ENGINE_PYTHON}" -m pip install -r "${REQ_FILE}"
fi

CMD=("${ENGINE_PYTHON}" "${ENGINE_DIR}/main.py" --key "${KEY}")
if [ -n "${WS_URL}" ]; then
  CMD+=(--ws-url "${WS_URL}")
fi
if [ -n "${COMFY_HOST}" ]; then
  CMD+=(--comfy-host "${COMFY_HOST}")
fi

exec "${CMD[@]}"
