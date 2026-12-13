# @porcelana/ui

## 0.2.4

### Patch Changes

- [#34](https://github.com/pierrejochem/porcelana/pull/34) [`943c7b8`](https://github.com/pierrejochem/porcelana/commit/943c7b8675923c8ad4c0ebb7565a03c87454d538) Thanks [@dependabot](https://github.com/apps/dependabot)! - Require `radix-ui` ^1.8.3.

## 0.2.3

### Patch Changes

- [#32](https://github.com/pierrejochem/porcelana/pull/32) [`8806312`](https://github.com/pierrejochem/porcelana/commit/880631221017e1ed51c45c213213d376597a4f6b) Thanks [@pierrejochem](https://github.com/pierrejochem)! - Security maintenance: pin transitive dev dependency `cross-spawn` to `^7.1.0` (GHSA command injection on Windows when spawning batch files). No runtime changes.
- Updated dependencies [[`8806312`](https://github.com/pierrejochem/porcelana/commit/880631221017e1ed51c45c213213d376597a4f6b)]:
  - @porcelana/icons@0.2.3

## 0.2.2

### Patch Changes

- [#28](https://github.com/pierrejochem/porcelana/pull/28) [`0b3e5ca`](https://github.com/pierrejochem/porcelana/commit/0b3e5ca6c5d2f4d5a077691e01a16eee2e37c0ce) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump react-day-picker from 9.14.0 to 10.0.2.

## 0.2.1

### Patch Changes

- [#15](https://github.com/pierrejochem/porcelana/pull/15) [`8c6355c`](https://github.com/pierrejochem/porcelana/commit/8c6355c7d0cf27a6ab11c71d1d250263d5e9b997) Thanks [@dependabot](https://github.com/apps/dependabot)! - Controllable components no longer write a ref during render when syncing `onChange`.

## 0.2.0

### Minor Changes

- [`0c80849`](https://github.com/pierrejochem/porcelana/commit/0c80849b0ed022adf77688d70d9fcec18983f53e) Thanks [@pierrejochem](https://github.com/pierrejochem)! - New white surface for apps on pure white pages: `<ThemeProvider surface="white">` (or `data-surface="white"` on any element). Raised elements get a hairline edge and a soft drop shadow instead of neumorphic highlights, recessed elements become light grey wells, and off switches and unchecked boxes keep a visible edge. Applies to the light theme. Adds the `useSurface()` hook and the `SurfaceName` type.

## 0.1.2

### Patch Changes

- [`699979c`](https://github.com/pierrejochem/porcelana/commit/699979c6c83ca9df0155dc470e81c7b7904978b6) Thanks [@pierrejochem](https://github.com/pierrejochem)! - - `SelectTrigger` now picks up the label, description and error from a surrounding `Field`. Before, a Select inside a Field had no accessible name.
  - `Calendar` day buttons are named starting with their visible number ("23 November 2026, Monday"), so voice-control users can say what they see.
  - `Breadcrumb` items without `href` render as plain text instead of looking like the current page.
  - Every prop now has a doc comment, so editors show descriptions on hover.

## 0.1.1

### Patch Changes

- [`a1a163b`](https://github.com/pierrejochem/porcelana/commit/a1a163bf474161caaa959df45a3f294f18c6f174) Thanks [@pierrejochem](https://github.com/pierrejochem)! - Publish through npm trusted publishing (OIDC) with provenance. No code changes.

- Updated dependencies [[`a1a163b`](https://github.com/pierrejochem/porcelana/commit/a1a163bf474161caaa959df45a3f294f18c6f174)]:
  - @porcelana/icons@0.1.1

## 0.1.0

### Minor Changes

- [`15de667`](https://github.com/pierrejochem/porcelana/commit/15de667c5503c80293aa354f2363b45c95018449) Thanks [@pierrejochem](https://github.com/pierrejochem)! - Initial release: tactile Radix-based components, light/night themes, mobile sheets, and the 48-glyph icon set.

### Patch Changes

- Updated dependencies [[`15de667`](https://github.com/pierrejochem/porcelana/commit/15de667c5503c80293aa354f2363b45c95018449)]:
  - @porcelana/icons@0.1.0
