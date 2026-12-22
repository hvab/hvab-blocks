# Sheet

Edge sheet with a veil and a scrollable panel. The default opens from the bottom. Opening/closing, swipe gestures, drag-to-resize, and scroll lock are consumer behavior.

## Usage

Shown statically open inside a small mobile viewport: the grey area is the veil and the bottom panel contains a theme action menu. The actions do not run in this static example. The consumer owns the content layout, action spacing and inner bottom padding; the block supplies the panel, scrolling and safe-area inset.

```html demo
<div class="hb-sheet" data-state="open" style="position: static; width: 360px; max-width: 100%; height: 400px">
  <div class="hb-sheet__panel">
    <div class="hb-sheet__handle" aria-hidden="true"></div>
    <div class="hb-sheet__content">
      <div style="display: grid; gap: var(--hb-gap-2); padding-block: var(--hb-gap-3)">
        <div class="hb-text hb-text_typography_subheader-2">Theme actions</div>
        <button type="button" class="hb-button hb-button_view_flat hb-button_size_xl">Rename</button>
        <button type="button" class="hb-button hb-button_view_flat hb-button_size_xl">Duplicate</button>
        <button type="button" class="hb-button hb-button_view_flat hb-button_size_xl">Share</button>
        <button type="button" class="hb-button hb-button_view_outlined hb-button_size_xl">Cancel</button>
      </div>
    </div>
  </div>
</div>
```

## Narrow containers and long content

The inner layout and padding shown here belong to this composition, not to the sheet block. The panel already limits its height and scrolls `.hb-sheet__content`. Compose plain text and long actions to fit the available width: allow the text to break, stack actions and give each multiline button automatic height, wrapping and block padding. These local styles do not change the ordinary single-line button contract.

```html demo
<div
  class="hb-sheet"
  data-state="open"
  style="
    --hb-button-height: var(--hb-size-control-height-xl);
    position: static;
    width: 320px;
    max-width: 100%;
    height: 280px;
  "
>
  <div class="hb-sheet__panel">
    <div class="hb-sheet__handle" aria-hidden="true"></div>
    <div class="hb-sheet__content" style="scroll-padding-block: var(--hb-gap-2)">
      <p style="overflow-wrap: anywhere">theme_configuration_production_customer_workspace_2026.json</p>
      <p>The export includes the current theme, saved preferences and workspace settings.</p>
      <p>Review the destination and confirm that you want to include all of these settings.</p>
      <div style="display: grid; gap: var(--hb-gap-2); padding-block: var(--hb-gap-2)">
        <button
          type="button"
          class="hb-button hb-button_view_outlined"
          style="
            min-width: 0;
            height: auto;
            padding-block: var(--hb-gap-2);
            line-height: 1.4;
            white-space: normal;
            overflow-wrap: anywhere;
          "
        >
          Export all theme settings and workspace preferences to the selected destination
        </button>
        <button type="button" class="hb-button hb-button_view_outlined">Cancel</button>
      </div>
    </div>
  </div>
</div>
```

The 320px by 280px static host stands in for the viewport; the panel keeps its normal maximum height and the entire content, including the last action, remains scrollable. Action padding and scroll padding leave room for default focus outlines at the scrollport edges, including when keyboard focus scrolls to a button. Adjust that space when increasing focus width/offset or changing content padding. A live sheet still needs consumer-owned dismissal, focus placement/return, appropriate dialog semantics and background scroll locking.

Wrap only plain-text slots and the actions that need multiple lines. Preserve intentional horizontal scrolling for tables or code instead of applying a blanket wrapping rule to the sheet. Existing `--hb-sheet-panel-max-block` and `--hb-sheet-content-padding-inline` overrides remain available; choose values that leave usable space for the content and controls. Safe-area padding is provided by the block; physical mobile keyboard and safe-area behavior need device-specific validation.

## Without handle

```html demo
<div class="hb-sheet" data-state="open" style="position: static; width: 360px; max-width: 100%; height: 160px">
  <div class="hb-sheet__panel">
    <div class="hb-sheet__content">
      <div style="padding-block: var(--hb-gap-3)">
        No drag handle — the sheet is closed by other UI (e.g. a close button).
      </div>
    </div>
  </div>
</div>
```

## State Examples

