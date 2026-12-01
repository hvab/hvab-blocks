# Dialog

Content layout for a modal: header, body, footer, and an optional close slot. This is a class composition, not a block-in-block import — `dialog` is placed inside [modal](../modal/README.md)'s `hb-modal__panel`, which supplies the surface (background/radius/shadow/scroll) while `dialog` supplies the inner structure and width.

## Usage

These standalone examples use `width: fit-content` and a container-width limit on the surface. In a live modal, the flex host supplies the surrounding layout; outside that host an ordinary block panel would stretch wider than its dialog.

```html demo
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: 100%">
  <div class="hb-dialog">
    <div class="hb-dialog__header">
      <div class="hb-dialog__title">Delete project</div>
    </div>
    <hr class="hb-dialog__divider" />
    <div class="hb-dialog__body">This action cannot be undone. All files will be removed.</div>
    <hr class="hb-dialog__divider" />
    <div class="hb-dialog__footer">
      <button type="button" class="hb-button hb-button_view_outlined">Cancel</button>
      <button type="button" class="hb-button hb-button_view_action">Delete</button>
    </div>
  </div>
</div>
```

## With close slot

```html demo
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: 100%">
  <div class="hb-dialog">
    <button type="button" class="hb-dialog__close hb-button hb-button_view_flat hb-button_size_s" aria-label="Close">
      ×
    </button>
    <div class="hb-dialog__header">
      <div class="hb-dialog__title">Invite teammates</div>
    </div>
    <div class="hb-dialog__body">Share an invite link with your team.</div>
    <div class="hb-dialog__footer">
      <button type="button" class="hb-button hb-button_view_action">Copy link</button>
    </div>
  </div>
</div>
```

## Long titles

Titles wrap even when a filename or identifier has no spaces. Keep the close control in its documented slot and use wrapping text inside the title.

```html demo
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: min(272px, 100%)">
  <div class="hb-dialog">
    <button type="button" class="hb-dialog__close hb-button hb-button_view_flat hb-button_size_s" aria-label="Close">
      ×
    </button>
    <div class="hb-dialog__header">
      <div class="hb-dialog__title">QuarterlyReportWithoutSpacesForTheEntireOrganization2026.pdf</div>
    </div>
    <div class="hb-dialog__body">Review the file before sharing.</div>
  </div>
</div>
```

## Footer actions

Place `hb-button` actions directly inside `hb-dialog__footer`. Below 480px of actual dialog width they stack at full width; from 480px they form an end-aligned row. The breakpoint matches the default dialog width and uses a named CSS size container, so a narrow dialog also stacks on a wide screen. Browsers without size-container queries keep the stacked layout.

Visual and keyboard order follow the DOM in both layouts. Labels wrap without truncation, including unbroken strings. Button sizes and `--hb-button-height` supply the minimum height; the footer lets buttons grow with their text. The footer's block padding and line height apply only to these direct button children. Use plain text or wrapping inline content, without consumer-side ellipsis or fixed-height text wrappers.

```html demo
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: min(272px, 100%)">
  <div class="hb-dialog">
    <div class="hb-dialog__header">
      <div class="hb-dialog__title">Reset theme</div>
    </div>
    <hr class="hb-dialog__divider" />
    <div class="hb-dialog__body">Restore the original theme settings?</div>
    <hr class="hb-dialog__divider" />
    <div class="hb-dialog__footer">
      <button type="button" class="hb-button hb-button_view_outlined">Keep my current theme settings</button>
      <button type="button" class="hb-button hb-button_view_action">Восстановить исходные настройки темы</button>
    </div>
  </div>
</div>
```

Keep dividers as direct children of the unpadded dialog root, between sections. They span the panel without negative margins, independently of `--hb-dialog-side-padding`.

## Sizes

Sizes control the dialog width; the surrounding panel width follows.

```html demo
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: 100%">
  <div class="hb-dialog hb-dialog_size_s"><div class="hb-dialog__body">Size s (480px)</div></div>
</div>
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: 100%">
  <div class="hb-dialog hb-dialog_size_m"><div class="hb-dialog__body">Size m (720px)</div></div>
</div>
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: 100%">
  <div class="hb-dialog hb-dialog_size_l"><div class="hb-dialog__body">Size l (900px)</div></div>
</div>
```

## Scrollable form

Put `hb-dialog_scroll_body` on the direct child of an `hb-modal__panel`. The panel constrains the form to its available height. Its body scrolls while the header and footer stay in place. In a custom panel the form inherits the panel’s maximum block size; use a definite length for that limit. Put the close control inside this header to reserve its width alongside a wrapping title. The ordinary dialog keeps its intrinsic height. This example uses the native modal for focus, Escape and return to the opener.

