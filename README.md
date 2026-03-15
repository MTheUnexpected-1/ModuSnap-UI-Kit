# ModuSnap

ModuSnap is the local-first execution and integration workspace for ComfyUI-driven workflows, node-pack operations, diagnostics, and phase-governed delivery.

This repository is the implementation hub for:
- graph editing and prompt execution
- manager-backed node-pack lifecycle operations
- diagnostics and automated recovery flows
- documentation-governed phased delivery with evidence tracking

## Current Status (2026-02-24)

Implementation tracking currently runs through **Phase 54** in `docs/implementation/PHASED_TASKS.md`.

Latest documentation/process milestone:
- **Phase 54**: public website front page on `localhost:3000`, role/permission-gated `/overview`, temporary role login route, and new contact/discussions/forums/footer shell pages.

High-level implementation baseline already shipped across earlier phases:
- resilient `/api/object_info` startup fetch behavior
- manager catalog/search/install/update/uninstall flow in UI
- compatibility-aware preflight states (`installable`, `warning`, `blocked`)
- diagnostics-first operations with actionable fix routes
- compatibility set snapshots and dependency lock workflows
- backend-driven panels (console/models/workflows/templates)
- hardware telemetry and settings ownership split

## Repository Layout

### Apps
- `apps/ModuSnap-ComfyUI-Frontend`
  - Comfy canvas UI, node picker behavior, node manager UX, and app-routed backend adapters
- `apps/ModuSnap-Website`
  - Website shell, dashboard, and product surface on port 3000

### Backend Runtime
- `ComfyUI Backend` (external/plug-in dependency)
  - Runtime process integration, manager bridging, and diagnostics behavior
  - Not required to be committed inside this repo

### Tooling
- `scripts`
  - Local orchestration scripts (dev-up, backend launch wrappers, cleanup helpers)

### Documentation
- `docs/implementation`
  - phase tracker, template, and repo ownership mapping
- `docs/implementation/phases`
  - one file per phase prompt (phase-level implementation log)
- `docs/public`
  - operator walkthrough + screenshot standards
- `docs/public/screenshots`
  - screenshot evidence files and artifact audit

## Local Development

Install and run:

```bash
npm install
npm run dev
```

Expected local endpoints:
- `http://localhost:3000` -> `apps/ModuSnap-Website`
- `http://localhost:3001` -> `apps/ModuSnap-ComfyUI-Frontend`
- `http://localhost:8188` -> ComfyUI backend (`MODUSNAP_BACKEND_URL`, default shown)

Backend directory resolution order:
1. `MODUSNAP_BACKEND_DIR` (explicit override)
2. `../ComfyUI Backend` (preferred)
3. `./ComfyUI Backend`
4. `../../ComfyUI Backend`

Valid backend directory must include `main.py` and `requirements.txt`.

Quick setup:

```bash
export MODUSNAP_BACKEND_DIR=/path/to/ComfyUI\ Backend
export MODUSNAP_BACKEND_URL=http://localhost:8188
```

## Architecture + Ownership Source of Truth

### Vision and architecture
- `docs/architecture/Modusnap_Vision_and_Architecture.md`

### Repo ownership boundaries
- `docs/implementation/REPO_MAP.md`

Current repo boundaries:
- `ModuSnap` (this repo)
  - UI behavior, runtime integration, orchestration, and docs in this monorepo
- `ComfyUI Backend` (separate backend folder in workspace)
  - ComfyUI backend runtime and manager runtime behavior
- `ModuSnap-Engine-Detector` (separate repo in workspace)
  - trust/capability protocol and bridge runtime behavior
- `tmp/ModuSnap-ComfyUI-Manager` (separate repo in workspace)
  - custom manager internals and manager-specific backend extensions

## Licensing and Commercial Policy

ModuSnap operates a multi-tier proprietary commercial model. The core platform enforces strict licensing policies around node installations and operations:
- **Commercial Nodes**: Restricted to paid (`pro`/`enterprise`) tiers.
- **Open / Non-Commercial Nodes**: Available to all tiers.
- **Attribution & Compliance**: For detailed open-source compliance handling (including our structural separation from the GPLv3 ComfyUI runtime) see [docs/legal/OSS_COMPLIANCE.md](docs/legal/OSS_COMPLIANCE.md).
- **Usage Rights**: See `LICENSE` for proprietary application terms and `NOTICE` for required open-source attributions.

*Note: The platform is provided as a commercial tool. Internal policies do not constitute legal advice for downstream user deployments.*

## Phase Workflow Policy

This repository follows strict prompt-to-phase governance.

For every implementation prompt:
1. Create a new phase entry in `docs/implementation/PHASED_TASKS.md`.
2. Create/update a per-phase log in `docs/implementation/phases/`.
3. Record implementation files changed, tasks, acceptance checks, and evidence placeholders.
4. Update `README.md` status and relevant documentation pointers.
5. Push prompt changes to GitHub at end of prompt.

