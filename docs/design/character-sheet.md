# Responsive character sheet (0.5.1)

The module is opt-in per client. It uses the Foundry v14 `renderApplicationV2` hook and the native Vileborn 1.0.0 character template, not a replacement actor sheet or a separate rules engine. Native elements are moved, not cloned or re-rendered. Their form names, disabled state, action attributes and nested command groups are retained. Unrecognized structures are left untouched. The module does not change actor data or issue commands.

## Layout

- Header: native portrait, name, character creation and in/out-of-play status.
- Approaches: always visible; 6 columns from 1080px of container content, 3 below that, 2 below 520px.
- Status summary: native rendered wound heading, condition count and heritage/gift marks, visible across tabs. Recomputed on native render; no independent state for game data.
- Overview: health, conditions, personality, training, identity, background and embedded items. Two columns from 720px, one below.
- Powers: native heritage, impulse, abilities and gifts.
- Bonds: native bonds, motivations and resources.
- Progression: native progression grants, history and reverie/dependency.
- Local window state: selected tab and Noctis/Scriptorium choice persist across native renders of the same application instance. No world settings or documents are written by these controls.

The existing form is retained. Tabs hide panels but do not disable their native controls, so named fields remain part of the same form. Do not move buttons out of their command groups. No synthetic roll calls are issued. The preview uses the same composition function with mock markup.

## Compact controls (0.5.1)

Navigation is placed before the approaches so tabs are reachable without scrolling past six cards. Native test, reaction, dark test, heritage exploration and apply buttons retain their original DOM nodes and command attributes; temporary icon markers, accessible names and titles are restored on unmount. The text label remains in the DOM, with a visible hover/focus description. Unknown actions retain text. Icons are provisional CSS masks, not final artwork.

## Validation

Run `npm run tokens`, `npm run check`, `npm run build`, and `npm run gallery`. Open `gallery/character.html` from the gallery. Test at 320/520/720/1080/1200px. On Foundry, activate the module and enable its client setting, then close/reopen the character sheet. Verify player and GM access, native rolls, character creation, all command groups, identity submission, item operations, progression and out-of-play restrictions. Disable the setting to restore the native layout; re-enable and reopen to reapply. Test multiple actors and repeated renders. Noctis/Scriptorium is an explicit per-window override of native theme colors. The window frame remains controlled by Foundry.

Known limits: no final artwork, no replacement mechanical renderer in production, no custom roll dialog or chat yet. The layout relies on the 1.0.0 template structure and is intentionally conservative. Third-party sheet alterations may fall back to the native layout.
