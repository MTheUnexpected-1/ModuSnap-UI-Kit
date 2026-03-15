# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres loosely to Semantic Versioning as it progresses through beta.

## [Unreleased]

### Added
- **License and Commercial Enforcement Gates**: Implementing schemas and rules for `NodeLicensePolicy` and `TierEnforcementRule` in the Node Manager.
- **Governance Documentation**: Initial creation of `LICENSE`, `NOTICE`, `CONTRIBUTING.md`, `OSS_COMPLIANCE.md`, and this changelog.
- **Node Policy UI**: Manager UI now accurately displays policy limits and provides remediation URLs when installations are blocked by license tier mismatch.

### Changed
- Centralized ComfyUI backend directory lookup.
- Enhanced robustness of backend startup and teardown scripts.

## [0.1.0] - 2026-02-20
### Added
- Initial ModuSnap Core setup.
- Dual-app structure (Frontend + Manager API).
- Advanced smart installer with dependency graph resolution.
- Turborepo configuration.
