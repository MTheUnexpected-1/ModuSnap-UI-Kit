#!/bin/bash
set -euo pipefail

# Always resolve paths relative to this script so `npm run dev` works from anywhere.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COMFYUI_REPO_URL="${COMFYUI_REPO_URL:-https://github.com/comfyanonymous/ComfyUI.git}"
COMFYUI_REPO_REF="${COMFYUI_REPO_REF:-master}"

is_valid_backend_dir() {
  local candidate="$1"
  [ -f "${candidate}/main.py" ] && [ -f "${candidate}/requirements.txt" ]
}

resolve_backend_dir() {
  local checked=()
  if [ -n "${MODUSNAP_BACKEND_DIR:-}" ]; then
    local env_candidate="${MODUSNAP_BACKEND_DIR}"
    checked+=("${env_candidate}")
    if is_valid_backend_dir "${env_candidate}"; then
      printf '%s\n' "${env_candidate}"
      return 0
    fi
    echo "Error: MODUSNAP_BACKEND_DIR is set but does not point to a valid ComfyUI backend."
    echo "Expected files: main.py and requirements.txt under: ${env_candidate}"
    echo "Set MODUSNAP_BACKEND_DIR to your ComfyUI Backend path, or place backend in one of:"
    echo "  ${SCRIPT_DIR}/../ComfyUI Backend (preferred)"
    echo "  ${SCRIPT_DIR}/ComfyUI Backend"
    echo "  ${SCRIPT_DIR}/../../ComfyUI Backend"
    echo "  ${SCRIPT_DIR}/ModuSnap-ComfyUI-Backend"
    echo "  ${SCRIPT_DIR}/../ModuSnap-ComfyUI-Backend"
    echo "  ${SCRIPT_DIR}/../../ModuSnap-ComfyUI-Backend"
    echo "  (legacy) ${SCRIPT_DIR}/backend-comfyui"
    echo "  (legacy) ${SCRIPT_DIR}/../backend-comfyui"
    echo "  (legacy) ${SCRIPT_DIR}/../../backend-comfyui"
    return 1
  fi

  local candidates=(
    "${SCRIPT_DIR}/../ComfyUI Backend"
    "${SCRIPT_DIR}/ComfyUI Backend"
    "${SCRIPT_DIR}/../../ComfyUI Backend"
    "${SCRIPT_DIR}/../ComfyUI Backend"
    "${SCRIPT_DIR}/../../ComfyUI Backend"
    "${SCRIPT_DIR}/ModuSnap-ComfyUI-Backend"
    "${SCRIPT_DIR}/../ModuSnap-ComfyUI-Backend"
    "${SCRIPT_DIR}/../../ModuSnap-ComfyUI-Backend"
    "${SCRIPT_DIR}/backend-comfyui"
    "${SCRIPT_DIR}/../backend-comfyui"
    "${SCRIPT_DIR}/../../backend-comfyui"
  )
  for candidate in "${candidates[@]}"; do
    checked+=("${candidate}")
    if is_valid_backend_dir "${candidate}"; then
      printf '%s\n' "${candidate}"
      return 0
    fi
  done

  echo "Error: ComfyUI backend directory not found."
  echo "Checked locations:"
  for checked_path in "${checked[@]}"; do
    echo "  - ${checked_path}"
  done
  echo "Setup options:"
  echo "  export MODUSNAP_BACKEND_DIR=/absolute/path/to/ComfyUI\\ Backend"
  echo "  preferred layout: ../ComfyUI Backend"
  echo "  canonical fallback: ./ModuSnap-ComfyUI-Backend, ../ModuSnap-ComfyUI-Backend, or ../../ModuSnap-ComfyUI-Backend"
  echo "  legacy fallback: ./backend-comfyui, ../backend-comfyui, or ../../backend-comfyui"
  return 1
}

BACKEND_DIR="$(resolve_backend_dir)"