```html demo
<div class="hb-sheet" data-state="open" style="position: static; width: 360px; max-width: 100%; height: 160px">
  <div class="hb-sheet__panel">
    <div class="hb-sheet__handle" aria-hidden="true"></div>
    <div class="hb-sheet__content">
      <div style="padding-block: var(--hb-gap-3)">Open</div>
    </div>
  </div>
</div>
<div class="hb-sheet" data-state="closed" style="position: static; width: 360px; max-width: 100%; height: 160px">
  <div class="hb-sheet__panel">
    <div class="hb-sheet__handle" aria-hidden="true"></div>
    <div class="hb-sheet__content">
      <div style="padding-block: var(--hb-gap-3)">Closed (translated below the fold, kept in flow here)</div>
    </div>
  </div>
</div>
```

## Edges and heights

Open the export review from any edge. On the bottom sheet, use the height buttons to switch between 12rem, 20rem and 32rem. The panel clamps to its available block size. Side panels use up to 24rem of inline space and follow the writing direction. Each edge keeps the content away from the physical safe-area insets.

The catalogue places the sheet inside a native modal dialog. The browser handles keyboard containment, Escape and focus return. The demo controls the edge and height; **Finish review** dismisses the panel after its last paragraph.

```html demo
<div id="sheet-edges">
  <button type="button" class="hb-button hb-button_view_outlined hb-button_size_xl" data-edge="top">Top</button>
  <button type="button" class="hb-button hb-button_view_outlined hb-button_size_xl" data-edge="start">
    Inline start
  </button>
  <button type="button" class="hb-button hb-button_view_outlined hb-button_size_xl" data-edge="end">Inline end</button>
  <button type="button" class="hb-button hb-button_view_outlined hb-button_size_xl" data-edge="bottom">Bottom</button>
</div>
<dialog id="sheet-review" aria-labelledby="sheet-review-title">
  <div class="hb-sheet" data-state="closed">
    <div class="hb-sheet__panel">
      <div class="hb-sheet__content">
        <h3 class="hb-text hb-text_typography_subheader-2" id="sheet-review-title" tabindex="-1" autofocus>
          Export review
        </h3>
        <div role="group" aria-label="Panel height" data-heights>
          <button
            type="button"
            class="hb-button hb-button_view_outlined hb-button_size_xl"
            data-height="small"
            aria-pressed="true"
          >
            Small
          </button>
          <button
            type="button"
            class="hb-button hb-button_view_outlined hb-button_size_xl"
            data-height="medium"
            aria-pressed="false"
          >
            Medium
          </button>
          <button
            type="button"
            class="hb-button hb-button_view_outlined hb-button_size_xl"
            data-height="large"
            aria-pressed="false"
          >
            Large
          </button>
        </div>
        <p>Confirm the export settings before leaving the workspace.</p>
        <h4>Destination</h4>
        <p>
          The archive will appear in the shared exports folder. Anyone with access to the workspace can download it.
        </p>
        <h4>Included files</h4>
        <p>
          Theme definitions, saved palettes and preview images are included. Personal drafts and account details stay
          private.
        </p>
        <h4>Notifications</h4>
        <p>
          The workspace owner will receive a notification when the archive is ready. A copy of the export summary is
          kept with the files.
        </p>
        <button type="button" class="hb-button hb-button_view_action hb-button_size_xl" data-finish>
          Finish review
        </button>
      </div>
    </div>
  </div>
</dialog>
```

## Project picker

The catalogue combines a native modal dialog, a [text input](../text-input/README.md) and [list item](../list-item/README.md) buttons. At ordinary heights the title, Close and search stay above a scrolling list. At 30rem of viewport height or less, the entire content scrolls with only the search field sticky. Keep the panel’s safe-area padding and leave room for focus outlines below the sticky field. The other sheets still scroll their whole content.

- **Choose project** opens the sheet with an empty filter and focus in search. Tab and Shift+Tab move between visible controls in the modal without committing a choice.
- A project button updates the current project and closes the sheet. **Close**, **Cancel**, Escape and a click on the veil close it without changing the project.
- All dismissals return focus to **Choose project**. Reopening resets the search and scroll position.

