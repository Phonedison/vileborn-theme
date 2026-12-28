# Vileborn Theme — Codex Crepuscular 0.5.1

Editorial Gothic UI. Targeting Vileborn System 1.0.0 and Foundry 14.371.

## Development

Node 22.12+ (Node 24 recommended). Run `npm install`, `npm run check`, `npm run build`, and `npm run gallery`. The gallery is available at http://127.0.0.1:5173/gallery/ (the port may vary; check your terminal).

## Installation

After building, link the `dist` folder to `Data/modules/vileborn-theme`. Activate the module within a Vileborn world. In the module settings, enable "Editorial Gothic UI" (a local option, disabled by default). This version reorganizes the native character sheet on render. Close and reopen the sheet after enabling. Disable the setting to restore the original structure.

## Scope

Does not alter documents, rolls, permissions, or rules. Does not include legacy artwork. Includes an independent gallery with dummy data and a width/theme selector. No dependencies on content modules.

## Validation

Static testing and type-checking are performed; actual execution in Foundry and the Vite build process require local verification. The existing `package-lock.json` is preserved; use `npm ci` for reproducible installation.

## Design tokens

Edit `src/foundations/tokens.json`, run `npm run tokens` and `npm run check`. See `docs/design/tokens.md`. The gallery includes token swatches, typography, spacing and interaction states.

## Primitives (0.3.0)

See [component contracts](docs/design/primitives.md). The gallery demonstrates local state only.

## Mechanical components (0.4.0)

See [presentation contract](docs/design/mechanics.md). The new gallery section demonstrates intents and read-only states, without replacing the Foundry sheet.

## Character sheet (0.5.1)

See [integration contract](docs/design/character-sheet.md). Native actions and forms are retained.