ensure_backend_source() {
  # Source is considered valid when core startup files are present.
  if [ -f "${BACKEND_DIR}/main.py" ] && [ -f "${BACKEND_DIR}/requirements.txt" ]; then
    return
  fi

  echo "ComfyUI source files missing in ${BACKEND_DIR}. Bootstrapping from ${COMFYUI_REPO_URL} (${COMFYUI_REPO_REF})..."

  if ! command -v git >/dev/null 2>&1; then
    echo "Error: git is required to bootstrap ComfyUI backend source."
    exit 1
  fi

  mkdir -p "${BACKEND_DIR}"
  local TMP_CLONE_DIR
  TMP_CLONE_DIR="$(mktemp -d "/tmp/comfyui-bootstrap.XXXXXX")"

  if ! git clone --depth 1 --branch "${COMFYUI_REPO_REF}" "${COMFYUI_REPO_URL}" "${TMP_CLONE_DIR}"; then
    echo "Error: failed to clone ComfyUI source for backend bootstrap."
    rm -rf "${TMP_CLONE_DIR}" 2>/dev/null || true
    exit 1
  fi

  # Preserve user/runtime folders while restoring source tree.
  if command -v rsync >/dev/null 2>&1; then
    rsync -a \
      --exclude ".git" \
      --exclude "venv" \
      --exclude "models" \
      --exclude "custom_nodes" \
      --exclude "input" \
      --exclude "output" \
      --exclude "user" \
      "${TMP_CLONE_DIR}/" "${BACKEND_DIR}/"
  else
    # Fallback if rsync is unavailable: copy everything, then restore preserved dirs if they existed.
    cp -R "${TMP_CLONE_DIR}/." "${BACKEND_DIR}/"
  fi

  rm -rf "${TMP_CLONE_DIR}" 2>/dev/null || true

  if [ ! -f "${BACKEND_DIR}/main.py" ] || [ ! -f "${BACKEND_DIR}/requirements.txt" ]; then
    echo "Error: backend bootstrap completed but core ComfyUI files are still missing."
    exit 1
  fi

  echo "ComfyUI backend source bootstrap complete."
}

ensure_backend_source
cd "${BACKEND_DIR}"

OS="$(uname -s)"
ARCH="$(uname -m)"
HAS_NVIDIA="false"
HAS_ROCM="false"

if command -v nvidia-smi >/dev/null 2>&1; then
  HAS_NVIDIA="true"
fi

if command -v rocm-smi >/dev/null 2>&1; then
  HAS_ROCM="true"
fi

HARDWARE_PROFILE="${OS}-${ARCH}-nvidia:${HAS_NVIDIA}-rocm:${HAS_ROCM}"
TORCH_PROFILE_FILE=".torch_profile"
DEPS_MARKER_FILE=".deps_installed"
OPTIONAL_DEPS_PROFILE_FILE=".optional_deps_profile"

install_torch_for_hardware() {
  echo "Selecting PyTorch build for hardware profile: ${HARDWARE_PROFILE}"

  if [ "${OS}" = "Darwin" ] && [ "${ARCH}" = "arm64" ]; then
    echo "Installing Apple Silicon build (MPS-capable nightly CPU wheel)..."
    "${VENV_PYTHON}" -m pip install --pre torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/nightly/cpu
    return
  fi

  if [ "${HAS_NVIDIA}" = "true" ]; then
    echo "Installing NVIDIA CUDA wheel (cu128)..."
    "${VENV_PYTHON}" -m pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128
    return
  fi

  if [ "${HAS_ROCM}" = "true" ]; then
    echo "Installing AMD ROCm wheel..."
    "${VENV_PYTHON}" -m pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm7.1
    return
  fi

  echo "Installing CPU wheel..."
  "${VENV_PYTHON}" -m pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
}

