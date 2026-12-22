# Browser regression checks

## Vitest and Playwright

From the project root, use Node 22 (22.12 or later in that line) or Node 24. The library keeps its existing Node engine range. These development checks are separate from the Node/CDP regressions below.

```sh
npm ci
npx playwright install chromium
npm run test:unit
npm run test:e2e
```

Vitest runs once in Node and discovers only `tests/unit/`. It imports the same local CSV and people lookup functions as the catalogue. Playwright Test discovers only `tests/e2e/` and uses Chromium by default. To exercise the other engines, run `npx playwright install firefox webkit` then `npm run test:e2e -- --browser=all`. Linux machines may need `npx playwright install --with-deps chromium`.

Regenerate changed README examples with `npm run demo:build` before testing. By default Playwright starts its own loopback server at `http://[::1]:8197/demo/` and stops it on exit. Leave that port free. To use a running server instead, set an HTTP(S) directory URL **with its trailing slash**. This also works with a Pages build mounted under `/hvab-blocks/`.

```sh
# In a separate terminal
npm start -- --hostname ::1 --port 8196
# In the test terminal
HB_DEMO_URL='http://[::1]:8196/demo/' npm run test:e2e
```

Only the new list-item and drop-zone examples load ES modules and need HTTP for interaction. Existing scripts keep their `file://` behaviour. Reports go to the terminal. Playwright writes failure screenshots and diagnostics to `hvab-blocks-playwright` under the system temporary directory. Use `--output` with a different temporary path for parallel runs.

### Hover audit

The browser matrix in [hover.spec.js](e2e/hover.spec.js) compares idle paint with mouse hover and touch after blur. It prevents navigation, native picker opening and changes of checked state to isolate the decoration. Transitions are disabled via reduced motion. It compares pixels for the native range track. An additional Chromium run uses Blink input capability flags to check a secondary mouse with a touch-first media configuration.

| Surfaces                                        | Chromium before the guard                  | With the guard                                                  |
| ----------------------------------------------- | ------------------------------------------ | --------------------------------------------------------------- |
| Button, link, tabs, clickable card              | Tap left the hover color or fill in place. | Idle after blur, mouse feedback retained.                       |
| Breadcrumbs, pagination, interactive table rows | Link color or background persisted.        | Idle after blur, mouse feedback retained.                       |
| Text input, textarea, select, color input       | Border retained its hover color.           | Idle after blur, mouse feedback retained.                       |
| Checkbox, radio, switch, radio group            | Indicator or segment paint persisted.      | Idle after blur, mouse feedback retained.                       |
| Range input                                     | No persistent change observed on tap.      | Same decorative track rule as the other inputs.                 |
| List item                                       | New block.                                 | Idle after blur, mouse hover independent of keyboard highlight. |

The guard uses [any-hover](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/any-hover) so a secondary mouse can still hover when touch is primary. Focus, selection, disabled overrides and forced-color corrections remain independent. CSS detects available input capabilities, not which pointer caused a particular event. On hybrid devices the browser may still synthesize hover after a tap. Emulated touch, system colors and accessible names do not certify physical devices or screen-reader speech.

## Disabled states

Run the disabled-state regressions with Node (the package's supported version) and an installed Chrome/Chromium:

```sh
node --test tests/disabled-states.test.mjs
```

On macOS the check uses Google Chrome from `/Applications`. On other systems it uses `google-chrome` on `PATH`. Set `CHROME_BIN` to a different installed executable if needed.

The check opens its own headless profile, loads the real `index.css` from a temporary HTML fixture and drives native pointer/keyboard input through a local DevTools pipe. It does not use a user profile, listen on a port, install dependencies or modify generated demo files. The browser/profile are closed and removed afterwards. Missing Chrome is a failure, not a skipped PASS.

The matrix compares coherent native/ARIA/data checked, mixed and disabled combinations with the existing same-source disabled skin in both color schemes. It checks actual hover, focus, geometry and public token overrides. It uses the public motion duration override to make style comparisons deterministic. It covers ordinary mode; the forced-colors suite below checks the same control state sources with system palettes.

## Forced colors

```sh
node --test tests/forced-colors.test.mjs
```

This suite checks light/dark forced-color emulation independently of the library's light/dark scheme: 224 native/ARIA/data state combinations plus keyboard, label activation, focus, system-color public overrides, native select behavior and AX role/name/state comparisons. It reads the browser's system colors rather than hardcoding RGB values. The switch intentionally retains native checkbox semantics.

For byte-identical normal-mode screenshot comparisons and paired before/after artifacts, point to an unchanged local checkout of the historical pre-fix revision `3b211d4223e153e0aad210cf4fa5d3fcbbd96b96`:

```sh
HB_BASELINE_ROOT=/path/to/main-checkout HB_TEST_ARTIFACTS=/tmp/hvab-forced-artifacts node --test tests/forced-colors.test.mjs
```

Without `HB_BASELINE_ROOT`, the four normal-paint comparisons are reported as skipped, not passed. `HB_TEST_ARTIFACTS` is optional and writes screenshots outside the repository. To replay the final assertions against the unmodified CSS as a negative control, set `HB_CONTROL_ROOT=/path/to/main-checkout`; failures are expected there.

The browser helper is shared by both suites and uses isolated profiles. Forced-color emulation is not physical Windows high-contrast verification. The owner accepted and closed the original #2/#7 scope; see the [historical completion record](../.project/history/AUDIT-2026-10.md). These regression checks do not recreate that closed manual gate or claim fresh cross-browser/device certification. A second Chromium build exercises the same engine family.

## Field/color-input regression

Requires Node.js 22+ and Chrome/Chromium. Run from the repository root:

```sh
CHROME_BIN=/path/to/chrome node tests/field-color-input.mjs
```

On macOS the default executable is Google Chrome. The test starts a local HTTP server and an isolated headless browser profile, then removes the profile. No dependencies are installed. Set `REPORT_PATH` to save the measured snapshots as JSON.

The matrix covers both selective block import orders and the full entrypoint, light/dark schemes, vertical/inline fields, standalone/wrapped inputs, default and public widths, every color-input size, invalid/disabled combinations, hover/focus, public overrides, messages, label/addon geometry, and neighboring full-width slots. Hover/focus pseudo states are forced through CDP; this does not replace cross-browser or real consumer keyboard/pointer checks.

## Interactive catalogue examples

Generate the catalogue with `npm run demo:build`. Run any of the following checks with Node 22+ and Chrome from the repository root:

```sh
node tests/file-menu.mjs
node tests/accordion.mjs
node tests/dialog.mjs
node tests/toast.mjs
node tests/overflow-tabs.mjs
node tests/pagination.mjs
node tests/sheet.mjs
node tests/alert.mjs
node tests/tooltip.mjs
```

Each opens an isolated browser profile on the generated page. Set `HB_DEMO_URL` to a served directory, including its trailing slash, to exercise the development catalogue or the built Pages site. For example, use `http://127.0.0.1:8196/demo/` for the local catalogue. Set `HB_TEST_ARTIFACTS` to an existing directory to save supported screenshots and measurements.
