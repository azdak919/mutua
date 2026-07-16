# Mutua Design System 1.0.0

Canonical static design-system source for the Mutua Hub.

- `mutua-tokens.css`: versioned visual and accessibility tokens
- `mutua.css`: components and the Public/Technical shells
- `mutua.js`: navigation, light/dark theme, basic locale handling and safe JSON loading

Studio consumes a generated projection produced by Mutua Forge. The projection
must keep the source version and checksum; it is not edited manually.

The system uses local system fonts and has no framework or remote-font runtime
dependency. Source files are MPL-2.0.

## Primitives

- navigation: `.m-topnav`, `.m-nav`, `.m-side-nav`, `.m-skip-link`;
- actions and forms: `.m-button`, `.m-field`, `.m-input`, `.m-select`, `.m-filter-bar`;
- trust and status: `.m-alert`, `.m-badge`, grade/readiness classes, `.m-summary-list`;
- content: `.m-hero`, `.m-section`, `.m-card`, `.m-grid`, `.m-empty`, `.m-loading`;
- data: `.m-metrics`, `.m-country`, `.m-place`, `.m-table-wrap`;
- shells: public `.m-main`, Studio projection plus local `.studio-workspace`, and technical `.m-tech-layout`.

Every interactive control uses native HTML first. Scrollable tables require a
keyboard-focusable labelled region. Status meaning is always written in text,
never encoded by colour alone.
