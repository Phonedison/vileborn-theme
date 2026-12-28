# Mechanical components (0.4.0)

`src/components/mechanics.ts` renders a section from caller-provided rows using the shared primitives. Each row carries an opaque identifier, localized label, optional detail/value, marked state, disabled state and optional action. The caller supplies an editable flag and an intent handler. No rules or actor updates are implemented by this module. Labels are supplied by the caller (the laboratory is in English, the future Foundry adapter must use the system's localization). `DICE` lists displayable dice, not legal approach values; permissions and valid values come from the system.

The gallery covers approaches/dice, personality, training, conditions, wounds, out of play, heritage marks, gifts, abilities, impulse, motivations, bonds, resources and three acts. Independent mark toggles are visual specimens, not a simulation of progression, wound limits or power spending. Read-only mode disables every actionable row without clearing the specimen state. Clicking non-toggle actions only reports an intent. The base character sheet remains unchanged by the new components. No legacy art is included.

## Verification

Run `npm run tokens`, `npm run check`, `npm run build`, and `npm run gallery`. In both themes, test 320, 560, 900 and 1200 px, keyboard focus, long labels, marked/unmarked states, disabled gifts, read-only mode, and that toggles survive resizing/theme changes. No horizontal overflow should occur. Real Foundry integration, authoritative commands and permissions belong to 0.5.0.