```html demo
<button
  id="project-picker-open"
  class="hb-button hb-button_view_outlined hb-button_size_xl"
  type="button"
  aria-haspopup="dialog"
>
  Choose project
</button>
<p id="current-project" role="status">Current project: Atlas</p>
<dialog id="project-picker" aria-labelledby="project-picker-title">
  <div class="hb-sheet" data-snap="large">
    <div class="hb-sheet__panel">
      <div class="hb-sheet__content">
        <div class="project-header">
          <h3 class="hb-text hb-text_typography_subheader-2" id="project-picker-title">Choose project</h3>
          <button class="hb-button hb-button_size_xl" type="button" data-close>Close</button>
        </div>
        <div class="project-search">
          <input
            type="text"
            class="hb-text-input hb-text-input_size_xl"
            aria-label="Search projects"
            placeholder="Search projects"
            autofocus
          />
        </div>
        <div class="project-results">
          <div role="group" aria-label="Projects">
            <button type="button" class="hb-list-item hb-list-item_size_xl">Atlas</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Beacon</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Cedar</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Dawn</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Field notes</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Horizon</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Island</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">North star</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Orchard</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">River</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">Spring</button>
            <button type="button" class="hb-list-item hb-list-item_size_xl">WorkspaceMigrationAndArchive2026</button>
          </div>
          <div role="status"></div>
          <button type="button" class="hb-button hb-button_view_outlined hb-button_size_xl" data-close>Cancel</button>
        </div>
      </div>
    </div>
  </div>
</dialog>
```

## States

| State  | Markup                              | Notes                                                                                          |
| ------ | ----------------------------------- | ---------------------------------------------------------------------------------------------- |
| Open   | no attribute or `data-state="open"` | Veil visible, panel at rest.                                                                   |
| Closed | `data-state="closed"`               | Veil fades out, panel translates out at the selected edge; consumers may also unmount instead. |

Use `data-side="bottom|top|start|end"` on the host for placement; omitting it uses the bottom edge. `data-snap="small|medium|large"` selects a fixed height. Without a snap, a horizontal panel follows its content and a side panel stretches vertically.

Set `--hb-sheet-panel-width` on the host or an ancestor to size a side panel’s column. Its shift follows the inline direction, with percentages measured against the column width.

## Public Tokens

| Token                               | Controls                                          |
| ----------------------------------- | ------------------------------------------------- |
| `--hb-sheet-visibility`             | Visibility value.                                 |
| `--hb-sheet-veil`                   | Veil color.                                       |
| `--hb-sheet-opacity`                | Veil opacity.                                     |
| `--hb-sheet-panel-width`            | Panel inline size, limited by the host.           |
| `--hb-sheet-panel-height`           | Panel block size, overriding the current snap.    |
| `--hb-sheet-panel-max-block`        | Panel max height.                                 |
| `--hb-sheet-panel-text-color`       | Panel text color.                                 |
| `--hb-sheet-panel-background`       | Panel background.                                 |
| `--hb-sheet-panel-radius`           | Exposed panel corner radius.                      |
| `--hb-sheet-panel-shadow`           | Panel shadow.                                     |
| `--hb-sheet-panel-shift`            | Panel translation along its active axis.          |
| `--hb-sheet-handle-width`           | Handle width.                                     |
| `--hb-sheet-handle-height`          | Handle height.                                    |
| `--hb-sheet-handle-margin`          | Handle margin.                                    |
| `--hb-sheet-handle-background`      | Handle color.                                     |
| `--hb-sheet-handle-radius`          | Handle corner radius.                             |
| `--hb-sheet-content-padding-inline` | Content inline padding (combined with safe-area). |

```html demo
<div class="hb-sheet" data-state="open" style="position: static; width: 360px; max-width: 100%; height: 160px">
  <div class="hb-sheet__panel" style="--hb-sheet-panel-radius: var(--hb-radius-l)">
    <div class="hb-sheet__handle" aria-hidden="true"></div>
    <div class="hb-sheet__content">
      <div style="padding-block: var(--hb-gap-3)">Smaller top radius</div>
    </div>
  </div>
</div>
```

## Behavior Boundary

The sheet block does not provide JavaScript behavior. The consumer owns:

- opening/closing and toggling `data-state`;
- swipe-to-dismiss and drag-to-resize gestures;
- scroll lock for the page behind the sheet;
- portal and stacking policy.

## Limits

Snap heights are CSS sizes. Drag thresholds, gestures, page scroll locking and portal placement belong to the consumer. The scrollable content slot must contain the final actions if they need to remain reachable in a short panel.
