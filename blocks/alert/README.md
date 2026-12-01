# Alert

Inline notification banner (not a toast), themed by semantic role. `__icon` and `__close` are slots for `hb-icon`/`hb-spin` and a close button; their behavior belongs to the consumer.

## Usage

```html demo
<div class="hb-alert" role="alert">
  <div class="hb-alert__content">
    <div class="hb-alert__message">Changes are saved automatically.</div>
  </div>
</div>
```

## With title and icon

```html demo
<div class="hb-alert hb-alert_theme_info" role="alert">
  <svg class="hb-alert__icon hb-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path fill="currentColor" d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 4h1v1H8V5zm0 2h1v4H8V7z" />
  </svg>
  <div class="hb-alert__content">
    <div class="hb-alert__title">Heads up</div>
    <div class="hb-alert__message">A new version is available.</div>
  </div>
</div>
```

## With actions and close

```html demo
<div class="hb-alert hb-alert_theme_warning" role="alert">
  <div class="hb-alert__content">
    <div class="hb-alert__title">Storage almost full</div>
    <div class="hb-alert__message">You are using 92% of your quota.</div>
    <div class="hb-alert__actions">
      <button type="button" class="hb-button hb-button_view_outlined hb-button_size_s">Dismiss</button>
      <button type="button" class="hb-button hb-button_view_normal hb-button_size_s">Upgrade</button>
    </div>
  </div>
  <button type="button" class="hb-alert__close hb-button hb-button_view_flat hb-button_size_s" aria-label="Close">
    ×
  </button>
</div>
```

## Themes

```html demo
<div class="hb-alert" role="alert">
  <div class="hb-alert__content"><div class="hb-alert__message">Normal</div></div>
</div>
<div class="hb-alert hb-alert_theme_info" role="alert">
  <div class="hb-alert__content"><div class="hb-alert__message">Info</div></div>
</div>
<div class="hb-alert hb-alert_theme_success" role="alert">
  <div class="hb-alert__content"><div class="hb-alert__message">Success</div></div>
</div>
<div class="hb-alert hb-alert_theme_warning" role="alert">
  <div class="hb-alert__content"><div class="hb-alert__message">Warning</div></div>
</div>
<div class="hb-alert hb-alert_theme_danger" role="alert">
  <div class="hb-alert__content"><div class="hb-alert__message">Danger</div></div>
</div>
```

## Sizes

Small, default and large change padding, spacing and typography through the same public roles. The title is optional.

```html demo
<div class="hb-alert hb-alert_size_s hb-alert_theme_info" role="status">
  <div class="hb-alert__content">
    <div class="hb-alert__message">Files are synced.</div>
  </div>
</div>
<div class="hb-alert hb-alert_theme_info" role="status">
  <div class="hb-alert__content">
    <div class="hb-alert__title">Sync complete</div>
    <div class="hb-alert__message">Files are synced.</div>
  </div>
</div>
<div class="hb-alert hb-alert_size_l hb-alert_theme_info" role="status">
  <div class="hb-alert__content">
    <div class="hb-alert__title">Sync complete</div>
    <div class="hb-alert__message">Files are synced.</div>
  </div>
</div>
```

## Responsive actions

The sidebar and workspace show the same warning at different widths. Resize the workspace using the slider. The inline layout groups title and message in `__body`. When that group's preferred width and the actions fit, they share a row. Otherwise the actions move below the message and wrap between buttons. Direct `.hb-button` children of `__actions` also wrap long labels within each button. Custom action controls should allow their labels to wrap.

