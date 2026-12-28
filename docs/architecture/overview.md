# Architecture

- `src/integrations`: A minimal structural boundary for Hooks and settings; no importing of Foundry classes or mutation of documents.
- `src/styles`: Uses an opt-in scope—`.cc-theme-active .vileborn.sheet.actor`—as defined in the CSS and template for the Vileborn 1.0.0 release.
- `gallery`: An isolated environment; excluded from the library build.
- `public`: Contains the manifest, language files, and future assets.
- `dist`: The generated output; never edit this manually.

Responsiveness is handled via container queries (rather than viewport-based queries). The 560px and 900px thresholds are experimental. Future versions must preserve native controls, focus states, permission handling, DOM order, and support for long-form text. Do not replace templates until integration contracts have been validated.
