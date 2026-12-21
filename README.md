# PulseBoard

[![CI](https://github.com/jbooz/pulseboard/actions/workflows/ci.yml/badge.svg)](https://github.com/jbooz/pulseboard/actions/workflows/ci.yml/badge.svg)
[![Security](https://github.com/jbooz/pulseboard/actions/workflows/security.yml/badge.svg)](https://github.com/jbooz/pulseboard/actions/workflows/security.yml/badge.svg)

PulseBoard is a lightweight service-status and incident API/dashboard built for CS 471 (Software Engineering) to demonstrate repository workflow, CI/CD, containerization, security scanning, i18n, structured logging, and architecture documentation.

- **Live URL:** `<live-url>` (update after deployment)
- **Architecture:** [docs/architecture.md](docs/architecture.md)

## Features & Endpoints
- `GET /` — Responsive status page with `role="status"` accessibility markup and locale support (`?lang=en|es`).
- `GET /health?lang=en|es` — Localized JSON health check.
- `POST /api/services` — Upsert service health (`{ "name": "api", "healthy": true }`) with structured JSON logs.
- `GET /api/boom` — Simulated unhandled error route to verify error middleware/alert hooks.

## Local Setup (VS Code / Node.js)
1. Copy `.env.sample` to `.env` and fill in any optional values (never commit `.env`).
2. Install dependencies:
   ```bash
   npm install

## Demo Notes
- This project is a WIP