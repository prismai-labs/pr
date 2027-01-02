# Contributing to the Prism AI web entry point

This repository contains a small Vite-built redirect to the canonical Prism AI browser preview. Product behavior, demo content, security controls, and release documentation belong in [Clearcut-Labs/Prism-Ai](https://github.com/Clearcut-Labs/Prism-Ai).

## Local checks

Requires Node.js 22 or newer.

```sh
npm install
npm run lint
npm run build
npm run preview
```

For changes to the entry page, verify that the redirect target is the canonical published browser demo and that the Pages base path remains `/pr/`.

## Source of truth

Do not make product changes in the retained `prism-repo/` snapshot. It is historical material and is not part of the current build. Make product changes in the canonical Prism AI repository and link to them here.

## Pull requests

Keep changes focused. Describe the user-visible effect, list exact checks and results, and mention any checks you could not run. Do not add secrets, tokens, personal data, or private content.

The repository has no root-level license file. Do not assume permission to reuse or redistribute its contents; ask the maintainers before proposing a license change.
