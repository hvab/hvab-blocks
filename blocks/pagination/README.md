# Pagination

Row of page controls. `__item` is a native `<button>`/`<a>` (page numbers, prev/next); `__ellipsis` is a non-interactive `<span>` break. Which pages to show and click handlers are computed by the consumer.

## Usage

```html demo
<nav aria-label="Pagination" class="hb-pagination">
  <button type="button" class="hb-pagination__item" aria-label="Previous page">‹</button>
  <button type="button" class="hb-pagination__item" aria-current="page">1</button>
  <button type="button" class="hb-pagination__item">2</button>
  <button type="button" class="hb-pagination__item">3</button>
  <span class="hb-pagination__ellipsis">…</span>
  <button type="button" class="hb-pagination__item">10</button>
  <button type="button" class="hb-pagination__item" aria-label="Next page">›</button>
</nav>
```

## Sizes

```html demo
<nav aria-label="Pagination" class="hb-pagination hb-pagination_size_s">
  <button type="button" class="hb-pagination__item" aria-current="page">1</button>
  <button type="button" class="hb-pagination__item">2</button>
</nav>
<nav aria-label="Pagination" class="hb-pagination">
  <button type="button" class="hb-pagination__item" aria-current="page">1</button>
  <button type="button" class="hb-pagination__item">2</button>
</nav>
<nav aria-label="Pagination" class="hb-pagination hb-pagination_size_l">
  <button type="button" class="hb-pagination__item" aria-current="page">1</button>
  <button type="button" class="hb-pagination__item">2</button>
</nav>
<nav aria-label="Pagination" class="hb-pagination hb-pagination_size_xl">
  <button type="button" class="hb-pagination__item" aria-current="page">1</button>
  <button type="button" class="hb-pagination__item">2</button>
</nav>
```

## State Examples

```html demo
<nav aria-label="Pagination" class="hb-pagination">
  <button type="button" class="hb-pagination__item" disabled aria-label="Previous page">‹</button>
  <button type="button" class="hb-pagination__item" aria-current="page">1</button>
  <button type="button" class="hb-pagination__item">2</button>
  <button type="button" class="hb-pagination__item" aria-label="Next page">›</button>
</nav>
```

## Jump to page

Choose a collection or enter a page number and press Enter. Leading and trailing spaces and leading zeroes are accepted. The trimmed value must contain only decimal digits and represent a page from 1 through the collection total. Invalid input keeps the current result and reports the allowed range. Changing collections returns to page 1.

```html demo
<section data-page-browser aria-label="Archive browser">
  <label for="archive-collection">Collection</label>
  <select id="archive-collection" class="hb-select hb-select_size_xl">
    <option value="120034">Full archive</option>
    <option value="1">Featured record</option>
  </select>
  <nav class="hb-pagination hb-pagination_size_xl" aria-label="Archive pages">
    <button type="button" class="hb-pagination__item" data-previous disabled aria-label="Previous page">‹</button>
    <span aria-live="polite" aria-atomic="true" data-page-summary>Page 1 of 120034</span>
    <button type="button" class="hb-pagination__item" data-next aria-label="Next page">›</button>
  </nav>
  <form>
    <label for="archive-page">Go to page</label>
    <input
      class="hb-text-input hb-text-input_size_xl"
      id="archive-page"
      name="page"
      type="text"
      inputmode="numeric"
      value="1"
      aria-describedby="archive-page-error"
    />
    <button class="hb-button hb-button_size_xl hb-button_view_outlined" type="submit">Go</button>
    <span id="archive-page-error" role="alert"></span>
  </form>
  <p data-page-content>Full archive · Record 1</p>
</section>
```

## Modifiers

| Modifier               | Values         | Default | Purpose                       |
| ---------------------- | -------------- | ------- | ----------------------------- |
| `hb-pagination_size_*` | `s`, `l`, `xl` | `m`     | Item height, padding, radius. |

## States

| State    | Markup                                                   | Notes                                 |
| -------- | -------------------------------------------------------- | ------------------------------------- |
| Current  | `[aria-current="page"]`                                  | Brand background; hover stays brand.  |
| Disabled | `:disabled`, `[aria-disabled="true"]`, `[data-disabled]` | Hint text color, no hover background. |

## Public Tokens

| Token                                   | Controls                   |
| --------------------------------------- | -------------------------- |
| `--hb-pagination-gap`                   | Gap between items.         |
| `--hb-pagination-font-size`             | Item font size.            |
| `--hb-pagination-item-height`           | Item height and min-width. |
| `--hb-pagination-item-padding`          | Item inline padding.       |
| `--hb-pagination-item-radius`           | Item corner radius.        |
| `--hb-pagination-item-color`            | Item text color.           |
| `--hb-pagination-item-background`       | Item background.           |
| `--hb-pagination-item-background-hover` | Item hover background.     |
| `--hb-pagination-ellipsis-color`        | Ellipsis text color.       |
| `--hb-pagination-focus-ring-width`      | Focus outline width.       |
| `--hb-pagination-focus-ring-color`      | Focus outline color.       |
| `--hb-pagination-focus-ring-offset`     | Focus outline offset.      |

```html demo
<nav aria-label="Pagination" class="hb-pagination" style="--hb-pagination-gap: var(--hb-gap-3)">
  <button type="button" class="hb-pagination__item" aria-current="page">1</button>
  <button type="button" class="hb-pagination__item">2</button>
</nav>
```

## Limits

The consumer owns the current page, page count, validation, results and ellipsis placement. The catalogue composes the jump form with native controls and the existing input and button blocks.