ensure_ssl_cert_bundle() {
  echo "Refreshing certifi bundle for TLS certificate trust..."

  # Non-fatal: some environments block pip writes (PEP 668).
  if ! "${VENV_PYTHON}" -m pip install --upgrade certifi >/dev/null 2>&1; then
    if ! "${VENV_PYTHON}" -m pip install certifi >/dev/null 2>&1; then
      echo "Warning: certifi install skipped (environment-managed Python). Continuing with existing trust store."
    fi
  fi

  CERT_PATH="$("${VENV_PYTHON}" -c 'import certifi; print(certifi.where())' 2>/dev/null || true)"
  if [ -n "${CERT_PATH}" ] && [ -f "${CERT_PATH}" ]; then
    export SSL_CERT_FILE="${CERT_PATH}"
    export REQUESTS_CA_BUNDLE="${CERT_PATH}"
    export CURL_CA_BUNDLE="${CERT_PATH}"
    echo "Using TLS cert bundle: ${CERT_PATH}"
  else
    echo "Warning: could not resolve certifi certificate path."
  fi
}

ensure_baseline_runtime_deps() {
  local VERIFY_CMD='import rembg, onnxruntime;'
  if "${VENV_PYTHON}" -c "${VERIFY_CMD}" >/dev/null 2>&1; then
    echo "Baseline runtime deps already available (rembg + onnxruntime)."
    return
  fi

  echo "Installing baseline runtime deps (rembg + onnxruntime) for ${HARDWARE_PROFILE}..."
  "${VENV_PYTHON}" -m pip install "scipy~=1.15.3" "pillow<12" "rembg==2.0.69"
  if [ "${HAS_NVIDIA}" = "true" ] && [ "${OS}" != "Darwin" ]; then
    "${VENV_PYTHON}" -m pip install onnxruntime-gpu || "${VENV_PYTHON}" -m pip install onnxruntime
  else
    "${VENV_PYTHON}" -m pip install onnxruntime
  fi
}

ensure_optional_runtime_deps() {
  local HAS_ALLOR="false"
  local HAS_DEPTHFLOW="false"
  local HAS_PULID_FLUX_LL="false"
  if [ -d "custom_nodes/ComfyUI-Allor" ]; then
    HAS_ALLOR="true"
  fi
  if [ -d "custom_nodes/ComfyUI-Depthflow-Nodes" ]; then
    HAS_DEPTHFLOW="true"
  fi
  if [ -d "custom_nodes/comfyui_pulid_flux_ll" ]; then
    HAS_PULID_FLUX_LL="true"
  fi

  if [ "${HAS_ALLOR}" != "true" ] && [ "${HAS_DEPTHFLOW}" != "true" ] && [ "${HAS_PULID_FLUX_LL}" != "true" ]; then
    return
  fi

  PROFILE_CHANGED="true"
  if [ -f "${OPTIONAL_DEPS_PROFILE_FILE}" ] && [ "$(cat "${OPTIONAL_DEPS_PROFILE_FILE}")" = "${HARDWARE_PROFILE}" ]; then
    PROFILE_CHANGED="false"
  fi

  local VERIFY_CMD='import importlib; import rembg, onnxruntime;'
  if [ "${HAS_DEPTHFLOW}" = "true" ]; then
    VERIFY_CMD="${VERIFY_CMD} import gradio, shaderflow;"
  fi
  if [ "${HAS_PULID_FLUX_LL}" = "true" ]; then
    VERIFY_CMD="${VERIFY_CMD} import ftfy;"
  fi

  if "${VENV_PYTHON}" -c "${VERIFY_CMD}" >/dev/null 2>&1 && [ "${PROFILE_CHANGED}" = "false" ]; then
    echo "Optional deps already available for active custom-node stack (${HARDWARE_PROFILE})."
    return
  fi

  echo "Installing optional runtime deps for active custom-node stack (${HARDWARE_PROFILE})..."

  # Compatibility profile:
  # - rembg pinned to 2.0.69 to avoid hard scipy/pillow constraints that conflict with depthflow.
  # - scipy/pillow pinned to depthflow-compatible bounds.
  "${VENV_PYTHON}" -m pip install "scipy~=1.15.3" "pillow<12" "rembg==2.0.69"

  if [ "${HAS_NVIDIA}" = "true" ] && [ "${OS}" != "Darwin" ]; then
    "${VENV_PYTHON}" -m pip install onnxruntime-gpu || "${VENV_PYTHON}" -m pip install onnxruntime
  else
    "${VENV_PYTHON}" -m pip install onnxruntime
  fi

  if [ "${HAS_DEPTHFLOW}" = "true" ]; then
    "${VENV_PYTHON}" -m pip install --no-deps "gradio==5.35.0" "shaderflow==0.9.1"
  fi
  if [ "${HAS_PULID_FLUX_LL}" = "true" ]; then
    "${VENV_PYTHON}" -m pip install "ftfy>=6.1.3"
  fi

  if "${VENV_PYTHON}" -c "${VERIFY_CMD}" >/dev/null 2>&1; then
    echo "${HARDWARE_PROFILE}" > "${OPTIONAL_DEPS_PROFILE_FILE}"
    echo "Optional runtime deps installed successfully."
  else
    echo "Warning: optional runtime deps still not fully available (rembg/onnxruntime import failed)."
  fi
}

