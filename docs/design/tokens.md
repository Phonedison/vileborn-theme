# Foundations 0.2.0 — Editorial Gothic UI

`src/foundations/tokens.json` is the source of truth. Run `npm run tokens` to generate SCSS and `npm run check` to verify synchronization. CSS custom properties use the `--cc-` namespace and are scoped to the opted-in Vileborn sheet and the gallery. Noctis (dark) and Scriptorium (light) share the same semantic tokens. The gallery can switch themes; Foundry follows native light-theme classes where present, without a dedicated theme selector yet.

The approved palette is preserved; semantic success, warning, information and functional border colors are added for contrast. Decorative borders are not sufficient as the sole control indicator. Typography uses local fallbacks; no WOFF2 files or external fonts are included. Spacing: 0/4/8/12/16/24/32/48 px. Gallery controls demonstrate focus, tabular numbers and reduced motion; they do not execute game rules.

The next version implements primitives. No document, permission or rule changes are introduced.
