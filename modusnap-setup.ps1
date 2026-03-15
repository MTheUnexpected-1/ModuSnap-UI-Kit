# ──────────────────────────────────────────────────────────────────
# ModuSnap Manual Setup (Windows Fallback)
# Use this if the GUI installer doesn't work on your system.
# Run in PowerShell: .\modusnap-setup.ps1
# ──────────────────────────────────────────────────────────────────

$ErrorActionPreference = "Stop"

function Write-Banner {
    Write-Host ""
    Write-Host "╔══════════════════════════════════════════════════════╗" -ForegroundColor Magenta
    Write-Host "║             ModuSnap Manual Setup                    ║" -ForegroundColor Magenta
    Write-Host "╚══════════════════════════════════════════════════════╝" -ForegroundColor Magenta
    Write-Host ""
}

function Write-Ok($msg)   { Write-Host "  ✓ $msg" -ForegroundColor Green }
function Write-Fail($msg) { Write-Host "  ✗ $msg" -ForegroundColor Red }
function Write-Info($msg) { Write-Host "  → $msg" -ForegroundColor Cyan }
function Write-Warn($msg) { Write-Host "  ⚠ $msg" -ForegroundColor Yellow }

Write-Banner

# ── Step 1: Check prerequisites ──────────────────────────────────

Write-Host "[1/5] Checking prerequisites..." -ForegroundColor White -NoNewline
Write-Host ""

$missing = @()

try { $gitVer = (git --version) -replace '.*?(\d+\.\d+[\.\d]*).*', '$1'; Write-Ok "Git $gitVer" }
catch { Write-Fail "Git not found"; $missing += "Git.Git" }

try { $nodeVer = (node -v).Trim(); Write-Ok "Node.js $nodeVer" }
catch { Write-Fail "Node.js not found"; $missing += "OpenJS.NodeJS.LTS" }

$pythonCmd = $null
try { python3 --version | Out-Null; $pythonCmd = "python3" }
catch {
    try { python --version | Out-Null; $pythonCmd = "python" }
    catch {}
}

if ($pythonCmd) {
    $pyVer = (& $pythonCmd --version 2>&1) -replace '.*?(\d+\.\d+[\.\d]*).*', '$1'
    Write-Ok "Python $pyVer"
} else {
    Write-Fail "Python 3 not found"
    $missing += "Python.Python.3.12"
}

if ($missing.Count -gt 0) {
    Write-Host ""
    Write-Warn "Missing tools detected. Attempting install via winget..."
    foreach ($pkg in $missing) {
        Write-Info "Installing $pkg..."
        winget install $pkg --accept-source-agreements --accept-package-agreements
    }
    Write-Host ""
    Write-Warn "Please restart this terminal after installation, then re-run this script."
    Read-Host "Press Enter to continue anyway, or Ctrl+C to restart first"
}

# ── Step 2: Choose install directory ─────────────────────────────

Write-Host ""
Write-Host "[2/5] Choose install location" -ForegroundColor White
$defaultDir = Join-Path $env:USERPROFILE "ModuSnap"
Write-Host "  Default: $defaultDir" -ForegroundColor Cyan
$installDir = Read-Host "  Install path (press Enter for default)"
if ([string]::IsNullOrWhiteSpace($installDir)) { $installDir = $defaultDir }
Write-Info "Installing to: $installDir"

# ── Step 3: Clone repository ────────────────────────────────────

Write-Host ""
Write-Host "[3/5] Cloning ModuSnap..." -ForegroundColor White
if (Test-Path (Join-Path $installDir ".git")) {
    Write-Warn "Directory already contains a git repo. Pulling latest..."
    git -C $installDir pull --ff-only
} else {
    git clone --progress https://github.com/MTheUnexpected-1/ModuSnap.git $installDir
}
Write-Ok "Repository cloned"

# ── Step 4: Install npm dependencies ────────────────────────────

Write-Host ""
Write-Host "[4/5] Installing npm dependencies..." -ForegroundColor White
Push-Location $installDir
npm install
Pop-Location
Write-Ok "Dependencies installed"

# ── Step 5: ComfyUI Backend ────────────────────────────────────

Write-Host ""
Write-Host "[5/5] ComfyUI Backend Setup" -ForegroundColor White
Write-Host ""
Write-Host "  Do you already have ComfyUI installed?"
Write-Host "    1) Yes — I'll point to my existing installation"
Write-Host "    2) No  — Install ComfyUI for me"
Write-Host "    3) Skip — I'll set it up later"
Write-Host ""
$comfyChoice = Read-Host "  Choice [1/2/3]"

$backendDir = ""

switch ($comfyChoice) {
    "1" {
        $backendDir = Read-Host "  Path to ComfyUI"
        if (-not (Test-Path (Join-Path $backendDir "main.py")) -or -not (Test-Path (Join-Path $backendDir "requirements.txt"))) {
            Write-Fail "Invalid ComfyUI directory"
            Write-Warn "Configure later by setting MODUSNAP_BACKEND_DIR"
            $backendDir = ""
        } else {
            Write-Ok "Valid ComfyUI found"
        }
    }
    "2" {
        $backendDir = Join-Path (Split-Path $installDir) "ComfyUI Backend"
        Write-Info "Cloning ComfyUI to: $backendDir"
        git clone --depth 1 https://github.com/comfyanonymous/ComfyUI.git $backendDir

        Write-Info "Creating Python virtual environment..."
        & $pythonCmd -m venv (Join-Path $backendDir "venv")

        $venvPip = Join-Path $backendDir "venv\Scripts\pip.exe"

        Write-Info "Installing PyTorch (CUDA)..."
        & $venvPip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128

        Write-Info "Installing requirements..."
        & $venvPip install -r (Join-Path $backendDir "requirements.txt")

        Write-Ok "ComfyUI backend installed"
    }
    default {
        Write-Warn "Skipped. Set MODUSNAP_BACKEND_DIR later."
    }
}

# ── Write .env ──────────────────────────────────────────────────

if ($backendDir) {
    $envContent = @"
# ModuSnap Configuration (auto-generated by installer)
MODUSNAP_BACKEND_DIR=$backendDir
MODUSNAP_BACKEND_URL=http://localhost:8188
"@
    $envContent | Set-Content (Join-Path $installDir ".env.local") -Encoding UTF8
    Write-Ok "Configuration written to .env.local"
}

# ── Done ─────────────────────────────────────────────────────────

Write-Host ""
Write-Host "╔══════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║              Setup Complete! 🎉                     ║" -ForegroundColor Green
Write-Host "╚══════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "  ModuSnap:    $installDir" -ForegroundColor Cyan
if ($backendDir) { Write-Host "  Backend:     $backendDir" -ForegroundColor Cyan }
Write-Host ""
Write-Host "  To start ModuSnap:" -ForegroundColor White
Write-Host "    cd `"$installDir`" ; npm run dev"
Write-Host ""
Write-Host "  Dashboard:   http://localhost:3000" -ForegroundColor Magenta
Write-Host "  ComfyUI:     http://localhost:3001" -ForegroundColor Magenta
Write-Host "  Backend:     http://localhost:8188" -ForegroundColor Magenta
Write-Host ""

$launch = Read-Host "  Launch now? [y/N]"
if ($launch -match "^[Yy]$") {
    Push-Location $installDir
    npm run dev
}
