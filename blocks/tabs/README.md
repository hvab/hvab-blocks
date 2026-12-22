# Tabs

Tab list skin: `hb-tabs` is the tablist itself, `__tab` are its items (`<button role="tab">` or `<a>`). Panel switching, keyboard navigation, and `aria-controls` are consumer/headless-lib behavior — panels hide via native `hidden`.

## Usage

```html demo
<div class="hb-tabs" role="tablist" aria-label="Sections">
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="true">Overview</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Details</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">History</button>
</div>
```

## Sizes

```html demo
<div class="hb-tabs" role="tablist" aria-label="Sizes m">
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="true">m</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Tab</button>
</div>
<div class="hb-tabs hb-tabs_size_l" role="tablist" aria-label="Sizes l">
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="true">l</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Tab</button>
</div>
<div class="hb-tabs hb-tabs_size_xl" role="tablist" aria-label="Sizes xl">
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="true">xl</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Tab</button>
</div>
```

## Overflow

```html demo
<div class="hb-tabs hb-tabs_overflow_scroll" role="tablist" aria-label="Many sections" style="max-width: 240px">
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="true">Overview</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Details</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">History</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Settings</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Activity</button>
</div>
```

## Overflow menu

Use the width control to resize the workspace. More lists the sections that do not fit. Choosing one brings its tab into the row and focuses it. Left/Right and Home/End select visible tabs. In More, use Up/Down, Home/End and Enter. Escape returns to More. Disabled sections remain unavailable.

The menu uses [list items](../list-item/README.md) with the `menuitem` role. Choosing an enabled row changes the selection and closes More. Escape or pressing More again closes the menu at the trigger. Tab and Shift+Tab leave the menu in the corresponding direction from More. An outside press dismisses it without restoring focus. Dismissal preserves the selected tab. If resizing hides a focused menu row, focus returns to More or, when all sections fit, the selected tab.

Decorative icons use `__icon` with `hb-icon`. Counters use `__counter` with `hb-label`; a zero is meaningful and remains part of the accessible name. A long selected name may truncate in the row; the panel displays its full heading.

```html demo
<label class="workspace-width"
  >Workspace width
  <input type="range" min="14" max="62" value="30" step="1" aria-controls="workspace-sections" />
</label>
<div class="workspace-sections" id="workspace-sections">
  <div class="workspace-tab-row">
    <div class="hb-tabs" role="tablist" aria-label="Workspace sections">
      <button
        type="button"
        class="hb-tabs__tab"
        role="tab"
        id="workspace-tab-overview"
        aria-controls="workspace-panel-overview"
        aria-selected="true"
        tabindex="0"
      >
        <svg class="hb-tabs__icon hb-icon" viewBox="0 0 16 16" aria-hidden="true">
          <path fill="currentColor" d="M1 2h6v5H1zm8 0h6v5H9zM1 9h6v5H1zm8 0h6v5H9z" />
        </svg>
        <span class="workspace-tab-label">Overview</span>
      </button>
      <button
        type="button"
        class="hb-tabs__tab"
        role="tab"
        id="workspace-tab-issues"
        aria-controls="workspace-panel-issues"
        aria-selected="false"
        tabindex="-1"
      >
        <span class="workspace-tab-label">Issues</span>
        <span class="hb-tabs__counter hb-label hb-label_size_xs">0</span>
      </button>
      <button
        type="button"
        class="hb-tabs__tab"
        role="tab"
        id="workspace-tab-activity"
        aria-controls="workspace-panel-activity"
        aria-selected="false"
        tabindex="-1"
      >
        <span class="workspace-tab-label">Activity</span>
        <span class="hb-tabs__counter hb-label hb-label_size_xs">12</span>
      </button>
      <button
        type="button"
        class="hb-tabs__tab"
        role="tab"
        id="workspace-tab-reports"
        aria-controls="workspace-panel-reports"
        aria-selected="false"
        tabindex="-1"
      >
        <span class="workspace-tab-label">Reports and performance analysis</span>
      </button>
      <button
        type="button"
        class="hb-tabs__tab"
        role="tab"
        id="workspace-tab-settings"
        aria-controls="workspace-panel-settings"
        aria-selected="false"
        tabindex="-1"
      >
        <span class="workspace-tab-label">Settings</span>
      </button>
      <button
        type="button"
        class="hb-tabs__tab"
        role="tab"
        id="workspace-tab-archive"
        aria-controls="workspace-panel-archive"
        aria-selected="false"
        tabindex="-1"
        disabled
      >
        <span class="workspace-tab-label">Archive</span>
      </button>
    </div>
    <button
      type="button"
      class="workspace-more hb-button hb-button_view_outlined"
      aria-haspopup="menu"
      aria-expanded="false"
      aria-controls="workspace-menu"
      hidden
    >
      More
    </button>
  </div>
  <div class="workspace-menu hb-popover" role="menu" aria-label="More sections" id="workspace-menu" hidden></div>
  <section role="tabpanel" id="workspace-panel-overview" aria-labelledby="workspace-tab-overview" tabindex="0">
    <strong>Overview</strong>
    <p>Your workspace is up to date.</p>
  </section>
  <section role="tabpanel" id="workspace-panel-issues" aria-labelledby="workspace-tab-issues" tabindex="0" hidden>
    <strong>Issues</strong>
    <p>There are no open issues.</p>
  </section>
  <section role="tabpanel" id="workspace-panel-activity" aria-labelledby="workspace-tab-activity" tabindex="0" hidden>
    <strong>Activity</strong>
    <p>Twelve changes were recorded this week.</p>
  </section>
  <section role="tabpanel" id="workspace-panel-reports" aria-labelledby="workspace-tab-reports" tabindex="0" hidden>
    <strong>Reports and performance analysis</strong>
    <p>Compare traffic and response times across releases.</p>
  </section>
  <section role="tabpanel" id="workspace-panel-settings" aria-labelledby="workspace-tab-settings" tabindex="0" hidden>
    <strong>Settings</strong>
    <p>Manage workspace preferences.</p>
  </section>
  <section role="tabpanel" id="workspace-panel-archive" aria-labelledby="workspace-tab-archive" tabindex="0" hidden>
    <strong>Archive</strong>
    <p>Archived workspaces are read-only.</p>
  </section>
</div>
```