```html demo
<label class="alert-width"
  >Workspace width
  <input type="range" min="14" max="58" value="58" step="1" aria-controls="workspace-alert" />
</label>
<div class="alert-columns">
  <section class="alert-column alert-column-sidebar">
    <h3 class="hb-text hb-text_typography_subheader-2">Sidebar</h3>
    <div class="alert-example" id="sidebar-alert">
      <div class="hb-alert hb-alert_layout_inline hb-alert_theme_warning" role="alert">
        <svg class="hb-alert__icon hb-icon" viewBox="0 0 16 16" aria-hidden="true">
          <path fill="currentColor" d="M8 1 0 15h16zm-1 5h2v4H7zm0 5h2v2H7z" />
        </svg>
        <div class="hb-alert__content">
          <div class="hb-alert__body">
            <div class="hb-alert__title">Storage almost full</div>
            <div class="hb-alert__message">Your workspace is using 92% of its storage.</div>
          </div>
          <div class="hb-alert__actions">
            <button type="button" class="hb-button hb-button_view_outlined" data-storage="usage">
              Review storage usage
            </button>
            <button type="button" class="hb-button hb-button_view_normal" data-storage="cleanup">
              View cleanup suggestions
            </button>
          </div>
        </div>
        <button
          type="button"
          class="hb-alert__close hb-button hb-button_view_flat"
          aria-label="Dismiss storage warning"
        >
          ×
        </button>
      </div>
      <button type="button" class="alert-restore hb-button hb-button_view_outlined" hidden>Show storage warning</button>
      <output class="alert-result" aria-live="polite"></output>
    </div>
  </section>
  <section class="alert-column alert-column-workspace">
    <h3 class="hb-text hb-text_typography_subheader-2">Workspace</h3>
    <div class="alert-example" id="workspace-alert">
      <div class="hb-alert hb-alert_layout_inline hb-alert_theme_warning" role="alert">
        <svg class="hb-alert__icon hb-icon" viewBox="0 0 16 16" aria-hidden="true">
          <path fill="currentColor" d="M8 1 0 15h16zm-1 5h2v4H7zm0 5h2v2H7z" />
        </svg>
        <div class="hb-alert__content">
          <div class="hb-alert__body">
            <div class="hb-alert__title">Storage almost full</div>
            <div class="hb-alert__message">Your workspace is using 92% of its storage.</div>
          </div>
          <div class="hb-alert__actions">
            <button type="button" class="hb-button hb-button_view_outlined" data-storage="usage">
              Review storage usage
            </button>
            <button type="button" class="hb-button hb-button_view_normal" data-storage="cleanup">
              View cleanup suggestions
            </button>
          </div>
        </div>
        <button
          type="button"
          class="hb-alert__close hb-button hb-button_view_flat"
          aria-label="Dismiss storage warning"
        >
          ×
        </button>
      </div>
      <button type="button" class="alert-restore hb-button hb-button_view_outlined" hidden>Show storage warning</button>
      <output class="alert-result" aria-live="polite"></output>
    </div>
  </section>
</div>
```

## Modifiers

| Modifier                 | Values                                 | Default | Purpose                                         |
| ------------------------ | -------------------------------------- | ------- | ----------------------------------------------- |
| `hb-alert_size_*`        | `s`, `l`                               | `m`     | Padding, gaps and type scale.                   |
| `hb-alert_layout_inline` | `inline`                               | stacked | Place actions beside the message when they fit. |
| `hb-alert_theme_*`       | `info`, `success`, `warning`, `danger` | neutral | Background color role.                          |

## Public Tokens

| Token                             | Controls                                              |
| --------------------------------- | ----------------------------------------------------- |
| `--hb-alert-body-basis`           | Preferred message width in the inline layout (12rem). |
| `--hb-alert-action-padding-block` | Block padding of inline-layout action buttons.        |
| `--hb-alert-padding-block`        | Block padding.                                        |
| `--hb-alert-padding-inline`       | Inline padding.                                       |
| `--hb-alert-radius`               | Corner radius.                                        |
| `--hb-alert-background`           | Background color.                                     |
| `--hb-alert-icon-gap`             | Gap next to `__icon` and `__close`.                   |
| `--hb-alert-title-indent`         | Space between `__title` and `__message`.              |
| `--hb-alert-actions-indent`       | Gap between the message and actions.                  |
| `--hb-alert-actions-gap`          | Gap between action buttons.                           |
| `--hb-alert-title-color`          | Title color.                                          |
| `--hb-alert-title-size`           | Title font size.                                      |
| `--hb-alert-title-weight`         | Title font weight.                                    |
| `--hb-alert-title-line`           | Title line height.                                    |
| `--hb-alert-message-color`        | Message color.                                        |
| `--hb-alert-message-size`         | Message font size.                                    |
| `--hb-alert-message-line`         | Message line height.                                  |

```html demo
<div class="hb-alert" role="alert" style="--hb-alert-background: var(--hb-color-base-generic-hover)">
  <div class="hb-alert__content"><div class="hb-alert__message">Custom background</div></div>
</div>
```

## Limits

The consumer provides the appropriate announcement semantics, action handlers and dismiss/restore behavior. The base layout keeps actions below the message. The inline layout adapts to its own available width without a viewport or container-query threshold.
