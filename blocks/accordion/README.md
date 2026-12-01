# Accordion

Native disclosure sections for optional content, including the HTML source under each catalogue example.

## Source sections

The first child of each `details.hb-accordion` is a `summary.hb-accordion__summary`. The browser supplies the marker, expanded state, focus and activation with a pointer, Enter or Space. Use `open` for an initially expanded section. Each section opens independently.

```html demo
<details class="hb-accordion">
  <summary class="hb-accordion__summary">HTML source for the publication settings shown in the catalogue</summary>
  <div class="hb-accordion__content">
    <code>&lt;article&gt;Publication settings&lt;/article&gt;</code>
    <p><a class="hb-button hb-button_view_outlined hb-button_size_xl" href="./card.html">Read the card example</a></p>
  </div>
</details>
<details class="hb-accordion" open>
  <summary class="hb-accordion__summary">Preview options</summary>
  <div class="hb-accordion__content">
    <label class="hb-checkbox hb-checkbox_size_xl">
      <input class="hb-checkbox__control" type="checkbox" />
      <span class="hb-checkbox__box" aria-hidden="true"></span>
      <span class="hb-checkbox__label">Include author name</span>
    </label>
  </div>
</details>
```

## Public tokens

| Token                        | Controls                                            |
| ---------------------------- | --------------------------------------------------- |
| `--hb-accordion-padding`     | Summary and content padding.                        |
| `--hb-accordion-min-height`  | Minimum summary height (44px by default).           |
| `--hb-accordion-focus-width` | Width of the inset focus outline.                   |
| `--hb-accordion-color`       | Foreground, including the native disclosure marker. |
| `--hb-accordion-focus-color` | Keyboard focus ring.                                |

## Limits

One disclosure per host. Put links, buttons and form controls in the content. The block relies on native disclosure behavior and requires no JavaScript.
