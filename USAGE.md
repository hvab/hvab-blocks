# Using hvab-blocks

`hvab-blocks` is a framework-agnostic CSS library. It provides opt-in BEM classes in the `hb-` namespace and public CSS custom properties in the `--hb-*` namespace. It does not ship JavaScript, layout primitives, or global element resets.

Use this guide to add blocks to an application. Each block's README is the source of truth for its markup, modifiers, states, public tokens, and behaviour boundary.

## Choose an integration model

| Model                | Best for                                                                               | Updates                                     |
| -------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------- |
| Dependency           | Active projects that can consume a package, Git reference, or local `file:` dependency | Update the dependency version or reference. |
| Copy-first vendoring | Long-lived projects that need to own the CSS source                                    | Re-sync explicitly with a diff.             |

Both models consume the same source CSS. There is no compiled distribution separate from `tokens/`, `blocks/`, and `index.css`.

### Dependency

Add the package to the consumer application, then import the complete bundle once from its entry point:

```jsonc
// package.json
{
  "dependencies": {
    "hvab-blocks": "file:../hvab-blocks",
  },
}
```

```js
// application entry point
import 'hvab-blocks/index.css';
```

For a selective import, load all required token files before the block CSS. A block without its token dependencies will resolve its custom properties to empty values.

```js
import 'hvab-blocks/tokens/ref.css';
import 'hvab-blocks/tokens/color.css';
import 'hvab-blocks/tokens/typography.css';
import 'hvab-blocks/tokens/radius.css';
import 'hvab-blocks/tokens/spacing.css';
import 'hvab-blocks/tokens/motion.css';
import 'hvab-blocks/tokens/size.css';
import 'hvab-blocks/tokens/focus.css';
import 'hvab-blocks/blocks/button/button.css';
```

### Copy-first vendoring

Copy `tokens/` in full, then copy only the needed `blocks/<name>/` directories. Copy `index.css` only when the consumer needs the complete catalogue; otherwise create a local entry point that imports tokens first and selected blocks second.

Keep the canonical-source comment at the top of each copied CSS file. At the time of copying, record the source version, commit, copied paths, and local deviations in the consumer repository. The full procedure and a resync template are in [VENDOR.md](VENDOR.md).

## Consumer rules

1. Keep block classes unchanged. A modifier is always chained with its block: `class="hb-button hb-button_view_action"`, never `class="hb-button_view_action"` alone.
2. Pass runtime state through native or documented attributes such as `disabled`, `aria-invalid="true"`, `aria-selected="true"`, or `data-state="open"`. Do not invent state classes.
3. Use public component tokens (`--hb-<block>-*`) for local visual overrides. Do not override private `--_<block>-*` implementation tokens, block selectors, or use `!important`.
4. Put page layout, section spacing, and application composition in the consumer stylesheet. Blocks intentionally do not own their outside layout.
5. Treat `hb-*` class names, public `--hb-*` tokens, and documented state attributes as public API. Check [CHANGELOG.md](CHANGELOG.md) before updating a dependency or resyncing a copy.
6. If a reusable capability is missing, add it upstream first and then update the dependency or copied files. A one-off vendor patch is acceptable only when it is recorded as a local deviation.

Framework wrappers may map props to block classes, attributes, and public tokens. The wrapper owns behaviour, accessibility wiring, and application state; the block owns only its CSS skin.

## Theme overrides

Load a consumer theme after the library entry point. Override semantic system tokens rather than block selectors or private component tokens.

```js
import 'hvab-blocks/index.css';
import './app-theme.css';
```

```css
/* app-theme.css */
:root,
[data-color-scheme='light'] {
  --hb-color-base-background: rgb(255 255 255);
  --hb-color-base-brand: rgb(18 24 38);
  --hb-color-base-brand-hover: rgb(36 45 64);
  --hb-color-text-brand: rgb(18 24 38);
  --hb-color-text-brand-contrast: rgb(255 255 255);
  --hb-color-line-brand: rgb(18 24 38);
}

[data-color-scheme='dark'] {
  --hb-color-base-background: rgb(12 14 18);
  --hb-color-base-brand: rgb(238 241 247);
  --hb-color-base-brand-hover: rgb(216 222 232);
  --hb-color-text-brand: rgb(238 241 247);
  --hb-color-text-brand-contrast: rgb(12 14 18);
  --hb-color-line-brand: rgb(238 241 247);
}
```

Set `data-color-scheme="light"` or `data-color-scheme="dark"` on the document root. See [tokens/README.md](tokens/README.md) for token layers, colour-scheme rules, and the optional reference layer.

## Block catalogue

Read the block README before using a block. It contains copy-paste examples and the exact supported API.

