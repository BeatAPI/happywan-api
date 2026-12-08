# Changelog

All notable changes to **BeatAPI/happywan-api** are documented in this file.

## [1.1.0] - 2026-12-08

### Added
- Custom vector hero banner (`assets/banner.svg`) and model-specific production Prompt & Workflow Cookbook.
- Community standards suite (`CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`).
- Strictly typed zero-dependency `typescript/client.ts` and production `examples/webhook_handler.mjs` callback receiver.

## [1.0.0] - 2026-12-08

### Added
- Initial release integrating **HappyWan / Black Falcon** (default live BeatAPI route `happywan`) against `POST https://api.beatapi.io/v1/videos/tasks`, `GET /v1/tasks/{task_id}`, and `POST /v1/files`.
- Automated GitHub Actions CI (`.github/workflows/ci.yml`) validating build and test suite on every push.
