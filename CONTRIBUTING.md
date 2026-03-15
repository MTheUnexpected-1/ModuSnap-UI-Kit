# Contributing to ModuSnap

First off, thank you for considering contributing to ModuSnap! It's people like you that make ModuSnap such a great tool for the community.

## 1. Where do I go from here?

If you've noticed a bug or have a feature request, please open an issue in the internal issue tracker. Ensure you include:
- A clear description of the issue or feature.
- Steps to reproduce (if applicable).
- Environment details (OS, ModuSnap version, etc.).

## 2. Setting up your environment

ModuSnap is a monorepo managed with Turborepo and npm workspaces.
To get started:
1. Clone the repository.
2. Run `npm install` in the root folder.
3. Use `npm run dev` to start the frontend application.

## 3. Pull Request Process

1. Ensure any changes align with our `ui_components` and `game_architecture_patterns` Knowledge Items.
2. Run `npm run lint` and `npm run check-types` before submitting.
3. Update the `CHANGELOG.md` file with notes on your changes.
4. If your PR introduces new open-source dependencies, ensure they are compatible and update `docs/legal/OSS_COMPLIANCE.md` and `NOTICE`.
5. Request review from a team member.

## 4. Code of Conduct

Please follow standard professional conduct. Be respectful, constructive, and inclusive.
