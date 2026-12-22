# Tooltip

Overlay skin for a small contextual hint. The block styles the bubble, optional arrow, visibility state, and side-dependent arrow placement. Positioning, mounting, delay, collision handling, and `aria-describedby` wiring stay in the consumer or a positioning library such as Floating UI.

## Usage

Render a tooltip near its anchor and position it from consumer code. Use `role="tooltip"` and connect it to the trigger with `aria-describedby` when the tooltip describes a control.

```html
<button type="button" class="hb-button hb-button_view_outlined" aria-describedby="save-tip">Save</button>
<span id="save-tip" class="hb-tooltip" role="tooltip" data-side="top">
  Saves the current draft
  <span class="hb-tooltip__arrow"></span>
</span>
```

## Anatomy

| Part                   | Required | Purpose                                                                  |
| ---------------------- | -------- | ------------------------------------------------------------------------ |
| `.hb-tooltip`          | Yes      | Tooltip bubble.                                                          |
| `.hb-tooltip__arrow`   | No       | Side-aware arrow. Requires `data-side` on the root.                      |
| `.hb-tooltip__excerpt` | No       | Optional limited-line text preview. Keep the arrow outside this element. |

```html demo
<span class="hb-tooltip" role="tooltip">Tooltip without arrow</span>
<span class="hb-tooltip" role="tooltip" data-side="top">
  Tooltip with arrow
  <span class="hb-tooltip__arrow"></span>
</span>
```

## Side

`data-side` describes the side where the tooltip content is placed relative to the trigger. The arrow is drawn on the opposite edge of the bubble.

```html demo
<span class="hb-tooltip" role="tooltip" data-side="top">Top<span class="hb-tooltip__arrow"></span></span>
<span class="hb-tooltip" role="tooltip" data-side="right">Right<span class="hb-tooltip__arrow"></span></span>
<span class="hb-tooltip" role="tooltip" data-side="bottom">Bottom<span class="hb-tooltip__arrow"></span></span>
<span class="hb-tooltip" role="tooltip" data-side="left">Left<span class="hb-tooltip__arrow"></span></span>
```

## Narrow containers

Keep a tooltip brief and noninteractive. Bound its width using `--hb-tooltip-max-width` and the space available at the placed bubble. The existing text wrapping can break a long filename; keep standalone hints fully readable without scrolling. Longer explanations or content with actions belong in a popover or dialog.

This static preview uses a 320px container and 16px gutters. The percentage is relative to that positioned container. Real positioning code must supply the available dimensions for the chosen side, including room for an arrow when present, and update them on resize or placement changes. A width limit alone cannot guarantee that an arbitrary tooltip fits vertically.

```html demo
<div style="position: relative; width: 320px; max-width: 100%; height: 140px">
  <span
    class="hb-tooltip"
    role="tooltip"
    style="
      --hb-tooltip-max-width: min(360px, calc(100% - 32px));
      position: absolute;
      inset-block-start: 16px;
      inset-inline-start: 16px;
      display: block;
      width: max-content;
    "
  >
    Saves theme_configuration_production_customer_workspace_2026.json.
  </span>
</div>
```

The preview is always visible to demonstrate geometry; it does not implement a trigger. Use the `aria-describedby` association shown in Usage and consumer-owned keyboard/pointer show and dismiss behavior on a real control.

## Float surface and line limit

Use `.hb-tooltip_view_float` for a floating surface with primary text. Its arrow follows the same background override as the bubble. Short hints can use either surface.

```html demo
<span class="hb-tooltip" role="tooltip" data-side="top"> Draft saved<span class="hb-tooltip__arrow"></span> </span>
<span class="hb-tooltip hb-tooltip_view_float" role="tooltip" data-side="top">
  Draft saved<span class="hb-tooltip__arrow"></span>
</span>
```

An import screen can show a limited preview beside a separate **Import details** disclosure. Keep the full explanation there for keyboard and touch users. Without `.hb-tooltip__excerpt`, the tooltip wraps in full. The excerpt accepts a positive integer line count and defaults to two lines. Only the text is clipped, so the arrow remains visible. Keep actions outside the tooltip.

```html demo
<div style="display: flex; flex-wrap: wrap; align-items: start; gap: var(--hb-gap-4)">
  <div class="hb-tooltip" role="tooltip" style="width: 18rem; --hb-tooltip-max-width: 100%">
    Import theme_configuration_production_customer_workspace_2026.json to replace the draft settings. Published settings
    stay available until you publish the draft.
  </div>
  <div
    style="display: grid; grid-template-columns: minmax(0, 1fr); width: 18rem; max-width: 100%; gap: var(--hb-gap-2)"
  >
    <div
      id="import-tip"
      class="hb-tooltip hb-tooltip_view_float"
      role="tooltip"
      data-side="top"
      style="--hb-tooltip-max-width: 100%"
    >
      <span class="hb-tooltip__excerpt">
        Import theme_configuration_production_customer_workspace_2026.json to replace the draft settings. Published
        settings stay available until you publish the draft.
      </span>
      <span class="hb-tooltip__arrow"></span>
    </div>
    <details class="hb-accordion">
      <summary class="hb-accordion__summary" aria-describedby="import-tip">Import details</summary>
      <p class="hb-accordion__content" style="overflow-wrap: anywhere">
        Import theme_configuration_production_customer_workspace_2026.json to replace the draft settings. Published
        settings stay available until you publish the draft.
      </p>
    </details>
  </div>
</div>
```

