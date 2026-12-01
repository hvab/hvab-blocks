# Current work

Updated 2026-12-02.

## Overnight catalogue — 2026-12-01

Start `5748fab` on main. Existing local changes: IDEAS, PROGRESS and the two untracked OVERNIGHT documents. Node 24.22.0, npm 12.2.2; Chrome and Safari installed. Work locally. Core owns shared sources, generation and acceptance.

| Card | Status   | Owner  | Exclusive paths                                            | Evidence                                                                                                                                    | Next action              |
| ---- | -------- | ------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| 01   | accepted | menu   | blocks/popover/, dedicated file-menu demo/check            | File command / keyboard and pointer / AX ([result](/private/tmp/hvab-night-1201/evidence/development-file-menu.log))                        | Owner walkthrough        |
| 02   | accepted | core   | blocks/accordion/, dedicated accordion demo/check          | Native disclosure / disabled JS / inside link and input ([result](/private/tmp/hvab-night-1201/evidence/development-accordion.log))         | Owner walkthrough        |
| 03   | accepted | panels | blocks/dialog/, dedicated dialog demo/check                | Modal body scroll / low viewport / actions and return focus ([result](/private/tmp/hvab-night-1201/evidence/development-dialog.log))        | Owner walkthrough        |
| 04   | accepted | panels | blocks/toast/, dedicated toast demo/check                  | 32 corner measurements / RTL / motion / width override ([result](/private/tmp/hvab-night-1201/evidence/panels/toast-positions.json))        | Owner walkthrough        |
| 05   | accepted | tabs   | blocks/tabs/, dedicated overflow-tabs demo/check           | Resize with menu open / selected panel / AX ([result](/private/tmp/hvab-night-1201/evidence/development-overflow-tabs.log))                 | Owner walkthrough        |
| 06   | accepted | core   | blocks/pagination/, dedicated pagination demo/check        | First, middle, last, single / corrections and native selection ([result](/private/tmp/hvab-night-1201/evidence/development-pagination.log)) | Owner walkthrough        |
| 07   | accepted | panels | blocks/sheet/, dedicated sheet demo/check                  | 32 edge measurements / three heights / safe-area emulation ([result](/private/tmp/hvab-night-1201/evidence/panels/sheet-edges.json))        | Owner walkthrough        |
| 08   | accepted | tabs   | blocks/alert/, dedicated alert demo/check                  | Three paddings / coarse targets / baseline parity ([result](/private/tmp/hvab-night-1201/evidence/development-alert.log))                   | Owner walkthrough        |
| 09   | accepted | menu   | blocks/tooltip/, dedicated tooltip demo/check              | Both surfaces and arrows / 1× and 2× / full disclosure ([result](/private/tmp/hvab-night-1201/evidence/development-tooltip.log))            | Owner walkthrough        |
| 10   | accepted | core   | blocks/label/, dedicated label demo/check                  | Eight width/theme/direction combinations / 4, 0, 12 px ([result](/private/tmp/hvab-night-1201/evidence/core/label.json))                    | Owner walkthrough        |
| 11   | accepted | tabs   | blocks/alert/, dedicated alert demo/check                  | Fixed viewport, container 686 → 224 → 686 px ([result](/private/tmp/hvab-night-1201/evidence/tabs/alert-layout.json))                       | Owner walkthrough        |
| 12   | accepted | core   | temporary prototype, dedicated color-experiment demo/check | 59-role comparison / native input / target compatibility ([result](/private/tmp/hvab-night-1201/evidence/core/color-results.json))          | Owner review of decision |

Baseline snapshot: demo:check, docs:check, lint:styles, format:check and pack:check pass. Chrome 158.0.8127.88: 328 disabled/forced-color checks passed (four optional historical image checks skipped on baseline); field/color-input 8,735 assertions passed. Chrome and ephemeral HTTP ports require execution outside the default sandbox.

Acceptance completed on the local working tree. The coordinator and three subagents reviewed the source and repeated the interactions against the generated HTTP catalogue. Card 12 was independently reproduced from the token copy. Local source, generated pages and evidence are ready for owner review.

### Final verification

