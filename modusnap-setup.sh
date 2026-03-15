#!/bin/bash
# ──────────────────────────────────────────────────────────────────
# ModuSnap Manual Setup (Fallback)
# Use this if the GUI installer doesn't work on your system.
# Works on macOS and Linux.
# ──────────────────────────────────────────────────────────────────
set -euo pipefail

PURPLE='\033[0;35m'
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[0;33m'
CYAN='\033[0;36m'
BOLD='\033[1m'
RESET='\033[0m'

banner() {
  echo ""
  echo -e "${PURPLE}${BOLD}╔══════════════════════════════════════════════════════╗${RESET}"
  echo -e "${PURPLE}${BOLD}║             ModuSnap Manual Setup                    ║${RESET}"
  echo -e "${PURPLE}${BOLD}╚══════════════════════════════════════════════════════╝${RESET}"
  echo ""
}

ok()   { echo -e "  ${GREEN}✓${RESET} $1"; }
fail() { echo -e "  ${RED}✗${RESET} $1"; }
info() { echo -e "  ${CYAN}→${RESET} $1"; }
warn() { echo -e "  ${YELLOW}⚠${RESET} $1"; }

banner

# ── Step 1: Check prerequisites ──────────────────────────────────

echo -e "${BOLD}[1/5] Checking prerequisites...${RESET}"

HAS_GIT=false
HAS_NODE=false
HAS_PYTHON=false
MISSING=()

if command -v git &>/dev/null; then
  ok "Git $(git --version | grep -oE '[0-9]+\.[0-9]+[\.0-9]*')"
  HAS_GIT=true
else
  fail "Git not found"
  MISSING+=("git")
fi

if command -v node &>/dev/null; then
  ok "Node.js $(node -v)"
  HAS_NODE=true
else
  fail "Node.js not found"
  MISSING+=("node")
fi

PYTHON_CMD=""
if command -v python3 &>/dev/null; then
  PYTHON_CMD="python3"
elif command -v python &>/dev/null; then
  PYTHON_CMD="python"
fi

if [ -n "$PYTHON_CMD" ]; then
  ok "Python $($PYTHON_CMD --version 2>&1 | grep -oE '[0-9]+\.[0-9]+[\.0-9]*')"
  HAS_PYTHON=true
else
  fail "Python 3 not found"
  MISSING+=("python3")
fi

if [ ${#MISSING[@]} -gt 0 ]; then
  echo ""
  warn "Missing: ${MISSING[*]}"
  echo ""
  echo "  Install them before continuing:"
  if [[ "$(uname -s)" == "Darwin" ]]; then
    echo "    brew install ${MISSING[*]}"
  else
    echo "    sudo apt-get install -y ${MISSING[*]}"
  fi
  echo ""
  read -p "  Press Enter once installed (or Ctrl+C to abort)... "
  echo ""
fi

# ── Step 2: Choose install directory ─────────────────────────────

echo ""
echo -e "${BOLD}[2/5] Choose install location${RESET}"
DEFAULT_DIR="$HOME/ModuSnap"
echo -e "  Default: ${CYAN}${DEFAULT_DIR}${RESET}"
read -p "  Install path (press Enter for default): " INSTALL_DIR
INSTALL_DIR="${INSTALL_DIR:-$DEFAULT_DIR}"
echo ""
info "Installing to: $INSTALL_DIR"

# ── Step 3: Clone repository ────────────────────────────────────

echo ""
echo -e "${BOLD}[3/5] Cloning ModuSnap...${RESET}"
if [ -d "$INSTALL_DIR/.git" ]; then
  warn "Directory already contains a git repo. Pulling latest..."
  git -C "$INSTALL_DIR" pull --ff-only
else
  git clone --progress https://github.com/MTheUnexpected-1/ModuSnap.git "$INSTALL_DIR"
fi
ok "Repository cloned"

echo ""
echo -e "${BOLD}[3.5/5] Cloning ModuSnap-Assets Registry...${RESET}"
ASSETS_DIR="$(dirname "$INSTALL_DIR")/ModuSnap-Assets"
if [ -d "$ASSETS_DIR/.git" ]; then
  warn "Registry already exists. Pulling latest..."
  git -C "$ASSETS_DIR" pull --ff-only
else
  git clone --progress https://github.com/MTheUnexpected-1/ModuSnap-Assets.git "$ASSETS_DIR"
fi
ok "Assets Registry cloned"

# ── Step 4: Install npm dependencies ────────────────────────────

echo ""
echo -e "${BOLD}[4/5] Installing npm dependencies...${RESET}"
cd "$INSTALL_DIR"
npm install
ok "Dependencies installed"

# ── Step 5: ComfyUI Backend ────────────────────────────────────

echo ""
echo -e "${BOLD}[5/5] ComfyUI Backend Setup${RESET}"
echo ""
echo "  Do you already have ComfyUI installed?"
echo "    1) Yes — I'll point to my existing installation"
echo "    2) No  — Install ComfyUI for me"
echo "    3) Skip — I'll set it up later"
echo ""
read -p "  Choice [1/2/3]: " COMFY_CHOICE

BACKEND_DIR=""

case "$COMFY_CHOICE" in
  1)
    read -p "  Path to ComfyUI: " BACKEND_DIR
    if [ ! -f "$BACKEND_DIR/main.py" ] || [ ! -f "$BACKEND_DIR/requirements.txt" ]; then
      fail "Invalid ComfyUI directory (missing main.py or requirements.txt)"
      warn "You can configure this later by setting MODUSNAP_BACKEND_DIR"
      BACKEND_DIR=""
    else
      ok "Valid ComfyUI found at: $BACKEND_DIR"
    fi
    ;;
  2)
    BACKEND_DIR="$(dirname "$INSTALL_DIR")/ComfyUI Backend"
    info "Cloning ComfyUI to: $BACKEND_DIR"
    git clone --depth 1 https://github.com/comfyanonymous/ComfyUI.git "$BACKEND_DIR"

    info "Creating Python virtual environment..."
    "$PYTHON_CMD" -m venv "$BACKEND_DIR/venv"

    VENV_PIP="$BACKEND_DIR/venv/bin/pip"

    info "Installing PyTorch..."
    OS="$(uname -s)"
    ARCH="$(uname -m)"
    if [ "$OS" = "Darwin" ] && [ "$ARCH" = "arm64" ]; then
      "$VENV_PIP" install --pre torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/nightly/cpu
    elif command -v nvidia-smi &>/dev/null; then
      "$VENV_PIP" install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128
    else
      "$VENV_PIP" install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
    fi

    info "Installing requirements..."
    "$VENV_PIP" install -r "$BACKEND_DIR/requirements.txt"
    ok "ComfyUI backend installed"
    ;;
  *)
    warn "Skipped. Set MODUSNAP_BACKEND_DIR later."
    ;;
