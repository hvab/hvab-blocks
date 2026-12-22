# Current work

Updated 2026-12-22.

## Gravity UI — accepted 2026-12-22

The owner completed the visual walkthrough. Independent re-review accepted all 12 items in the [Gravity plan](GRAVITY-PLAN.md) (1–10, 12 and icon guidance). All nine findings and both layout risks were resolved. No new defects were found.

- 36 blocks. Added list-item (line geometry and overrides), definition-list and drop-zone. Updated both menus, file details and CSV import. Only list-item and drop-zone need HTTP for module behaviour.
- Added people lookup, project picker, shared tooltip delays, nested dismissal, task guidance and individual SVG instructions. Guarded decorative hover with any-hover. See [test notes](../tests/README.md).
- Tests detected all 16 individual reversions in the independent review. Consecutive Escape presses dismissed one level at a time in Chromium, Firefox, WebKit and Chrome. The reviewer found no overflow or console errors across 37 pages in three layouts.
- Vitest 10/10 on Node 24 and 22. Playwright 44/44 by default and 132/132 each on dev and isolated Pages. Legacy checks passed including 95 disabled, 237 forced colors with historical CSS, 8735 field assertions, nine catalogue scripts and Chrome AX. Lint, format, docs, demo, package and diff checks passed.
- Two Firefox hover stress runs timed out under load. Normal runs passed and range screenshots matched. Physical devices, screen-reader speech and Safari remain unverified. The dependency files were unchanged during fixes and npm audit was not repeated.

The plan is complete. Presets and optional fluid sizing remain [deferred ideas](IDEAS.md).

## Version 0.6.0 — 2026-12-22

The [0.6.0 release](https://github.com/hvab/hvab-blocks/releases/tag/v0.6.0) covers the accepted changes in `e5c0714`. The obsolete overnight documents were removed separately in `a7182aa`. The [release checks](../RELEASE.md) passed. The package contained 88 files and 86 valid local documentation links. The local catalogue returned HTTP 200 and linked all three new blocks.

The [public changelog](../CHANGELOG.md#060---2026-12-22) includes selective import paths. The [hosted catalogue](https://hvab.github.io/hvab-blocks/) follows `main` independently of version tags.

## Design notes

- Keep the [explicit light and dark colour maps](../tokens/color.css). The December 2026 `light-dark()` experiment left some [target browsers](../.browserslistrc) unsupported, changed native input colours and allowed an ancestor override to leak into a nested light theme.
- The [file-command menu](../blocks/popover/README.md#search-file-commands) draws on [Building a filterable menu that works for everyone](https://base-ui.com/blog/building-a-filterable-menu) by Jenna Smith and James Nelson.
