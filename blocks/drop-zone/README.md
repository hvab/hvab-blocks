# Drop zone

A label that opens a native file picker. The consumer handles file drops, validation and feedback.

## CSV import

Choose a file or drag one here. The catalogue simulates progress locally over HTTP. It never reads file contents, saves files or sends them anywhere. Disabling import or choosing another file cancels the previous simulation.

```html demo
<div class="csv-import">
  <label class="hb-checkbox hb-checkbox_size_l">
    <input class="hb-checkbox__control" type="checkbox" />
    <span class="hb-checkbox__box" aria-hidden="true"></span>
    <span class="hb-checkbox__label">Disable import</span>
  </label>
  <label class="hb-drop-zone">
    <strong id="csv-label">Choose a CSV file</strong>
    <span id="csv-hint">Or drop one CSV file here.</span>
    <input
      type="file"
      class="hb-drop-zone__control"
      accept=".csv,text/csv"
      aria-labelledby="csv-label"
      aria-describedby="csv-hint csv-error"
    />
  </label>
  <div role="alert">
    <div class="hb-alert hb-alert_theme_danger" hidden>
      <div class="hb-alert__content">
        <div class="hb-alert__message" id="csv-error"></div>
      </div>
    </div>
  </div>
  <div
    class="hb-progress"
    role="progressbar"
    aria-label="CSV import"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow="0"
    hidden
  >
    <div class="hb-progress__item"></div>
  </div>
  <div role="status"></div>
</div>
```

## Anatomy and states

Wrap a named `input[type="file"].hb-drop-zone__control` and its visible instructions in `label.hb-drop-zone`. The transparent input fills the label and remains keyboard accessible. Keep other controls outside. Type inherits from the host. There are no modifiers.

| State          | Markup                                                    | Result                                                                                              |
| -------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Idle           | No drag attribute                                         | Dashed border.                                                                                      |
| Error          | `aria-invalid="true"` on the input                        | Invalid border. Associate an error message with the input.                                          |
| Drag           | `data-drag="valid"` or `data-drag="invalid"` on the label | Solid border and state background override the previous result during the drag. Include a text cue. |
| Disabled       | Native `disabled` on the input                            | Takes precedence over errors and drags. Prevent file drops in the consumer.                         |
| Keyboard focus | `:focus-visible` on the input                             | Outline on the whole label, including during errors.                                                |

## Import rules

- Handle only drags containing files. A single `text/csv` item can be accepted immediately. Multiple files exceed the limit. Other MIME types stay neutral until a filename is available. Clear the drag state on exit and drop.
- Apply one rule to the picker and drop. Accept exactly one file with MIME type `text/csv` or a case-insensitive `.csv` extension, even when the MIME type is empty. The picker’s `accept` is a hint. A real importer must validate the contents separately.
- Show the filename as plain text. Reset the picker after handling the selection so the same file can be selected again. Use an [alert](../alert/README.md) for errors and mirror the [progress](../progress/README.md) fill in `aria-valuenow`.

## Public tokens

| Token                                                                                                                                     | Controls                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `--hb-drop-zone-padding`, `--hb-drop-zone-gap`                                                                                            | Space inside the label and between its lines.                                                       |
| `--hb-drop-zone-radius`, `--hb-drop-zone-border-width`                                                                                    | Border geometry.                                                                                    |
| `--hb-drop-zone-text-color`, `--hb-drop-zone-text-color-disabled`                                                                         | Enabled and disabled text. Disabled border follows the text (GrayText by default in forced colors). |
| `--hb-drop-zone-border-color`, `--hb-drop-zone-border-color-valid`, `--hb-drop-zone-border-color-invalid`                                 | Idle, valid drag and error or invalid drag borders.                                                 |
| `--hb-drop-zone-background`, `--hb-drop-zone-background-valid`, `--hb-drop-zone-background-invalid`, `--hb-drop-zone-background-disabled` | Default, valid drag, invalid drag and disabled surfaces.                                            |
| `--hb-drop-zone-focus-ring-width`, `--hb-drop-zone-focus-ring-color`, `--hb-drop-zone-focus-ring-offset`                                  | Keyboard focus outline.                                                                             |
