const fs = require('node:fs');
const path = require('node:path');

const cwd = path.resolve(process.cwd(), 'apps/ModuSnap-ComfyUI-Manager');
console.log("CWD:", cwd);

function resolveWorkspaceRoot() {
  const candidates = [
    cwd,
    path.resolve(cwd, '..', '..'),
    path.resolve(cwd, '..', '..', '..'),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, 'start-backend.sh'))) {
      return candidate;
    }
  }

  return path.resolve(cwd, '..', '..');
}

const root = resolveWorkspaceRoot();
console.log("Root:", root);

const p1 = path.resolve(root, '..', 'ModuSnap-ComfyUI-Backend');
console.log("Checking:", p1);

const markers = ['main.py', 'requirements.txt'];
const isValid = markers.every(m => fs.existsSync(path.join(p1, m)));
console.log("Is valid?", isValid);
