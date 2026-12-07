# Prism AI Web Workspace (`pr`)

**Interactive browser workspace and research/writing demo for Prism AI.**

Built with React, TypeScript, and Vite, and published on GitHub Pages at [prismai-labs.github.io/pr](https://prismai-labs.github.io/pr/).

[Live Demo](https://prismai-labs.github.io/pr/) · [Main Prism AI Repo](https://github.com/prismai-labs/Prism-Ai) · [Prism AI Docs](https://github.com/prismai-labs/prism-docs)

---

## Overview

`prismai-labs/pr` provides a browser-accessible research and writing workspace interface for Prism AI. It lets you explore the web workspace UI locally or view the hosted GitHub Pages build without installing the full desktop stack.

## Key Features

- **Fast Vite + React Setup:** Instant hot module replacement during local development and TypeScript type checking (`npm run lint`).
- **GitHub Pages Ready:** Configured for static/web deployment at `https://prismai-labs.github.io/pr/`.
- **Ecosystem Connected:** Pairs alongside [Prism AI](https://github.com/prismai-labs/Prism-Ai), [Prism Zero](https://github.com/prismai-labs/prism-zero), and [Prism Git Panic](https://github.com/prismai-labs/prism-git-panic).

## Quick Start

```bash
git clone https://github.com/prismai-labs/pr.git
cd pr
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port `3000` |
| `npm run build` | Build production assets with Vite |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Remove build artifacts (`dist`, `server.js`) |

## Project Status

Active web workspace and demo build under **Prism AI Labs**. For full Windows desktop workflows, Markdown/LaTeX tooling, and local Ollama guides, see [prismai-labs/Prism-Ai](https://github.com/prismai-labs/Prism-Ai).
