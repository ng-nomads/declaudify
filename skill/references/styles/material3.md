# Style: material3

Angular Material 3 with a stock palette. Use the components as they ship.
Do not restyle them with custom CSS. Use `references/angular.md` for more API
detail.

## Install and theme

Run `ng add @angular/material` if the project does not have it.
Put this in `src/styles.scss`, once:

```scss
@use '@angular/material' as mat;
html {
  color-scheme: light dark;
  @include mat.theme((
    color: mat.$azure-palette,
    typography: Roboto,
    density: 0,
  ));
}
body { margin: 0; background: var(--mat-sys-surface); color: var(--mat-sys-on-surface); font: var(--mat-sys-body-medium); }
```

- Stock palettes: `$azure-palette`, `$blue-palette`, `$cyan-palette`,
  `$green-palette`, `$spring-green-palette`, `$orange-palette`,
  `$red-palette`, `$rose-palette`, `$yellow-palette`, `$chartreuse-palette`.
  Do not use `$violet-palette` or `$magenta-palette` (see `default-indigo`).
- `color-scheme: light dark` follows the OS. Do not add a dark-mode toggle.
- Use `density: -1` or `-2` for dense tables and toolbars.
- Roboto is the system's font here. Load it or use the system fallback.

## Tokens in component styles

Use only `var(--mat-sys-*)`. Never write hex.
- Surfaces: `--mat-sys-surface`, `--mat-sys-surface-container-low`,
  `--mat-sys-surface-container`, `--mat-sys-surface-container-high`.
- Text: `--mat-sys-on-surface`, `--mat-sys-on-surface-variant`.
- Brand: `--mat-sys-primary`, `--mat-sys-on-primary`,
  `--mat-sys-primary-container`.
- Lines: `--mat-sys-outline-variant` (dividers), `--mat-sys-outline`.
- Status: `--mat-sys-error`, `--mat-sys-on-error-container`.
- Type: `font: var(--mat-sys-headline-small)`, `--mat-sys-title-medium`,
  `--mat-sys-body-large`, `--mat-sys-label-medium`.
- Shape: `--mat-sys-corner-small`, `--mat-sys-corner-medium`.
- Spacing: 4, 8, 12, 16, 24, 32, 48 px. Material has no spacing tokens.

## Components

| Need | Use |
|---|---|
| Primary button | `<button matButton="filled">Save</button>` (before v20: `mat-flat-button`) |
| Secondary button | `matButton="outlined"` or `matButton="tonal"` |
| Low-emphasis button | `matButton` (text) |
| Icon button | `<button matIconButton aria-label="Delete"><mat-icon>delete</mat-icon></button>` |
| Text input | `mat-form-field` + `mat-label` + `input matInput` + `mat-hint` + `mat-error` |
| Select | `mat-select` with `mat-option` in a `mat-form-field` |
| 2 to 5 options | `mat-radio-group` with `mat-radio-button` |
| Table | `table mat-table` + `matSort` + `mat-sort-header` + `mat-paginator` |
| Dialog | `MatDialog.open(Component)` with `mat-dialog-title`, `mat-dialog-content`, `mat-dialog-actions` |
| Toast | `MatSnackBar.open('Saved', undefined, { duration: 4000 })` |
| Top bar | `mat-toolbar` |
| Side nav | `mat-sidenav-container`, `mat-sidenav`, `mat-nav-list`, `a mat-list-item` with `routerLinkActive` |
| Tabs | `mat-tab-group`, or `mat-tab-nav-bar` for routes |
| Card | `<mat-card appearance="outlined">` only for self-contained items |
| Status | `mat-chip` with a text label |
| Loading | `mat-progress-bar mode="indeterminate"` for pages, `mat-progress-spinner diameter="20"` in buttons |

## Empty state

```html
<section class="empty">
  <mat-icon aria-hidden="true">folder_open</mat-icon>
  <h2>No projects yet</h2>
  <p>Projects you create appear here.</p>
  <button matButton="filled" (click)="create()">Create project</button>
</section>
```
```scss
.empty { display: grid; justify-items: start; gap: 8px; padding: 48px 0; color: var(--mat-sys-on-surface-variant); }
.empty h2 { font: var(--mat-sys-title-large); color: var(--mat-sys-on-surface); margin: 0; }
```

## Layout

- Page: `mat-toolbar` on top. Apps add a `mat-sidenav` (256 px).
- Content: 24 px padding. Prose and forms max 720 px wide.
- Group with space and `--mat-sys-outline-variant` dividers, not cards.

## Do not

- Do not override component styles with deep selectors. Use the
  `mat.<component>-overrides(...)` mixins if a change is needed.
- Do not mix in a second library or Tailwind colors.
- Do not use `mat-card` for every block (see `card-overuse`).
