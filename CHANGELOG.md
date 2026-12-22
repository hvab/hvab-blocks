# Changelog

All notable changes to `hvab-blocks` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

The public API consists of `hb-*` block classes, public `--hb-*` system and component tokens, and documented state attributes. Private `--_<block>-*` tokens are implementation details.

## [Unreleased]

## [0.6.0] - 2026-12-22

### Added

- List items with wrapping text, independent selection and highlight, size overrides and reserved checkmarks. File commands and overflow tabs use the same rows.
- Responsive definition lists with live file properties and a drop zone with a native file picker and local CSV example.
- Catalogue examples for people lookup, project search in a sheet, shared tooltip delays and nested menus in a dialog. Behaviour stays in the examples.
- Task-based guidance and instructions for using individual SVGs. Vitest and Playwright development checks cover the new interactions.

### Changed

- Decorative hover styles require a hover-capable pointer. Keyboard focus and persistent selection still work on touch screens.

### Upgrade notes

- Existing public classes, tokens and package exports remain available. The full CSS entry point includes all three new blocks. For selective imports, load the existing tokens followed by `hvab-blocks/blocks/list-item/list-item.css`, `hvab-blocks/blocks/definition-list/definition-list.css` or `hvab-blocks/blocks/drop-zone/drop-zone.css` as needed.

## [0.5.0] - 2026-12-02

### Added

- Native accordion for expandable sections and catalogue source disclosures.
- Scrollable dialog forms, top and logical side sheets, and selectable bottom sheet heights.
- Four logical toast corners, optional full mobile width and reduced-motion-aware entry.
- Tab icons and counters, alert sizes and inline actions, a floating tooltip surface and optional excerpt, and a public gap for label separators.
- Catalogue examples for searching file commands, switching overflowing tabs, jumping to a page and adapting alerts to container width. Keyboard, focus and selection behavior live in the examples.

### Upgrade notes

- Existing public classes, tokens and package exports remain available. The full CSS entry point includes the new accordion. For selective imports, use `hvab-blocks/blocks/accordion/accordion.css` with the existing tokens.

## [0.4.0] - 2026-10-19

### Added

- Toast controls: `--hb-toast-max-height` bounds the card, `--hb-toast-content-gutter` reserves space for content focus outlines, and `--hb-toast-close-space` keeps scrolling content clear of a direct close slot.

### Fixed

- Demo compositions give vertical dividers a horizontal container, clickable card text theme-aware link styling, standalone dialogs correctly sized surfaces, and sheet content explicit layout and bottom spacing.
- Toast height limits treat a zero block inset (`--hb-toaster-inset-block: 0`, `0px` or `var(--hb-gap-0)`) equally, keeping long content scrollable and dismissal visible.
- Toaster regions shrink to fit between both inline insets on narrow screens, preserving the preferred width override and inline-end anchoring.
- Dialog titles and toast titles/messages wrap unbroken text. Long toast content scrolls within a viewport-bounded card while its close slot stays visible, with a configurable content reserve.
- `hb-spin` stops rotating under `prefers-reduced-motion: reduce`, preserving its appearance and ordinary-mode customization. The loading example includes visible status text.
- Text skeletons honor `--hb-skeleton-height` and center using the effective height. Skeleton pulse/shimmer stop under reduced motion even with a public animation override.
- Tabs consistently use the hover/active text role when selected, including with an idle color override; disabled keeps hint text across hover and selected states.
- GitHub Pages includes the project license and linked usage/vendor/changelog documentation alongside the CSS catalogue.

### Changed

- The demo catalogue renders full block documentation and the token guide alongside live examples with expandable HTML source. Theme selection persists across pages; narrow screens use compact navigation and locally scrollable tables/code/examples. Shared semantic groups sort entries alphabetically, with visible link/card hover feedback.
- Browser targets use Browserslist `defaults and fully supports css-has`, keeping automatic version selection while excluding browsers without full `:has()` support.
- Added narrow-container composition examples for bounded popovers, brief tooltips and sheets with wrapping text/actions, including positioning and scrolling limits.
- Clarified the token contract: overrides apply within each role, with explicit state/accessibility policies, local geometry defaults and bounded structure/motion exceptions. Updated block examples and the usage catalogue.