### Choose by task

Check the actual copy first. For a dependency, run `npm ls hvab-blocks` and inspect the installed block directory and README. For vendored CSS, compare the recorded commit and copied paths in your [resync notes](VENDOR.md). The live catalogue can include Unreleased examples. Autocomplete, file commands and the project picker are compositions of existing blocks. Their scripts run in the catalogue only.

| Task                                     | Start with                                                                                                             | Consumer behaviour                                                      |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Choose one item from a short list        | [Select](blocks/select/README.md#usage)                                                                                | Let the native select handle interaction.                               |
| Show all mutually exclusive alternatives | [Radio group](blocks/radio-group/README.md#usage)                                                                      | Give the native radios a shared name.                                   |
| Look up a person by name or email        | [Autocomplete](blocks/list-item/README.md#autocomplete)                                                                | JS filters and pages options. Choosing one fills the field.             |
| Pick a project in a small space          | [Project picker](blocks/sheet/README.md#project-picker)                                                                | JS filters, commits the value and returns focus.                        |
| Run an action on a file                  | [File commands](blocks/popover/README.md#search-file-commands) or [nested menus](blocks/dialog/README.md#nested-menus) | JS handles focus, dismissal and command execution.                      |
| Confirm a completed action briefly       | [Toast](blocks/toast/README.md#notification-positions)                                                                 | JS schedules and announces the message.                                 |
| Keep a problem or next step visible      | [Alert](blocks/alert/README.md#responsive-actions)                                                                     | Persistent markup suffices. Wire up optional actions.                   |
| Show properties of an object             | [Definition list](blocks/definition-list/README.md#usage)                                                              | Use native terms and values. CSS stacks them as the container narrows.  |
| Import a file                            | [Drop zone](blocks/drop-zone/README.md#csv-import)                                                                     | Keep a native picker. Use JS for drops, shared validation and progress. |
| Add an icon to a control                 | [On-demand icons](blocks/icon/README.md#on-demand-icons)                                                               | Review the individual SVG and name the button. No runtime fetch.        |

### Content and feedback

- [Alert](blocks/alert/README.md)
- [Definition List](blocks/definition-list/README.md)
- [Divider](blocks/divider/README.md)
- [Hotkey](blocks/hotkey/README.md)
- [Icon](blocks/icon/README.md)
- [Label](blocks/label/README.md)
- [List Item](blocks/list-item/README.md)
- [Progress](blocks/progress/README.md)
- [Skeleton](blocks/skeleton/README.md)
- [Spin](blocks/spin/README.md)
- [Text](blocks/text/README.md)

### Forms and actions

- [Button](blocks/button/README.md)
- [Checkbox](blocks/checkbox/README.md)
- [Color Input](blocks/color-input/README.md)
- [Drop Zone](blocks/drop-zone/README.md)
- [Field](blocks/field/README.md)
- [Link](blocks/link/README.md)
- [Radio](blocks/radio/README.md)
- [Radio Group](blocks/radio-group/README.md)
- [Range Input](blocks/range-input/README.md)
- [Select](blocks/select/README.md)
- [Switch](blocks/switch/README.md)
- [Text Input](blocks/text-input/README.md)
- [Textarea](blocks/textarea/README.md)

### Surfaces and navigation

- [Breadcrumbs](blocks/breadcrumbs/README.md)
- [Accordion](blocks/accordion/README.md)
- [Card](blocks/card/README.md)
- [Pagination](blocks/pagination/README.md)
- [Table](blocks/table/README.md)
- [Tabs](blocks/tabs/README.md)

### Overlays

- [Dialog](blocks/dialog/README.md)
- [Modal](blocks/modal/README.md)
- [Popover](blocks/popover/README.md)
- [Sheet](blocks/sheet/README.md)
- [Toast](blocks/toast/README.md)
- [Tooltip](blocks/tooltip/README.md)

The static HTML catalogue is available under `demo/` when running `npm start`. It includes the full block READMEs and token guide, live examples and expandable HTML source. Theme selection persists across page navigation. Generated HTML must not be edited by hand; update the corresponding README and run `npm run demo:build`. Examples demonstrate CSS structure and states, with application behaviour supplied by consumers.

## More references

- [VENDOR.md](VENDOR.md) — copy-first provenance and resync workflow.
- [tokens/README.md](tokens/README.md) — token layers and consumer theme overrides.
- [CHANGELOG.md](CHANGELOG.md) — public changes between releases.
- [AGENTS.md](https://github.com/hvab/hvab-blocks/blob/main/AGENTS.md) and [SPEC.md](https://github.com/hvab/hvab-blocks/blob/main/SPEC.md) — current library authoring contract, not required for normal consumption.