- `npm run demo:build`, `demo:check`, `docs:check`, `lint:styles`, `format:check`, `pack:check` and `git diff --check` passed. The packed archive contained 82 files and resolved all 56 local documentation links.
- All nine new browser suites passed against both the development server and a separate `npm run pages:build` output served at `/hvab-blocks/`. Both crawls opened 35 pages and checked 75 distinct link URLs. Development loaded 94 resources, Pages loaded 93. The browser reported zero console, runtime, resource or internal link errors. See [development report](/private/tmp/hvab-night-1201/evidence/development.json) and [Pages report](/private/tmp/hvab-night-1201/evidence/pages.json).
- The existing disabled and forced-color suites passed all 332 checks including four comparisons with revision `3b211d4`. The field/color-input matrix passed 8,735 assertions. The documentation checks passed for text-input, textarea, progress and popover. Their initial label assertion also failed on the unchanged baseline: it included the catalogue navigation select. It now targets labels in the live examples.
- Review fixed an 8.69 px wide one-letter touch tab (now 44 × 44 px), the implicit submit action in the long dialog and the source disclosure content padding override. Tests cover these cases. Alert uses intrinsic wrapping; at a fixed 1280 px viewport its action rows separate at a 224 px container and rejoin at 686 px.
- Tested on macOS in Chromium 158.0.8127.88, using real dispatched keys/pointer events and the browser accessibility tree. Touch, forced colours, safe areas, reduced motion and OS scheme were emulated. Physical devices, screen-reader speech and other browser engines remain unverified. The full-width toast option honours the consumer width cap. The queue in the demo retains the newest three cards.
- The review catalogue is served at [127.0.0.1:8196/demo/](http://127.0.0.1:8196/demo/). Restart it from the repository root with `npm start -- --hostname 127.0.0.1 --port 8196`. Package version 0.4.0 and HEAD `5748fab` were retained. Screenshots, comparison copies, logs and the colour prototype are outside the source tree in `/private/tmp/hvab-night-1201/`.

## State

- The original audit and agreed post-audit fixes are complete. Both findings from the combined changelog/API/package review were corrected in a6c9ddd. See [history/AUDIT-2026-10.md](history/AUDIT-2026-10.md) for completion evidence and recovery of the original reports.
- Version 0.4.0 was released at 9813f7f. Version 0.5.0 covers the reviewed overnight additions. See the [0.5.0 changelog](../CHANGELOG.md#050---2026-12-02).
- The core has no outstanding implementation gate from this audit. Optional ideas belong in [IDEAS.md](IDEAS.md); consumer adoption/compatibility work belongs in the consumer repository.
- Local component acceptance is bounded by the recorded environments. Historical missing-device coverage is not a new blanket manual gate for every change.

## Documentation cleanup — 2026-10-19

Owner-approved scope: remove superseded audit work files and refresh current documentation. No source CSS, public API, package version, commit, push or release changes requested.

Plan and definition of done:

1. Remove the four obsolete audit prompts/reports, consolidate completed journals into one historical summary and keep the pre-cleanup Git revision/path recovery commands.
2. Keep only actual deferred work in IDEAS. Refresh README/USAGE/release documentation, stale SPEC paths/pilot planning and the already-completed acceptance status in browser-check documentation. Retain useful regression assets and archive research notes.
3. Check remaining links and stale audit references; run required style/format/docs/demo/package checks and catalogue serving. Record results and remaining optional cleanup ideas.

Completed:

- Removed four superseded files from audit/. Replaced the long historical journal with one completion record and verified that its Git recovery commands resolve all original receipts at a6c9ddd. Moved optional Modern Web Guidance research into history byte-for-byte.
- Replaced the 568-line active journal and completed-work backlog with this current state and a short deferred-ideas list. The historical summary retains issue/PR mapping, owner acceptance boundaries, post-audit commits, package/API review outcomes and verification limits.
- Updated README browser/release scope and main-based maintainer links, reusable vendoring metadata, release checks/cadence and SPEC paths/completed-pilot wording. Removed the obsolete initial-repository release recipe and the already-completed #2/#7 manual hold in browser-check documentation.

Verification before the subsequent reference-wording cleanup: lint:styles, full format:check, docs:check, demo:check, pack:check and git diff --check passed. All 47 Markdown files passed a relative-file-link check (73 links); stale audit paths remained only in deliberate Git recovery commands. The archive contained 81 files with 61 local documentation links. npm start served /demo/, /demo/toast.html and /README.md with HTTP 200 at localhost:8156. No new browser/device acceptance was claimed for documentation-only edits.

## External reference wording — 2026-10-19

The owner clarified the development model: external UI libraries are references for examples; implementation is written for this project's contract. Preserve the owner's staged cleanup, including removal of THIRD_PARTY_NOTICES.md. Remove remaining mandatory-donor/porting language and stale notice links; keep the project's LICENSE, values, public API and release version unchanged.

Plan and definition of done:

1. Align SPEC, agent guidance, token explanations and current/history notes with reference-based development rather than mandatory copying or mechanical renaming.
2. Remove stale notice references from vendoring/release documentation, the package manifest and package/Pages checks. Preserve consumer vendoring instructions, which describe copying hvab-blocks itself.
3. Verify remaining references and documentation links, unchanged CSS declarations and the owner's staged diff. Run required style/format/docs/demo/package checks, inspect an isolated Pages build and serve the catalogue. No staging, commit, push or release requested.

Completed: SPEC and agent/local guidance now describe independently implementing the project contract while using external libraries as examples. Removed mechanical porting rules, mandatory external palette/role naming and matching language in token docs, comments, deferred ideas and history. Actual token values and contrast expectations are unchanged. Consumer vendoring still describes copying this project's source; its own LICENSE remains intact. Aligned the package file list and package/Pages checks with the owner's notice deletion and removed stale links from documentation/changelog.

Verification: all 41 canonical CSS files have identical parsed rules/declarations to the staged versions; only color-token comments changed. The owner's complete staged patch is byte-identical to the pre-edit snapshot. The manifest only drops the retired file from its files list; version 0.3.0, exports and dependencies are unchanged. lint:styles, full format:check, docs:check, demo:check, pack:check and git diff --check pass. All 46 Markdown files have valid relative file links (66 links); the package contains 80 files and 55 local documentation links. An isolated Pages build includes the project's LICENSE, current docs/catalogue and all 40 CSS imports without the retired file. npm start serves /demo/ and /demo/toast.html with HTTP 200 at localhost:8157. No new browser/device acceptance is claimed. Changes remain outside the index; no commit, push or release.

## Demo catalogue review and polish — 2026-10-19

The owner requested reviewing all demo pages/documentation/examples and modest interface cleanup, including persistent light/dark selection across page navigation. Scope the changes to the catalogue shell/generator and confirmed example-presentation issues; preserve core block behavior, public API, version and release state. No commit, push or release requested.

Plan and definition of done:

1. Inspect all 32 block pages and index in light/dark at desktop and narrow widths. Check document/example coverage, resource/runtime errors, navigation, code readability and horizontal overflow; retain screenshots/measurements outside the repository.
2. Fix theme persistence before paint with validated stored values and graceful storage failure. Make only evidence-based shell/layout/documentation-rendering improvements using minimal maintained code; keep generated pages synchronized.
3. Repeat the full-page pass, verify actual theme toggle/navigation/reload and keyboard interaction, inspect visual output and run required style/format/docs/demo/package checks plus an isolated Pages build. Record fixes, limits and next step.

Completed:

- Theme selection now uses a small shared demo script, restores a validated light/dark value before styles load, and survives navigation/reload. Unavailable storage keeps the toggle usable. Stored values are restricted to light/dark and never interpolated as HTML; Markdown remains trusted repository-authored build input. The pressed state exposes the active dark theme.
- Replaced the example-only README extraction with development-time Markdown rendering. All block prose, states/token tables, ordinary code snippets and limits now appear alongside the same 160 live examples. Added the foundation token guide, working cross-page anchors and expandable, escaped HTML source. The browser and CSS package do not receive the Markdown renderer.
- Kept the theme control above the scrollable desktop navigation. Narrow screens use a compact native page selector; ordinary links remain available without JavaScript. Added a keyboard skip link and focusable local scroll areas; removed page-wide overflow from long tables, code and wide examples.
- Corrected two confirmed README example issues: vertical dividers now have an explicit horizontal layout and vertical ARIA orientation; a clickable card composes hb-link for readable theme-aware text. No core CSS, public API or runtime dependencies changed. Updated README, USAGE and Unreleased.

Verification:

- Chrome 156 on macOS: all 34 pages (index, tokens and 32 blocks), light/dark, 1280/375/320 px: 204 combinations. No runtime/resource errors or page-wide horizontal overflow, including with every HTML-source disclosure expanded. Exact live-source, documentation heading/table coverage and unique IDs match the READMEs. The mobile button page starts its content at y=161 instead of y=1152.
- Reviewed contact sheets of all 160 live previews in both themes and full viewport screenshots of representative documentation pages; inspected corrected card/divider examples separately. Screenshots and measurements are outside the repository in the task's demo-review visualization directory.
- Sixteen behavior assertions cover actual theme-button clicks, desktop link navigation, reload/pre-DOMContentLoaded restoration, invalid/blocked storage, keyboard skip link, native HTML-source disclosure, documentation anchors and no-JavaScript mobile links. The mobile selector's change/navigation handler was checked with a synthetic change event; the native OS popup could not be driven reliably through headless CDP and is not claimed as physical-device acceptance.
- All 1330 local HTML references/fragment targets resolve both in demo and in an isolated Pages build; the built site includes demo.js and the token guide. The npm archive remains 80 files with 55 local documentation links; marked is development-only. Version stays 0.3.0, exports and all core CSS remain unchanged.

Limits: this is catalogue presentation/behavior acceptance in Chrome, not new Safari/Firefox or assistive-technology acceptance and not application behavior for the static CSS examples.

## Demo follow-up — dialog, sheet and navigation

Owner feedback: standalone dialog surfaces stretch beyond their inner dialog; sheet examples lack clear content layout/bottom spacing; navigation hover is imperceptible and block ordering should be shared semantic groups with alphabetical entries. Continue the uncommitted catalogue work without changing core CSS, version or release state.

Plan and definition of done:

1. Reproduce dialog/panel width and sheet content geometry in both themes; distinguish component behavior from missing demo composition.
2. Correct the README example compositions, document consumer-owned inner layout and render the same alphabetically sorted semantic groups in sidebar, mobile selector and index. Add visible catalogue hover using existing system roles and library link/card primitives.
3. Verify dialog widths, sheet bottom spacing, links/hover/group coverage at desktop and narrow widths in both themes. Regenerate pages, pass required checks and record the acceptance limits. No commit, push or release requested.

Completed:

- Standalone dialog README samples now size each surface with fit-content and cap it to the preview/container width; 272px examples retain their smaller cap. The surface follows its 480/720/900px child instead of stretching to 1046px around a 480px dialog. Live modal composition and all core styles are unchanged.
- Sheet README samples explicitly model a bounded mobile viewport. The first sample explains the veil and static action menu, stacks 44px-high actions with grid spacing and leaves 12px inner bottom padding. Short samples also have explicit content padding; the existing long-content/scroll composition retains its action/scroll reserve. Documentation makes the consumer-owned inner-layout boundary explicit.
- Defined seven shared catalogue groups: Foundation, Typography, Forms, Content, Feedback, Navigation and Overlays. Each page occurs once and entries sort alphabetically; the sidebar, index and mobile optgroups consume the same data. Group validation leaves canonical CSS import order untouched.
- Sidebar links use the existing hb-link primitive plus a visible system-role hover background. Index cards use the existing data-clickable card hover/focus treatment. The shell continues to compose hb-button, hb-select, hb-link, hb-card and hb-text with catalogue-specific layout. Updated the demo description and Unreleased.

Verification: Chrome 156, both themes, 1600/1280/760/375/320px: 152 focused geometry/grouping/pointer-hover assertions passed, including matching panel/dialog widths, s/m/l sizing, a public 240px dialog override, sheet action order/44px height/12px bottom gap and identical alphabetical groups. Settled-paint desktop/mobile screenshots were inspected. The full 34-page, two-theme, three-width pass still has no overflow/resource/runtime errors and preserves all 160 README examples. Theme/navigation/keyboard/source checks still pass. All 1330 local references resolve in the catalogue and isolated Pages output.

lint:styles, separate demo CSS lint, full format:check, docs:check, demo:check, pack:check and git diff --check pass. The package remains version 0.3.0 with 80 files/55 local documentation links; all core CSS is unchanged. npm start continues serving the catalogue on localhost:8159. Browser acceptance remains Chrome-only; no new device or consumer certification is claimed.

## Sidebar group heading hierarchy

Owner-approved scope: preserve heading size, use weight 600, 24px before each group and 8px after each heading, with slightly muted text in both themes.

Plan and definition of done: update only the shared sidebar heading presentation using the public text override and existing spacing/color roles; verify computed styles and visual output in light/dark, then run required style/format checks and confirm catalogue serving. Keep the current uncommitted work and release state.

Completed: sidebar group headings use the public hb-text weight override (600), gap-6 before (24px), gap-2 after (8px), and complementary text color. The existing caption size is preserved. Removed the unsupported hb-text_color_complementary modifier from the generated shell and applied the supported public color override to headings and the lead text where that modifier was intended. Regenerated all pages.

Verification: Chrome 156 computed styles and screenshots confirm all seven headings in both light/dark: weight 600, unchanged caption size, measured 24px between groups and 8px from heading to list, black/white at 70% opacity for the complementary role. The catalogue still serves on localhost:8159. lint:styles, separate demo CSS lint, full format:check, demo:check and git diff --check pass. No core CSS, version, commit or release changes.

## Batch release preparation — 2026-10-19

The owner accepted the demo and authorized committing all demo changes, then releasing the accumulated batch. Follow RELEASE.md on main. The batch adds three public toast controls, so the next version is 0.4.0 under the documented 0.x version policy. npm registry publication remains a separate action.

Plan and definition of done:

1. Verify the complete reviewed demo diff, fresh origin/main and existing tags/releases; pass the required release checks and commit the catalogue changes without changing the version.
2. Compare the public API with v0.3.0, move Unreleased into a dated 0.4.0 entry, document compatibility and commit release preparation. Run npm version minor from a clean tree to create the version commit and matching v0.4.0 tag.
3. Push main and the matching tag, create a GitHub Release from the version changelog, and verify remote tag/commit/release metadata. Check the independent Pages deployment and hosted catalogue. Record evidence and leave the repository clean.

Release preflight passed: lint:styles, demo CSS lint, full format:check, docs:check, demo:check, pack:check and whitespace checks. Origin/main is seven reviewed commits behind local main with no remote-only commits; the latest release/tag is v0.3.0. Public-surface comparison with v0.3.0 retains all 238 hb-\* class names, all 41 attribute/state selector forms and every previous public token; only the three documented toast tokens are added. Exports and runtime dependencies are unchanged. The package contains 80 files and 55 local documentation links; all 1330 local HTML references resolve in the catalogue and isolated Pages build.

Completed:

- Accepted demo changes committed as 25f7428; release notes as 7107579. npm version minor created Release 0.4.0 at 9813f7f664a476eee1d58e2554c8c567beafa118 and annotated tag v0.4.0, updating both manifest/lock versions to 0.4.0 from a clean main.
- Repeated the required release checks at 0.4.0: docs:check, demo:check, lint:styles, full format:check, pack:check and whitespace checks pass. The verified archive has 80 files and 55 local documentation links. The isolated Pages build retains all 1330 local HTML references.
- Atomically pushed main and v0.4.0. Remote main and the peeled tag match 9813f7f. Published [GitHub Release v0.4.0](https://github.com/hvab/hvab-blocks/releases/tag/v0.4.0) on 2026-10-19 with the exact changelog entry; draft/prerelease are both false. npm registry publication was not part of this release.
- Independent [Pages deployment 39264572812](https://github.com/hvab/hvab-blocks/actions/runs/39264572812) succeeded for the release commit. Verified 82 public files byte-for-byte against the release sources: all 34 HTML pages, shared demo script/style, CSS sources, project license and distributed top-level documentation at https://hvab.github.io/hvab-blocks/.

## Filterable menu research — 2026-10-22

Owner-requested scope: review the Base UI filterable-menu article and record a deferred idea in IDEAS.

Plan and definition of done: capture the command-search use case, accessibility interactions and CSS/consumer boundary with a source link; keep implementation deferred until a concrete screen needs it. Review the documentation diff and run the required style/format and catalogue-serving checks.

Completed: added the deferred filterable-action-menu idea with the article link, dialog/searchbox semantics, active-descendant navigation, contextual Home/End behavior, submenu focus, Tab exit and future accessibility verification scope. Implementation remains deferred; the next step is to identify a concrete command-menu screen and evaluate existing block composition.

Verification: documentation diff reviewed; lint:styles, format:check and git diff --check pass. npm start served /demo/ with HTTP 200 at localhost:8160. Documentation-only change; no runtime or assistive-technology acceptance claimed.

## Tooling update — 2026-12-01

Align the four formatter and stylelint dependencies in the manifest and lockfile with dotfiles25 0.2.3. Verify the installed versions, lint, formatting and the catalogue response at `/demo/`.

Installed Prettier 3.10.1, Stylelint 17.16.0, Recess Order 7.10.2 and stylelint-order 8.1.3. The new Prettier changed closing textarea tag formatting in the block README and generated catalogue page. The installed versions match the preset, `lint:styles`, `format:check` and `demo:check` pass, and `npm start` served `/demo/` with HTTP 200.

## Next step

Owner walkthrough of the [reviewed catalogue](http://127.0.0.1:8197/demo/). To reopen it locally, run `npm start -- --hostname 127.0.0.1 --port 8197`. The [overnight plan](OVERNIGHT-PLAN.md) lists the original scenarios.

## Colour experiment — card 12

Decision: keep explicit light/dark colour maps. The target in `.browserslistrc` is `defaults and fully supports css-has`. On 2026-12-01 Browserslist 4.29.6 / caniuse-lite 1.0.30001829 selected Chrome 109 and Opera Mobile 80 among the targets. MDN BCD 8.1.11 records colour-function support from Chrome 123 and Opera Android 82. See [MDN compatibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark#browser_compatibility).

A temporary prototype combined the two 59-role maps into 59 paired declarations at the root. Explicit boundaries set `color-scheme`; the default was light. In Chrome 158, each role was applied to a button foreground and a separate unstyled text field exposed native paint. “Light” below is black at 85% on the button and white on the native input; the stock dark role is white at 85%.

| Scenario                                  | Current map                     | Prototype                                                      |
| ----------------------------------------- | ------------------------------- | -------------------------------------------------------------- |
| No attribute, light OS                    | Light                           | All 59 match; white input                                      |
| No attribute, dark OS                     | Light                           | All 59 match; white input                                      |
| Explicit light, dark OS                   | Light                           | All 59 match; white input                                      |
| Explicit dark, light OS                   | Dark role; white input          | All 59 match; input becomes rgb(59 59 59) with white text      |
| Dark → light → dark                       | Dark role; white input          | All 59 match; dark input                                       |
| Light → dark → light                      | Light role; white input         | All 59 match; white input                                      |
| Local override on dark host               | rgb(9 80 140); white input      | All 59 match; dark input                                       |
| Light ancestor override, nested dark host | Dark role restored; white input | 58/59 match; ancestor rgb(9 80 140) persists and input is dark |

Pairing would halve the role declarations while retaining both colour literals per role. Supporting the current target would also require a fallback palette. Redeclaring the paired roles at theme boundaries could restore override isolation, but would still change native controls. The existing maps preserve all three behaviours. The prototype, runner and computed values are under `/private/tmp/hvab-night-1201/evidence/core/`.

## Overnight implementation review — 2026-12-02

Review the twelve cards against the plan and the public CSS contract. Inspect keyboard interaction, layout, documentation and catalogue integration. Correct confirmed defects in the owning sources, regenerate the catalogue and verify the affected behaviours, style, formatting and local serving.

- The inline alert now wraps direct action buttons in the distributed CSS. Without the demo styles, both buttons fit the action group in a 224px alert. A line-limited tooltip on a `span` now forms a single 160px box at a 160px cap and displays two lines.
- In the file menu, keyboard navigation keeps the highlighted command in view and the empty command result stays in the accessibility tree for its first announcement. On reaching either pagination boundary with an arrow button, focus moves to the available arrow.
- A scrollable dialog now keeps its header and footer in place when the modal panel uses a percentage height limit. Saving the form and immediately reopening it preserves the last saved values. Reopening a sheet immediately after closing it keeps the new panel visible.
- Side sheet motion follows CSS direction and the panel width. A 50% shift of a 448px panel moved it 224px in each direction. Edge and closed-state rules target the owning panel, isolating nested sheets. Set a side panel’s width on the sheet host or an ancestor.
- A unitless zero block inset now preserves the toast preview’s scroll limit. A 140px frame containing 298px of notifications remained 140px tall.
- The project Stylelint command now covers the page-specific catalogue styles. The recorded colour experiment agrees with its saved measurements and browser target list.

Verified on the generated catalogue and an isolated Pages build. All nine interactive examples passed in Chromium 158. All 35 Pages documents had unique IDs and their local references resolved. The package contains 82 files with 56 working local documentation links. Stylelint, Prettier, documentation, catalogue freshness and whitespace checks passed. Browser coverage for this review was Chromium on macOS, with emulated touch and display preferences.

## Version 0.5.0 — 2026-12-02

The owner approved a minor GitHub release from reviewed `main` at `f0fbe5e`. Date the public changelog, verify the catalogue and package, then publish the version commit, annotated tag and [GitHub Release](https://github.com/hvab/hvab-blocks/releases/tag/v0.5.0). Verify that GitHub Pages serves the versioned changelog.

Release preparation passed the documented checks. Compared with v0.4.0, all previous public CSS names and export paths are present. The package check verified 82 files and 56 local documentation links, and the local catalogue returned HTTP 200.
