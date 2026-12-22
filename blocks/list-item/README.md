# List item

A wrapping row for a command or a choice. Give the host its native semantics or the role required by its parent. The row supplies layout and visual states. The consumer supplies selection, keyboard navigation, focus and activation.

## Usage

A plain button needs only the root class. Add a decorative `__icon`, a flexible `__title` and a compact `__trailing` slot for a count or shortcut. Wrap the title and an optional `__description` together in `__content`. A simple title can be a direct child.

```html demo
<div>
  <button class="hb-list-item" type="button">New folder</button>
  <button class="hb-list-item" type="button">
    <svg class="hb-list-item__icon hb-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M1 3h6l2 2h6v9H1z" />
    </svg>
    <span class="hb-list-item__content">
      <span class="hb-list-item__title">Projects</span>
      <span class="hb-list-item__description">Shared with the team</span>
    </span>
    <span class="hb-list-item__trailing hb-label hb-label_size_xs">12</span>
  </button>
  <button class="hb-list-item" type="button" disabled>Delete folder</button>
</div>
```

See [file commands](../popover/README.md#search-file-commands) for an active descendant and [overflow tabs](../tabs/README.md#overflow-menu) for focus moving between rows.

## Selection and highlight

These static options illustrate independent selection and keyboard highlight. Include the same `__check` on every option. It reserves space even while hidden. Keep decorative marks out of the accessible name. In a live listbox expose its current option through focus or `aria-activedescendant` and keep that reference valid.

```html demo
<div role="listbox" aria-label="Folders">
  <div class="hb-list-item" role="option" aria-selected="true">
    <span class="hb-list-item__check" aria-hidden="true">✓</span>
    <span class="hb-list-item__title">Inbox</span>
  </div>
  <div class="hb-list-item" role="option" aria-selected="false" data-highlighted>
    <span class="hb-list-item__check" aria-hidden="true">✓</span>
    <span class="hb-list-item__title">Projects</span>
  </div>
  <div class="hb-list-item" role="option" aria-selected="false" aria-disabled="true">
    <span class="hb-list-item__check" aria-hidden="true">✓</span>
    <span class="hb-list-item__title">Archive</span>
  </div>
</div>
```

## Sizes and overrides

`hb-list-item_size_s`, `_size_m` (default), `_size_l` and `_size_xl` use the corresponding control height, inline padding and radius. XL uses body 2. Apply `hb-list-item_heading` to a noninteractive group heading for a heavier label without a hover effect. Both groups below use the same markup. The second parent overrides the geometry of every row including the heading.

```html demo
<div class="row-comparison">
  <section aria-labelledby="row-defaults">
    <h3 class="hb-list-item hb-list-item_heading" id="row-defaults">Defaults</h3>
    <button type="button" class="hb-list-item">Default row</button>
    <button type="button" class="hb-list-item hb-list-item_size_s">Small</button>
    <button type="button" class="hb-list-item hb-list-item_size_m">Medium</button>
    <button type="button" class="hb-list-item hb-list-item_size_l">Large</button>
    <button type="button" class="hb-list-item hb-list-item_size_xl">Extra large</button>
  </section>
  <section
    aria-labelledby="row-overrides"
    style="--hb-list-item-height: 48px; --hb-list-item-padding: 18px; --hb-list-item-radius: 12px"
  >
    <h3 class="hb-list-item hb-list-item_heading" id="row-overrides">Parent overrides</h3>
    <button type="button" class="hb-list-item">Default row</button>
    <button type="button" class="hb-list-item hb-list-item_size_s">Small</button>
    <button type="button" class="hb-list-item hb-list-item_size_m">Medium</button>
    <button type="button" class="hb-list-item hb-list-item_size_l">Large</button>
    <button type="button" class="hb-list-item hb-list-item_size_xl">Extra large</button>
  </section>
</div>
```

## Autocomplete

Find a person by name or email. Try `@example` and scroll or use the arrow keys to reach the last suggestion and load the next page. The HTTP catalogue simulates a local lookup. Use a [native select](../select/README.md) for a short fixed list and a [menu](../popover/README.md#search-file-commands) to run commands.

```html demo
<div class="people-picker">
  <label for="person">Find a person</label>
  <input
    type="text"
    id="person"
    class="hb-text-input hb-text-input_size_xl"
    role="combobox"
    aria-autocomplete="list"
    aria-controls="people"
    aria-expanded="false"
    autocomplete="off"
  />
  <div class="hb-popover" hidden>
    <div id="people" role="listbox" aria-label="People" tabindex="-1"></div>
  </div>
  <div>
    <span class="hb-spin hb-spin_size_xs" aria-hidden="true" hidden><span class="hb-spin__inner"></span></span>
    <span id="people-status" role="status"></span>
  </div>
  <template id="person-option">
    <div class="hb-list-item" role="option" aria-selected="false">
      <span class="hb-list-item__content">
        <span class="hb-list-item__title"></span>
        <span class="hb-list-item__description"></span>
      </span>
    </div>
  </template>
</div>
```

The consumer filters and pages results, ignores stale replies and updates one status. The field is busy only during the initial lookup. Already loaded options remain usable during pagination.

- Each new search starts at the top. Up and Down move the active option via `aria-activedescendant` while DOM focus and typed text stay in the field. Down stops on the last loaded option until more results arrive. The listbox selection follows this highlight. Enter, a click or a tap accepts the name and closes the list with focus in the field.
- Escape dismisses suggestions and keeps the typed value and focus. Press an arrow key to reopen for that value. Clearing the field also closes the list.
- Tab, Shift+Tab and outside clicks dismiss the list on blur, keep the text and allow normal focus movement. No separate close control is needed.

## States

- Hover uses its own background when a hover-capable pointer is available.
- `aria-selected="true"` or `aria-checked="true"` shows the check and uses the selected background even on hover. Use the attribute appropriate to the role.
- `:disabled`, `aria-disabled="true"` or `data-disabled` takes priority over the other backgrounds and dims text. In forced colors the default disabled text uses GrayText. The check stays visible for a selected row. Prevent activation in application code for non-native disabled states.
- `data-highlighted` adds an inset outline in the current text color. DOM `:focus-visible` takes priority and draws the focus ring. Both work independently of selection and disabled colors.

## Public tokens

| Token                                                                      | Controls                                                   |
| -------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `--hb-list-item-height`                                                    | Minimum height used to calculate block padding.            |
| `--hb-list-item-padding`                                                   | Padding at each inline edge.                               |
| `--hb-list-item-radius`                                                    | Corner radius.                                             |
| `--hb-list-item-gap`                                                       | Space between slots.                                       |
| `--hb-list-item-border-width`, `--hb-list-item-border-color`               | Uniform border, transparent by default.                    |
| `--hb-list-item-font-size`, `--hb-list-item-line-height`                   | Row typography.                                            |
| `--hb-list-item-heading-weight`                                            | Group heading weight.                                      |
| `--hb-list-item-text-color`, `--hb-list-item-text-color-disabled`          | Ordinary and disabled text.                                |
| `--hb-list-item-description-color`                                         | Description text, defaults to the row color when disabled. |
| `--hb-list-item-background`, `--hb-list-item-background-hover`             | Idle and hover fills.                                      |
| `--hb-list-item-background-selected`, `--hb-list-item-background-disabled` | Selection and disabled fills.                              |
| `--hb-list-item-focus-ring-width`                                          | Width of both outlines.                                    |
| `--hb-list-item-focus-ring-color`, `--hb-list-item-focus-ring-offset`      | Keyboard focus outline.                                    |

## Limits

The vertical padding divides the space left by one line (`1lh`) and both borders, with a minimum of zero. Use a length for the border width. Both `0` and `0px` remove it. Icons, checks, counters and shortcuts can use the padding above and below the text. Extra lines, large text, thicker borders or accessories taller than the space inside the borders increase the row height.

With a coarse pointer interactive rows have a minimum target of 44 × 44 CSS pixels. Keep fixed slots short enough to leave room for text. Place separate controls outside a button or option.