## Shared delay

The catalogue groups three [icon](../icon/README.md) buttons. Their names are available without a tooltip. Pointer hover waits 500 ms for the first hint. The next opens immediately if a hint is showing or closed less than 300 ms ago. Keyboard focus always shows the hint immediately. Only one hint is visible at a time.

- Moving the pointer off the button and its hint dismisses a hover hint or cancels a pending one. Tab and Shift+Tab follow the normal focus order, dismissing the previous hint.
- Escape cancels or hides the hint without moving focus. An outside press dismisses it and follows normal pointer focus. Hints have no actions or separate close control.
- Pressing a button toggles its formatting state. Dismissing a hint preserves those choices.

```html demo
<div class="format-tools" role="group" aria-label="Text formatting">
  <span>
    <button
      type="button"
      class="hb-button hb-button_view_outlined hb-button_size_xl"
      aria-label="Bold"
      aria-pressed="false"
      aria-describedby="bold-tip"
    >
      <svg
        class="hb-icon hb-icon_size_l"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        aria-hidden="true"
      >
        <path d="M5 10V3h6a3.5 3.5 0 0 1 0 7H5v7h7a3.5 3.5 0 0 0 0-7h-1" />
      </svg>
    </button>
    <span class="hb-tooltip" id="bold-tip" role="tooltip" hidden>Toggle bold</span>
  </span>
  <span>
    <button
      type="button"
      class="hb-button hb-button_view_outlined hb-button_size_xl"
      aria-label="Italic"
      aria-pressed="false"
      aria-describedby="italic-tip"
    >
      <svg
        class="hb-icon hb-icon_size_l"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M8 3h8m-4 0L8 17m-4 0h8" />
      </svg>
    </button>
    <span class="hb-tooltip" id="italic-tip" role="tooltip" hidden>Toggle italics</span>
  </span>
  <span>
    <button
      type="button"
      class="hb-button hb-button_view_outlined hb-button_size_xl"
      aria-label="Underline"
      aria-pressed="false"
      aria-describedby="underline-tip"
    >
      <svg
        class="hb-icon hb-icon_size_l"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M5 2v6a5 5 0 0 0 10 0V2M3 17h14" />
      </svg>
    </button>
    <span class="hb-tooltip" id="underline-tip" role="tooltip" hidden>Toggle underline</span>
  </span>
</div>
```

## States

| State  | Markup                              | Notes                                                                           |
| ------ | ----------------------------------- | ------------------------------------------------------------------------------- |
| Open   | no attribute or `data-state="open"` | The tooltip is visible by default.                                              |
| Closed | `data-state="closed"`               | Sets `visibility: hidden` and `opacity: 0`. Consumers may also unmount instead. |

```html demo
<span class="hb-tooltip" role="tooltip" data-state="open">Open</span>
<span class="hb-tooltip" role="tooltip" data-state="closed">Closed</span>
```

## Public Tokens

Override public tokens on the tooltip itself or on an ancestor. Do not set private `--_tooltip-*` variables from consumer code.

| Token                         | Controls                               |
| ----------------------------- | -------------------------------------- |
| `--hb-tooltip-max-width`      | Maximum bubble width.                  |
| `--hb-tooltip-padding-block`  | Block padding.                         |
| `--hb-tooltip-padding-inline` | Inline padding.                        |
| `--hb-tooltip-radius`         | Border radius.                         |
| `--hb-tooltip-font-size`      | Font size.                             |
| `--hb-tooltip-line`           | Line height.                           |
| `--hb-tooltip-font-weight`    | Font weight.                           |
| `--hb-tooltip-text-color`     | Text color.                            |
| `--hb-tooltip-background`     | Bubble and arrow background.           |
| `--hb-tooltip-shadow`         | Bubble shadow.                         |
| `--hb-tooltip-lines`          | Maximum lines in the optional excerpt. |
| `--hb-tooltip-arrow-size`     | Arrow square size before rotation.     |
| `--hb-tooltip-visibility`     | Visibility value.                      |
| `--hb-tooltip-opacity`        | Opacity value.                         |

```html demo
<span
  class="hb-tooltip"
  role="tooltip"
  data-side="top"
  style="
    --hb-tooltip-background: var(--hb-color-text-danger);
    --hb-tooltip-text-color: var(--hb-color-text-brand-contrast);
    --hb-tooltip-radius: var(--hb-radius-l);
  "
>
  Danger background
  <span class="hb-tooltip__arrow"></span>
</span>
```

## Behavior Boundary

The tooltip block does not provide JavaScript behavior. The consumer owns:

- trigger events and delays;
- mounting and unmounting;
- coordinates, flip, shift, and collision handling;
- portal and stacking policy;
- `aria-describedby` and focus behavior.

## Visual Notes

The default surface uses the inverse brand pair: `--hb-color-base-brand` with `--hb-color-text-brand-contrast`. This keeps the tooltip distinct from the page in both light and dark schemes, so the arrow can be a simple solid diamond without a border.

The arrow center overlaps the bubble by 1px. This hides side corners and leaves only the tip outside the bubble.

## Limits

A line-limited tooltip is a preview. Supply a separate, persistent way to read the explanation in full. Use a popover or dialog for interactive content.
