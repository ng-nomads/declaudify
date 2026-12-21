# Preset: saas-app

Dashboards, admin panels, back-office and internal tools.

## Users and goal

- Users come back every day to do repeated work: find a record, change it,
  check a status, act on a list.
- They want speed, scannable data and predictable controls.
- They do not need to be sold anything. Open on the work, not a hero.

## Layout and navigation

- App shell: top bar (56 to 64 px) with product name, global search and the
  signed-in user. Side nav (240 to 280 px) with grouped sections.
- Side nav collapses to icons (72 to 80 px) or to an "over" drawer below
  840 px [`mat-sidenav`, `BreakpointObserver`].
- Content: fluid width with 24 px gutters. Cap only text-heavy views
  (settings, forms) at about 960 px.
- Page header: title on the left, one primary action on the right, tabs
  under it for sibling views.
- Use breadcrumbs from the third level down. Keep each view at its own URL.
- Detail views: a list on the left and the detail on the right on wide
  screens, or a side sheet for quick edits.

## Density and type scale

- Base size 14 px for tables and dense UI, 16 px for forms and prose.
- Scale steps: 12, 14, 16, 20, 24, 32 px. Line height 1.4 to 1.5 for body.
- Material: `mat.theme((density: -1))` or `-2` for tables and toolbars.
  Keep 0 for forms that users fill on touch devices.
- Table rows 40 to 48 px. Spacing scale 4, 8, 12, 16, 24, 32 px.
- Use `font-variant-numeric: tabular-nums` for numbers.

## Color

- Neutral surfaces for most of the screen: `--mat-sys-surface`,
  `--mat-sys-surface-container` for panels.
- One brand color from the project, for the primary action, the selected
  nav item and focus.
- Semantic colors only for status: error, warning, success, info. Always
  with a text label.
- Meet WCAG 2.2 AA: 4.5:1 for text, 3:1 for icons, borders of inputs and
  focus rings.
- Support dark mode through the theme (`color-scheme: light dark`), not a
  hand-made toggle.

## Key screens

- **List or index.** Search, filter row, result count, sortable table,
  paginator, bulk actions on selection [`mat-table`, `matSort`,
  `mat-paginator`, `mat-checkbox`, `mat-select`].
- **Detail.** Header with status chip and actions, key fields in a two-column
  description list, related records in tabs [`mat-tab-group`, `mat-chip`].
- **Create or edit.** One-column form, sections with headings, save bar at
  the end [`mat-form-field`, `mat-error`].
- **Overview dashboard.** 3 to 6 key numbers with their period and change,
  one or two charts, a list of items that need action. Each number links to
  its list.
- **Settings.** Left sub-nav or sections on one page. Save per section.
- **Empty, loading, error.** Skeleton rows while loading. Empty state with one
  action. Inline error with "Try again".

## Real-world references

Study these for the pattern, not the brand:
- GitHub Primer: data tables, page headers, side nav in settings.
- IBM Carbon: data table, filtering, dense UI shell.
- Shopify Polaris: index tables, resource detail pages, bulk actions.
- Atlassian Design System: navigation, page layout, empty states.
- Material 3: navigation drawer, data tables, density.

## Do not

- Do not open the app on a marketing hero or a welcome banner.
- Do not show records as a grid of cards when users compare fields.
- Do not use big decorative stat tiles with gradients and icons.
- Do not hide primary actions behind hover only. Keep them keyboard and
  touch reachable.
- Do not center page content in a narrow column on wide screens.
- Do not add charts that answer no question the user has.
- Do not use toasts for errors that need action.
