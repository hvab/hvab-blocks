# Deferred ideas

There is no required implementation work left from the agreed audit or post-audit batch. Completion evidence and decisions are in [history/AUDIT-2026-10.md](history/AUDIT-2026-10.md); the current work/release state is in [PROGRESS.md](PROGRESS.md).

## Overnight outcomes

- The catalogue uses a native accordion for source disclosures. Toast supports four corners and full mobile width; label exposes the separator gap.
- The responsive alert uses intrinsic flex wrapping. The existing dialog footer retains its container query. Revisit queries for another concrete layout.
- Keep the explicit colour maps. See the [measured light-dark() experiment](PROGRESS.md#colour-experiment--card-12) for target coverage, native controls and nested overrides.
- The filterable file-command example on the popover page implements the original design notes below. See [Building a filterable menu that works for everyone — Jenna Smith and James Nelson, Base UI](https://base-ui.com/blog/building-a-filterable-menu) (2026-10-14).
  - Use a dialog containing a named search field and a semantic menu; the trigger announces `aria-haspopup="dialog"`. Commands perform actions rather than complete an input value, so this is not a combobox/autocomplete pattern.
  - Keep DOM focus in the field while arrows highlight commands via `aria-activedescendant`; Enter activates the highlighted action. Make the highlighted item/input visually distinct, including when arrow navigation returns to the field.
  - Home/End navigate to the first/last item only when the query is empty and an item is highlighted; otherwise preserve native caret movement.
  - Each searchable submenu has its own field. Keyboard entry focuses it immediately; hover preview defers focus until the pointer enters the submenu.
  - Use `type="text"` with `role="searchbox"` to avoid native search-clear controls. An optional clear button adds no Tab stop; Tab closes and leaves the menu without a focus trap. Include a no-results state.
  - Before accepting an implementation, verify keyboard editing/navigation, focus return and submenu exit, screen-reader exploration and announcements, and both themes. The article is a design reference, not accessibility acceptance for this project or a dependency requirement.

Research reference: [Modern Web Guidance notes](history/WEB-PLATFORM-AGENT-GUIDANCE.md). These notes are not repository instructions or an active implementation plan.