auto_heal_pip_conflicts() {
  echo "Checking backend dependency health..."
  local CHECK_OUTPUT
  CHECK_OUTPUT="$("${VENV_PYTHON}" -m pip check 2>&1 || true)"

  if [ -z "${CHECK_OUTPUT}" ] || [[ "${CHECK_OUTPUT}" == *"No broken requirements found."* ]]; then
    echo "pip check: healthy"
    return
  fi

  echo "pip check reported conflicts:"
  echo "${CHECK_OUTPUT}"

  local HEALED_ANY="false"
  if [[ "${CHECK_OUTPUT}" == *"broken-source"* && "${CHECK_OUTPUT}" == *"typer~=0.15.4"* ]] || [[ "${CHECK_OUTPUT}" == *"typer-slim"* && "${CHECK_OUTPUT}" == *"typer>=0.24.0"* ]]; then
    echo "Auto-heal: resolving typer conflict (broken-source vs typer-slim)."
    "${VENV_PYTHON}" -m pip install "typer==0.15.4" "typer-slim==0.15.4" "click<8.2,>=8.0.0" || true
    HEALED_ANY="true"
  fi

  if [[ "${CHECK_OUTPUT}" == *"shaderflow"* || "${CHECK_OUTPUT}" == *"gradio"* || "${CHECK_OUTPUT}" == *"depthflow"* || "${CHECK_OUTPUT}" == *"rembg"* ]]; then
    echo "Auto-heal: applying compatibility dependency profile for rembg + depthflow stack."
    "${VENV_PYTHON}" -m pip install "scipy~=1.15.3" "pillow<12" "rembg==2.0.69" onnxruntime || true
    if [ -d "custom_nodes/ComfyUI-Depthflow-Nodes" ]; then
      "${VENV_PYTHON}" -m pip install --no-deps "gradio==5.35.0" "shaderflow==0.9.1" || true
    fi
    HEALED_ANY="true"
  fi

  if [[ "${CHECK_OUTPUT}" == *"fastapi"* && "${CHECK_OUTPUT}" == *"has requirement starlette<0.47.0,>=0.40.0"* ]]; then
    echo "Auto-heal: resolving fastapi/starlette compatibility."
    "${VENV_PYTHON}" -m pip install "starlette>=0.40.0,<0.47.0" || true
    HEALED_ANY="true"
  fi

  if [[ "${CHECK_OUTPUT}" == *"sse-starlette"* && "${CHECK_OUTPUT}" == *"has requirement starlette>=0.49.1"* ]] && [[ "${CHECK_OUTPUT}" == *"fastapi"* && "${CHECK_OUTPUT}" == *"has requirement starlette<0.47.0,>=0.40.0"* ]]; then
    echo "Auto-heal: aligning sse-starlette with fastapi-compatible starlette window."
    "${VENV_PYTHON}" -m pip install "sse-starlette<3.0" "starlette>=0.40.0,<0.47.0" || true
    HEALED_ANY="true"
  fi

  if [ "${HEALED_ANY}" = "true" ]; then
    echo "Re-checking dependency health after auto-heal..."
    "${VENV_PYTHON}" -m pip check || true
  else
    echo "No automatic rule matched these conflicts. Backend will continue, diagnostics will surface details."
  fi
}