Template:
- `docs/implementation/PHASE_TEMPLATE.md`

## Screenshots and Walkthrough: Exact Locations

Use these exact paths:
- **Screenshot files**: `docs/public/screenshots/`
- **Public walkthrough narrative**: `docs/public/WALKTHROUGH.md`
- **Phase-specific screenshot/upload refs**: each `docs/implementation/phases/PHASE_<N>_*.md`
- **Cross-phase artifact backlog**: `docs/public/screenshots/PHASE_ARTIFACT_AUDIT.md`
- **Screenshot standards**: `docs/public/screenshots/README.md`

## Artifact Backlog Visibility

A consolidated backlog for missing screenshot/walkthrough evidence across **Phases 1-30** now exists at:
- `docs/public/screenshots/PHASE_ARTIFACT_AUDIT.md`

Current baseline image assets already present:
- `docs/public/screenshots/comfy-editor-home.png`
- `docs/public/screenshots/comfy-editor-home-full.png`

## Documentation Index

### Implementation docs
- `docs/implementation/PHASED_TASKS.md`
- `docs/implementation/PHASE_TEMPLATE.md`
- `docs/implementation/REPO_MAP.md`
- `docs/implementation/phases/`

### Public operator docs
- `docs/public/WALKTHROUGH.md`
- `docs/public/screenshots/README.md`
- `docs/public/screenshots/PHASE_ARTIFACT_AUDIT.md`

### Private docs
- `docs/private/README_PRIVATE.md`
- `docs/private/WALKTHROUGH_PRIVATE.md`

### Architecture docs
- `docs/architecture/Modusnap_Vision_and_Architecture.md`

## Related Repositories

- Core monorepo: `https://github.com/MTheUnexpected-1/ModuSnap`
- Local bridge: `https://github.com/MTheUnexpected-1/ModuSnap-Engine-Detector`
- Custom manager: `https://github.com/MTheUnexpected-1/ModuSnap-ComfyUI-Manager`

## Operating Commitments in This Repo

- Preserve current design direction; adapt rather than redesign.
- Apply high-end coding discipline with verification for touched areas.
- Keep repo ownership boundaries explicit using `docs/implementation/REPO_MAP.md`.
- Keep implementation aligned with `docs/architecture/Modusnap_Vision_and_Architecture.md`.
- Keep screenshot and walkthrough evidence policy enforced per phase.

## Migration Naming Note

Canonical naming migration (old -> new):
- `modusnap-core` (repo) -> `ModuSnap` (repo)
- `apps/ModuSnap-Core` -> `apps/ModuSnap-Website`
- `backend-comfyui` -> `ComfyUI Backend`
- `local-bridge` -> `ModuSnap-Engine-Detector`
- `ComfyUI-Modusnap-Custom-Manager` -> `ModuSnap-ComfyUI-Manager`
- `ComfyUI-Modusnap-Compatibility-Node` -> `ModuSnap-Compatibility-Node`

Compatibility window policy:
- Runtime path resolvers prefer canonical names.
- Legacy backend paths remain supported temporarily as fallback and are labeled as legacy.
- Legacy references are retained only where needed for historical logs/proof records.

## Current Status Update (2026-02-23)

Phase 51 execution has started with Core OS control-plane foundation work:
- Added core runtime APIs (`/api/runtime/status`, `/api/runtime/restart`, `/api/runtime/logs`, `/api/studio/health`, `/api/settings`).
- Replaced mock export contract with truthful local-preview/`501` behavior.
- Converted `apps/ModuSnap-Website` landing into operational health/actions dashboard.
- Added routed pages for runtime details, settings, and studio launch.

Phase 51 tracker:
- `docs/implementation/phases/PHASE_51_MASTER_PLAN_KICKOFF_AND_CORE_OS_CONTROL_PLANE.md`

Phase 52 tracker:
- `docs/implementation/phases/PHASE_52_MULTI_REPO_BASELINE_AND_TRUTH_ALIGNMENT.md`

Phase 53 tracker:
- `docs/implementation/phases/PHASE_53_CORE_TOP_LEVEL_NAV_STRUCTURE.md`

Phase 54 tracker:
- `docs/implementation/phases/PHASE_54_PUBLIC_FRONT_PAGE_AND_ROLE_GATED_OVERVIEW.md`

Current-state matrix:
- `docs/implementation/CURRENT_STATE.md`
- `docs/implementation/MULTI_REPO_SYNC_LEDGER.md`

Phase 55 tracker (Completed):
- `docs/implementation/phases/PHASE_55_FRONTEND_UI_REDESIGN.md`
  - Overhauled Core landing and settings pages with modern glowing tech website aesthetics.
  - Redesigned ComfyUI modals (Nodes Manager, Workflows, Templates, Shortcuts, Console) with glowing premium effects while retaining ComfyUI structure.
  - Revamped ModuSnap Pentester UI with rich purple/cyan themes and improved tables/panels.