## State Examples

```html demo
<div class="hb-tabs" role="tablist" aria-label="States">
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="true">Active</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Idle</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false" disabled>Disabled</button>
  <a class="hb-tabs__tab" role="tab" data-state="active" href="#">Headless active</a>
</div>
```

## Modifiers

| Modifier                  | Values    | Default | Purpose                                |
| ------------------------- | --------- | ------- | -------------------------------------- |
| `hb-tabs_size_*`          | `l`, `xl` | `m`     | Item height, gap, and font size.       |
| `hb-tabs_overflow_scroll` | flag      | wrap    | Horizontal scroll instead of wrapping. |

## States

| State    | Markup                                                   | Notes                                          |
| -------- | -------------------------------------------------------- | ---------------------------------------------- |
| Active   | `[aria-selected="true"]`, `[data-state="active"]`        | Brand underline and primary text color.        |
| Disabled | `:disabled`, `[aria-disabled="true"]`, `[data-disabled]` | Hint text color, no hover/active color change. |

## Public Tokens

Text roles resolve on each tab: idle reads `--hb-tabs-text-color`; hover and selected read `--hb-tabs-text-color-active`, even when both tokens are set. These overrides work on ancestors or individual tabs. Disabled takes priority over both roles and keeps `--hb-color-text-hint`, including while hovered or selected. A selected disabled tab keeps its underline; focus styling remains independent.

| Token                         | Controls                                 |
| ----------------------------- | ---------------------------------------- |
| `--hb-tabs-item-height`       | Tab height.                              |
| `--hb-tabs-content-gap`       | Gap between the label, icon and counter. |
| `--hb-tabs-item-gap`          | Gap between tabs.                        |
| `--hb-tabs-indicator-width`   | Active underline thickness.              |
| `--hb-tabs-indicator-color`   | Active underline color.                  |
| `--hb-tabs-line-width`        | Baseline (tablist bottom border) width.  |
| `--hb-tabs-line-color`        | Baseline color.                          |
| `--hb-tabs-font-size`         | Tab font size.                           |
| `--hb-tabs-text-color`        | Idle tab text color.                     |
| `--hb-tabs-text-color-active` | Hover/active tab text color.             |
| `--hb-tabs-focus-ring-width`  | Focus outline width.                     |
| `--hb-tabs-focus-ring-color`  | Focus outline color.                     |
| `--hb-tabs-focus-ring-offset` | Focus outline offset.                    |

```html demo
<div
  class="hb-tabs"
  role="tablist"
  aria-label="Custom color"
  style="
    --hb-tabs-indicator-color: var(--hb-color-text-positive-contrast);
    --hb-tabs-text-color: var(--hb-color-text-complementary);
    --hb-tabs-text-color-active: var(--hb-color-text-positive-contrast);
  "
>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="true">Active</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false">Idle</button>
  <button type="button" class="hb-tabs__tab" role="tab" aria-selected="false" disabled>Disabled</button>
</div>
```

## Limits

The scroll modifier is CSS-only. Measuring tabs, managing More, connecting panels and implementing keyboard navigation belong to the consumer. The catalogue demonstrates these behaviors in the workspace example.