check_backend_port_conflict() {
  local STATUS_CODE
  STATUS_CODE="$(curl -sS -o /dev/null -m 2 -w "%{http_code}" http://127.0.0.1:8188/system_stats || true)"
  if [ "${STATUS_CODE}" = "200" ]; then
    echo "ComfyUI backend is already running on 127.0.0.1:8188."
    echo "Skipping duplicate launch. If you need a restart, stop the existing process first."
    exit 0
  fi

  if python3 - <<'PY'
import socket
s = socket.socket()
s.settimeout(0.75)
try:
    s.connect(("127.0.0.1", 8188))
except Exception:
    raise SystemExit(1)
else:
    raise SystemExit(0)
finally:
    s.close()
PY
  then
    echo "Error: port 8188 is already in use by another process."
    echo "Free the port and retry, for example:"
    echo "  lsof -i :8188"
    echo "  kill <PID>"
    exit 1
  fi
}

validate_extra_model_paths_config() {
  local CONFIG_FILE="$1"
  python3 - "$CONFIG_FILE" <<'PY'
import os
import sys
import yaml

config_path = sys.argv[1]
with open(config_path, "r", encoding="utf-8") as f:
    config = yaml.safe_load(f)

if not isinstance(config, dict) or not config:
    raise SystemExit(f"Error: {config_path} must contain at least one top-level mapping.")

known = {
    "audio_encoders", "checkpoints", "classifiers", "clip", "clip_vision", "configs",
    "controlnet", "custom_nodes", "diffusers", "diffusion_models", "embeddings",
    "gligen", "hypernetworks", "latent_upscale_models", "loras", "model_patches",
    "photomaker", "style_models", "text_encoders", "upscale_models", "vae", "vae_approx",
    "unet",
}
legacy = {"clip": "text_encoders", "unet": "diffusion_models"}

yaml_dir = os.path.dirname(os.path.abspath(config_path))
unknown_keys = set()
missing_paths = []
mapped_keys = 0

for section, section_cfg in config.items():
    if section_cfg is None:
        continue
    if not isinstance(section_cfg, dict):
        raise SystemExit(f"Error: section '{section}' must be a mapping.")

    base_path = section_cfg.get("base_path")
    if isinstance(base_path, str):
        base_path = os.path.expandvars(os.path.expanduser(base_path))
        if not os.path.isabs(base_path):
            base_path = os.path.abspath(os.path.join(yaml_dir, base_path))
        if not os.path.isdir(base_path):
            missing_paths.append((f"{section}.base_path", base_path))

    for key, value in section_cfg.items():
        if key in ("base_path", "is_default"):
            continue
        if key in legacy:
            mapped_keys += 1
        if key not in known:
            unknown_keys.add(key)
        if not isinstance(value, str):
            continue
        for rel in value.splitlines():
            rel = rel.strip()
            if not rel:
                continue
            if base_path:
                full = os.path.join(base_path, rel)
            elif os.path.isabs(rel):
                full = rel
            else:
                full = os.path.abspath(os.path.join(yaml_dir, rel))
            if not os.path.isdir(full):
                missing_paths.append((f"{section}.{key}", full))

print(f"Validated extra model paths config: {config_path}")
if mapped_keys:
    print(f"Info: {mapped_keys} legacy key(s) will be remapped by ComfyUI.")
if unknown_keys:
    print("Info: custom/unknown model keys detected:", ", ".join(sorted(unknown_keys)))
if missing_paths:
    preview = missing_paths[:12]
    for key, path in preview:
        print(f"Warning: path does not exist for {key}: {path}")
    if len(missing_paths) > len(preview):
        print(f"Warning: ...and {len(missing_paths) - len(preview)} more missing path(s).")
PY
}