```html demo
<button type="button" class="hb-button hb-button_view_outlined hb-button_size_xl" id="export-settings-open">
  Edit export settings
</button>
<dialog class="hb-modal__panel" id="export-settings" aria-labelledby="export-settings-title">
  <form method="dialog" class="hb-dialog hb-dialog_scroll_body">
    <div class="hb-dialog__header">
      <div class="hb-dialog__title" id="export-settings-title">Workspace export and delivery settings</div>
      <button
        class="hb-dialog__close hb-button hb-button_view_flat hb-button_size_xl"
        type="button"
        aria-label="Close"
        data-dismiss
      >
        ×
      </button>
    </div>
    <div class="hb-dialog__body">
      <label class="hb-field">
        <span class="hb-field__label">Workspace name</span>
        <input class="hb-text-input" type="text" />
      </label>
      <label class="hb-field">
        <span class="hb-field__label">Owner</span>
        <input class="hb-text-input" type="text" />
      </label>
      <label class="hb-field">
        <span class="hb-field__label">Team</span>
        <input class="hb-text-input" type="text" />
      </label>
      <label class="hb-field">
        <span class="hb-field__label">Project</span>
        <input class="hb-text-input" type="text" />
      </label>
      <label class="hb-field">
        <span class="hb-field__label">Contact email</span>
        <input class="hb-text-input" type="email" />
      </label>
      <label class="hb-field">
        <span class="hb-field__label">Export folder</span>
        <input class="hb-text-input" type="text" />
      </label>
      <label class="hb-field">
        <span class="hb-field__label">Archive name</span>
        <input class="hb-text-input" type="text" />
      </label>
      <label class="hb-field">
        <span class="hb-field__label">Delivery notes</span>
        <input class="hb-text-input" type="text" />
      </label>
    </div>
    <div class="hb-dialog__footer">
      <button class="hb-button hb-button_view_outlined" data-dismiss type="button">Cancel</button>
      <button class="hb-button hb-button_view_action" value="save">Save export settings</button>
    </div>
  </form>
</dialog>
```

## Modifiers

| Modifier                | Values        | Default | Purpose                              |
| ----------------------- | ------------- | ------- | ------------------------------------ |
| `hb-dialog_size_*`      | `s`, `m`, `l` | `s`     | Dialog width.                        |
| `hb-dialog_scroll_body` | body          | off     | Restrict scrolling to the form body. |

## Public Tokens

| Token                                     | Controls                                                       |
| ----------------------------------------- | -------------------------------------------------------------- |
| `--hb-dialog-width`                       | Dialog width.                                                  |
| `--hb-dialog-side-padding`                | Inline padding of header/body/footer.                          |
| `--hb-dialog-header-gap`                  | Gap between a scrollable form title and its close control.     |
| `--hb-dialog-header-padding-top`          | Header top padding.                                            |
| `--hb-dialog-header-padding-bottom`       | Header bottom padding.                                         |
| `--hb-dialog-title-size`                  | Title font size.                                               |
| `--hb-dialog-title-weight`                | Title font weight.                                             |
| `--hb-dialog-title-line`                  | Title line height.                                             |
| `--hb-dialog-title-color`                 | Title color.                                                   |
| `--hb-dialog-body-padding-block`          | Body block padding.                                            |
| `--hb-dialog-footer-padding`              | Footer block padding.                                          |
| `--hb-dialog-footer-gap`                  | Gap between footer buttons.                                    |
| `--hb-dialog-footer-button-padding-block` | Block padding inside footer buttons; defaults to `--hb-gap-1`. |
| `--hb-dialog-footer-button-line`          | Footer button line height; defaults to `1.4`.                  |
| `--hb-dialog-line-width`                  | Divider thickness.                                             |
| `--hb-dialog-line-color`                  | Divider color.                                                 |
| `--hb-dialog-close-offset-block`          | Close slot offset from the top.                                |
| `--hb-dialog-close-offset-inline`         | Close slot offset from the end edge.                           |

```html demo
<div class="hb-modal__panel" style="width: fit-content; max-inline-size: 100%">
  <div class="hb-dialog" style="--hb-dialog-side-padding: var(--hb-gap-4)">
    <div class="hb-dialog__body">Narrow side padding</div>
  </div>
</div>
```

## Limits

For very small available heights, keep the title and actions short enough to leave room for at least one field. The `dialog`/`aria-modal` role placement (on `hb-modal__panel` or on `hb-dialog`) is a consumer decision.