esac

# ── Write .env ──────────────────────────────────────────────────

if [ -n "$BACKEND_DIR" ]; then
  cat > "$INSTALL_DIR/.env.local" <<EOF
# ModuSnap Configuration (auto-generated by installer)
MODUSNAP_BACKEND_DIR=$BACKEND_DIR
MODUSNAP_BACKEND_URL=http://localhost:8188
EOF
  ok "Configuration written to .env.local"
fi

# ── Done ─────────────────────────────────────────────────────────

echo ""
echo -e "${GREEN}${BOLD}╔══════════════════════════════════════════════════════╗${RESET}"
echo -e "${GREEN}${BOLD}║              Setup Complete! 🎉                     ║${RESET}"
echo -e "${GREEN}${BOLD}╚══════════════════════════════════════════════════════╝${RESET}"
echo ""
echo -e "  ModuSnap:    ${CYAN}$INSTALL_DIR${RESET}"
[ -n "$BACKEND_DIR" ] && echo -e "  Backend:     ${CYAN}$BACKEND_DIR${RESET}"
echo ""
echo -e "  ${BOLD}To start ModuSnap:${RESET}"
echo -e "    cd \"$INSTALL_DIR\" && npm run dev"
echo ""
echo -e "  Dashboard:   ${PURPLE}http://localhost:3000${RESET}"
echo -e "  ComfyUI:     ${PURPLE}http://localhost:3001${RESET}"
echo -e "  Backend:     ${PURPLE}http://localhost:8188${RESET}"
echo ""

read -p "  Launch now? [y/N]: " LAUNCH
if [[ "$LAUNCH" =~ ^[Yy]$ ]]; then
  cd "$INSTALL_DIR"
  npm run dev
fi