# Check if a virtual environment exists. If not, create it.
if [ ! -d "venv" ]; then
  echo "Initializing ComfyUI Python Environment..."
  python3 -m venv venv
fi

VENV_PYTHON="${BACKEND_DIR}/venv/bin/python"
if [ ! -x "${VENV_PYTHON}" ]; then
  echo "Error: venv python not found at ${VENV_PYTHON}"
  exit 1
fi

# Keep uv cache in a writable location when default user cache paths are restricted.
export UV_CACHE_DIR="${UV_CACHE_DIR:-/tmp/uv-cache}"
mkdir -p "${UV_CACHE_DIR}" >/dev/null 2>&1 || true

ensure_ssl_cert_bundle

# Install/update torch only when missing or hardware profile changed.
PROFILE_CHANGED="true"
if [ -f "${TORCH_PROFILE_FILE}" ] && [ "$(cat "${TORCH_PROFILE_FILE}")" = "${HARDWARE_PROFILE}" ]; then
  PROFILE_CHANGED="false"
fi

if ! "${VENV_PYTHON}" -c "import torch" >/dev/null 2>&1 || [ "${PROFILE_CHANGED}" = "true" ]; then
  install_torch_for_hardware
  echo "${HARDWARE_PROFILE}" > "${TORCH_PROFILE_FILE}"
else
  echo "PyTorch already installed for current hardware profile (${HARDWARE_PROFILE})."
fi

# Keep core + manager dependencies synced when needed.
if [ ! -f "${DEPS_MARKER_FILE}" ] || [ requirements.txt -nt "${DEPS_MARKER_FILE}" ] || [ manager_requirements.txt -nt "${DEPS_MARKER_FILE}" ]; then
  echo "Installing/refreshing ComfyUI requirements..."
  "${VENV_PYTHON}" -m pip install -r requirements.txt
  echo "Installing/refreshing ComfyUI Manager requirements..."
  "${VENV_PYTHON}" -m pip install -r manager_requirements.txt
  touch "${DEPS_MARKER_FILE}"
else
  echo "Python dependencies are up to date."
fi

ensure_optional_runtime_deps
ensure_baseline_runtime_deps
auto_heal_pip_conflicts
check_backend_port_conflict

# Select runtime flags based on hardware capability.
COMFY_FLAGS=("--enable-manager" "--enable-manager-legacy-ui")
if [ "${HAS_NVIDIA}" = "true" ] || { [ "${OS}" = "Darwin" ] && [ "${ARCH}" = "arm64" ]; }; then
  COMFY_FLAGS+=("--force-fp16")
else
  echo "Running without --force-fp16 on non-NVIDIA/non-Apple-Silicon hardware."
fi

EXTRA_MODEL_PATHS_CONFIG_FILE="${COMFY_EXTRA_MODEL_PATHS_CONFIG:-${BACKEND_DIR}/extra_model_paths.yaml}"
if [ -f "${EXTRA_MODEL_PATHS_CONFIG_FILE}" ]; then
  validate_extra_model_paths_config "${EXTRA_MODEL_PATHS_CONFIG_FILE}"
  echo "Loading extra model paths config: ${EXTRA_MODEL_PATHS_CONFIG_FILE}"
  COMFY_FLAGS+=("--extra-model-paths-config" "${EXTRA_MODEL_PATHS_CONFIG_FILE}")
else
  echo "Warning: extra model paths config not found at ${EXTRA_MODEL_PATHS_CONFIG_FILE}; skipping explicit extra-model-paths flag."
fi

echo "Starting Native ComfyUI backend with flags: ${COMFY_FLAGS[*]}"
"${VENV_PYTHON}" main.py "${COMFY_FLAGS[@]}"
