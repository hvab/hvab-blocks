# Definition list

Use a native description list to pair each property of an object with its value. At a list width of 24rem or more, terms and values form two columns. In narrower containers each term sits above its value.

## Usage

Group one `dt` and one or more `dd` elements in a `div` with `__item`. Use `__term` and `__value` on the corresponding elements. Additional values line up below the first. Wrap a long value in `__text` when it shares the row with a short label or action.

```html demo
<dl class="hb-definition-list">
  <div class="hb-definition-list__item">
    <dt class="hb-definition-list__term">Name</dt>
    <dd class="hb-definition-list__value">Quarterly report.pdf</dd>
  </div>
  <div class="hb-definition-list__item">
    <dt class="hb-definition-list__term">Folder</dt>
    <dd class="hb-definition-list__value">Projects</dd>
  </div>
  <div class="hb-definition-list__item">
    <dt class="hb-definition-list__term">Document ID</dt>
    <dd class="hb-definition-list__value">
      <span class="hb-definition-list__text">finance_quarterly_report_customer_workspace_2026_q4_final</span>
      <span class="hb-label hb-label_size_xs hb-label_theme_info">Shared</span>
    </dd>
  </div>
</dl>
```

See [Show details in the file menu](../popover/README.md#search-file-commands) for properties updated by a command.

## Narrow container

```html demo
<dl class="hb-definition-list" style="max-inline-size: 16rem">
  <div class="hb-definition-list__item">
    <dt class="hb-definition-list__term">Document ID</dt>
    <dd class="hb-definition-list__value">
      <span class="hb-definition-list__text">finance_quarterly_report_customer_workspace_2026_q4_final</span>
      <span class="hb-label hb-label_size_xs hb-label_theme_info">Shared</span>
    </dd>
  </div>
</dl>
```

## Public tokens

| Token                                                                 | Controls                                 |
| --------------------------------------------------------------------- | ---------------------------------------- |
| `--hb-definition-list-gap`                                            | Space between properties.                |
| `--hb-definition-list-column-gap`                                     | Space between columns.                   |
| `--hb-definition-list-value-gap`                                      | Space between a value and its accessory. |
| `--hb-definition-list-term-width`                                     | Term column width in the wide layout.    |
| `--hb-definition-list-term-color`, `--hb-definition-list-value-color` | Text colors.                             |

## Limits

The list has no modifiers or interactive states. It inherits typography and needs an available inline size for its container query. Without container queries the stacked layout remains. Keep the term column and any accessory small enough to leave room for the value. The consumer manages updates, button actions and announcements. Keep live feedback separate from the list.
