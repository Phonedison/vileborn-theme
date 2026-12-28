# Primitive contracts

All classes are opt-in inside `.cc-preview` or the enabled Vileborn actor sheet body. They consume the existing `--cc-*` tokens. No game rule, persistence or actor permission is implemented by these controls.

| Class                              | Contract                                                                                                    |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| cc-button                          | Native button, type=button for non-submit actions; data-variant primary, quiet, danger or default secondary |
| cc-input / cc-select / cc-textarea | Native labelled fields; readonly where applicable; disabled; aria-invalid and described error text          |
| cc-check                           | Label wrapping native checkbox                                                                              |
| cc-marker                          | Native button with aria-pressed, optional data-tone danger or darkness                                      |
| cc-tag / cc-status                 | Noninteractive text; status tone plus visible text                                                          |
| cc-panel / cc-panel-title          | Semantic section and heading                                                                                |
| cc-grid / cc-stack / cc-cluster    | Responsive wrapping layout utilities                                                                        |
| cc-tablist / cc-tab / cc-tabpanel  | ARIA tabs with unique IDs, aria-controls/labelledby and roving tabindex                                     |
| cc-divider                         | Native hr                                                                                                   |

`bindMarkers` and `bindTabs` are optional DOM helpers returning cleanup callbacks. Marker toggling is local only; do not bind it to live game controls without a permission-aware system adapter. Tabs use automatic activation, Left/Right/Home/End and skip disabled tabs. The production entry does not bind gallery interactions.

## Manual acceptance

Run npm run gallery. Check dark/light at 320, 560, 900 and 1200 px (limited by viewport). Verify controls wrap without horizontal overflow; test focus, tab keys, arrow navigation, disabled/read-only controls, invalid field feedback, and marker states. Check that resizing/theme switching preserves field values. Run npm run check and npm run build before Foundry testing. No artwork or fonts bundled in this release.
