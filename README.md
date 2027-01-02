# Prism AI Web Workspace Entry Point

This repository provides a small React, TypeScript, and Vite entry point for the canonical [Prism AI browser preview](https://clearcut-labs.github.io/Prism-Ai/browser-demo.html).

The browser experience is maintained in [Clearcut-Labs/Prism-Ai](https://github.com/Clearcut-Labs/Prism-Ai). This repository redirects visitors to that single canonical deployment rather than maintaining a second product implementation.

## Current status

- **Purpose:** redirect and GitHub Pages entry point.
- **Canonical browser experience:** [Prism AI browser demo](https://clearcut-labs.github.io/Prism-Ai/browser-demo.html).
- **Windows product:** maintained and released separately in [Prism-Ai](https://github.com/Clearcut-Labs/Prism-Ai).
- **The `prism-repo/` directory:** retained as an earlier bundled snapshot. It is not the source of truth and is not included in the current Vite redirect build. Do not edit it as a product change; update the canonical Prism AI repository instead.
- **License:** this repository has no root-level license. Public visibility does not grant permission to reuse its contents. A repository-wide license decision is still required.

## Local development

Requires Node.js 22 or newer.

```bash
git clone https://github.com/Clearcut-Labs/pr.git
cd pr
npm install
npm run dev
```

Open `http://127.0.0.1:3000/pr/`. The page redirects to the canonical browser preview. The Vite development server binds to loopback rather than exposing itself to the local network.

## Checks and production build

```bash
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/` with the GitHub Pages base path `/pr/`. GitHub Actions builds the site and deploys the artifact to Pages. Pull requests run the build checks but do not deploy.

## Architecture

```text
pr/
├── src/                     # Small React redirect and fallback page
├── index.html               # Canonical redirect metadata and Vite entry
├── vite.config.ts           # Vite configuration for /pr/
├── .github/workflows/       # Pages build, validation, and deployment
└── prism-repo/              # Retained historical snapshot; not built or served
```

## Related documentation

- [Prism AI README](https://github.com/Clearcut-Labs/Prism-Ai)
- [Prism AI browser guide](https://github.com/Clearcut-Labs/Prism-Ai/blob/Main/docs/browser-demo.md)
- [Clearcut Labs contribution guide](https://github.com/Clearcut-Labs/.github/blob/main/CONTRIBUTING.md)
- [Clearcut Labs security policy](https://github.com/Clearcut-Labs/.github/blob/main/SECURITY.md)

This repository does not provide a separate AI backend, hosted account system, or independent browser implementation.