### Upgrade notes

- Existing public classes, tokens, state attributes and package exports remain available. The three new toast controls are optional; existing markup benefits from bounded scrolling and narrow-screen sizing.
- Reduced-motion preferences stop spin and skeleton animation, including custom skeleton animation overrides. Selected/disabled tab text now follows the documented state roles; review custom themes that previously relied on idle colors overriding those states.

## [0.3.0] - 2026-10-19

### Added

- Light/dark functional-text roles: `--hb-color-text-info-contrast`, `--hb-color-text-positive-contrast` and `--hb-color-text-warning-contrast`.
- Dialog footer overrides `--hb-dialog-footer-button-padding-block` and `--hb-dialog-footer-button-line` for multiline actions.

### Fixed

- Dialog actions stack at full width in containers narrower than 480px and use a row in wider dialogs, preserving DOM order and showing long labels in full. The dialog divider no longer overflows the panel.
- Functional text contrast is improved in both themes: field labels/help use complementary text, status text and labels use the new contrast roles, and toast messages use primary text. Existing global secondary/hint values are unchanged.
- Selected table rows retain their selection background over hover and zebra stripes, including after reordering and with public overrides; palette values are unchanged.
- Color inputs retain their explicit width inside fields regardless of block import order, while other field controls continue to stretch.
- Text-input, textarea and progress examples have accessible names; the popover demo reserves preview space outside the anchor to preserve positioning.
- Modal documentation distinguishes native dialog behavior from consumer-owned page scroll locking.
- The npm archive includes the changelog and working documentation links; package verification checks distributed content and links.
- The local development server redirects its root to the catalogue.
- Forced-color controls preserve distinct unchecked, checked, mixed and disabled indicators, and selects retain their native dropdown arrow.
- Disabled radio groups retain their muted styling on hover when the disabled state is set on the group.
- Checked and mixed disabled controls use the existing disabled skin consistently across supported native, ARIA, and data attribute combinations.

### Upgrade notes

- No existing public class, token or state attribute is removed or renamed. Custom themes that override ordinary status-text tokens should also set the new contrast roles to customize the updated field, label and text assignments. Component color overrides still take precedence; see [tokens/README.md](tokens/README.md) for the supported surface combinations.
- Copy-first consumers must retain the project's `LICENSE` alongside copied source files.

## [0.2.0] - 2026-07-14

### Added

- `hb-radio-group`: segmented native radio controls with selected, hover, disabled, focus-visible, size, and width states.

## [0.1.1] - 2026-07-14

### Fixed

- Disabled outlined buttons retain a transparent border footprint, preventing layout shifts when their state changes.

## [0.1.0] - 2026-07-10

First public release of the portable CSS source tree.

### Added

- Design-token foundation for colour schemes, typography, radius, component spacing, motion, control geometry, and focus rings.
- Light and dark colour schemes selected with `data-color-scheme`.
- Content and feedback blocks: `alert`, `divider`, `hotkey`, `icon`, `label`, `progress`, `skeleton`, `spin`, and `text`.
- Form and action blocks: `button`, `checkbox`, `color-input`, `field`, `link`, `radio`, `range-input`, `select`, `switch`, `text-input`, and `textarea`.
- Surface and navigation blocks: `breadcrumbs`, `card`, `pagination`, `table`, and `tabs`.
- Overlay skins: `dialog`, `modal`, `popover`, `sheet`, `toast` (with `toaster` region), and `tooltip`.
- Per-block documentation and generated static demos with examples, modifiers, states, public tokens, and documented behaviour boundaries.
- Copy-first vendoring with canonical source stamps, provenance records, and a documented resync workflow.
- Optional dependency consumption through the CSS package entry point and selective public exports.

### Notes

- The library provides CSS structure and skins only. Consumers own framework bindings, state management, page layout, and interactive behaviour such as positioning, focus traps, keyboard handling, portals, and timers.
- Blocks are opt-in: they style their documented `hb-*` classes and do not reset or style bare HTML elements globally.
