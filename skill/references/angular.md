# Angular component guidance

Use the component library that `references/project.md` names. Do not add a
second library. Do not hand-roll a control that the library has.
If an API below does not match the installed version, follow the library docs
for that version.

## Angular Material 3

**Buttons.** One primary action per view.
- v20 and later: `<button matButton="filled">Save</button>`. Other values:
  `"tonal"`, `"outlined"`, `"elevated"`, and `matButton` alone for text.
  Icon buttons: `matIconButton` with an `aria-label`.
- Before v20: `mat-flat-button` (filled), `mat-stroked-button` (outlined),
  `mat-button` (text), `mat-raised-button`, `mat-icon-button`.
- Use filled for the primary action, outlined or tonal for secondary,
  text for low-emphasis actions.

**Form fields.**
```html
<mat-form-field>
  <mat-label>Email address</mat-label>
  <input matInput type="email" formControlName="email" autocomplete="email">
  <mat-hint>We send the receipt here.</mat-hint>
  @if (form.controls.email.hasError('required')) {
    <mat-error>Enter your email address.</mat-error>
  }
</mat-form-field>
```
- Choices: `mat-select` with `mat-option`; `mat-radio-group` for 2 to 5
  visible options; `mat-checkbox`; `mat-slide-toggle` for instant on/off.
- Dates: `mat-datepicker`. Search with suggestions: `mat-autocomplete`.

**Feedback and overlays.**
- `MatDialog.open(Component, { data })` for blocking decisions. Use
  `mat-dialog-title`, `mat-dialog-content`, `mat-dialog-actions` and
  `mat-dialog-close`.
- `MatSnackBar.open('Project deleted', 'Undo', { duration: 5000 })` to confirm
  a done action.
- `mat-menu` with `matMenuTriggerFor` for action lists. `matTooltip` for
  icon-only buttons.
- `mat-progress-bar` for page or long tasks. `mat-progress-spinner` for short
  actions inside a button or panel.

**Data.**
- `<table mat-table [dataSource]="rows">` with `matColumnDef`,
  `*matHeaderCellDef`, `*matCellDef`, `mat-header-row` and `mat-row`.
- Add `matSort` on the table and `mat-sort-header` on headers.
- Add `<mat-paginator [pageSizeOptions]="[25, 50, 100]">`.
- Use `MatTableDataSource` for client data. Connect `sort` and `paginator`.
- Status: `mat-chip` with text. Lists: `mat-list` / `mat-nav-list`.

**Layout and navigation.**
- `mat-toolbar` for the top bar.
- `mat-sidenav-container` with `mat-sidenav mode="side"` on wide screens and
  `mode="over"` on narrow screens (use `BreakpointObserver` from the CDK).
- `mat-nav-list` with `a mat-list-item routerLink`. Set
  `routerLinkActive` and `[activated]` for the current page, and
  `ariaCurrentWhenActive="page"`.
- `mat-tab-group` or `mat-tab-nav-bar` for sibling views. `mat-expansion-panel`
  for optional detail. `mat-stepper` for multi-step tasks.

**Theme.** Set the theme once in the global styles file.
```scss
@use '@angular/material' as mat;
html {
  color-scheme: light dark;
  @include mat.theme((
    color: mat.$azure-palette, // replace with the project's brand palette
    typography: Roboto,        // or the project's font family
    density: 0,                // -1 to -3 for dense admin screens
  ));
}
```
- Generate a custom palette from the brand color with the Material schematic
  (`ng generate @angular/material:theme-color`).
- In component styles, use system tokens, never hex:
  `--mat-sys-primary`, `--mat-sys-on-primary`, `--mat-sys-surface`,
  `--mat-sys-on-surface`, `--mat-sys-on-surface-variant`,
  `--mat-sys-surface-container`, `--mat-sys-surface-container-high`,
  `--mat-sys-outline-variant`, `--mat-sys-error`.
- Type tokens: `font: var(--mat-sys-body-medium)`, `--mat-sys-title-large`,
  `--mat-sys-headline-small`. Shape: `--mat-sys-corner-medium`.
- To change one component, use its overrides mixin (for example
  `mat.button-overrides(...)`), not deep CSS selectors.

## Angular CDK only

Use these when the project has its own styles but no component library.
Style them with the project's tokens.
- `Overlay` and `cdkConnectedOverlay`: popovers, dropdowns.
- `Dialog` from `@angular/cdk/dialog`: accessible modal dialogs.
- `cdkListbox` and `cdkOption`: single or multiple select lists.
- `cdkMenu`, `cdkMenuItem`, `cdkMenuTriggerFor`: menus and menu bars.
- `cdkTrapFocus` and `FocusMonitor` from `@angular/cdk/a11y`.
- `LiveAnnouncer`: announce saved, deleted or error messages.
- `cdk-table`: tables with your own styles.
- `cdkDrag` and `cdkDropList`: reorder lists. Give a keyboard alternative.
- `BreakpointObserver`: switch layouts by viewport.

## PrimeNG

- Components: `p-button`, `pInputText`, `p-select` (`p-dropdown` before v18),
  `p-table` with sorting, filters and paginator, `p-dialog`,
  `p-confirmDialog`, `p-toast` with `MessageService`, `p-menu`, `p-tag`.
- Tokens: theme preset set in `providePrimeNG({ theme: { preset } })`.
  Change the preset with `definePreset`. Use the `--p-` CSS variables,
  for example `--p-primary-color`.

## Taiga UI

- Components: `tuiButton` with `appearance`, text fields, select and combo
  box, `TuiDialogService`, `TuiAlertService`, table directives, `tui-badge`.
- Wrap the app in `tui-root`. Tokens are CSS variables with the `--tui-`
  prefix. Override them in the global styles.

## NG-ZORRO (Ant Design)

- Components: `nz-button nzType="primary"`, `nz-form-item` with
  `nz-form-label` and `nz-form-control` (`nzErrorTip` for errors),
  `nz-input`, `nz-select`, `nz-table`, `NzModalService`, `NzMessageService`,
  `NzNotificationService`, `nz-tag`.
- Tokens: Less theme variables (for example `@primary-color`) or the CSS
  variable theme. Set them once, not per component.

## Spartan (shadcn-like)

- Brain (behavior) plus helm (styles) packages. Use `hlmBtn` with `variant`,
  `hlmInput`, `hlmLabel`, the select, dialog, sheet, table and toast parts.
- Tokens are Tailwind CSS variables (`--primary`, `--background`,
  `--foreground`, `--border`). Set them to the brand. Do not keep the default
  neutral theme as the brand.

## ng-bootstrap

- Bootstrap classes are the library: `btn btn-primary`, `form-control`,
  `form-select`, `invalid-feedback`. A native `<button class="btn">` is correct.
- Components: `NgbModal`, `ngbDropdown`, `NgbToast`, `ngb-pagination`,
  `ngbTooltip`, `ngb-datepicker`, `ngbTypeahead`, `ngbNav`.
- Tokens: Sass variables (`$primary`) and `--bs-` CSS variables.

## Angular patterns

- Use standalone components. Import only the parts you use.
- Use signal inputs and outputs: `label = input.required<string>()`,
  `saved = output<Project>()`. Use `computed()` for derived state.
- Use `@if`, `@for` and `@switch`. Always give `@for` a `track`
  (`track item.id`). Use `@empty` for the empty state.
- Set `changeDetection: ChangeDetectionStrategy.OnPush`.
- Use reactive forms with typed controls and `Validators`. Show each error
  at its field with `mat-error`. Show an error summary on submit for long
  forms. Signal forms are experimental in Angular 21; use them only if the
  project already does.
- Use `@defer (on viewport)` for heavy parts: charts, maps, editors. Give it
  a `@placeholder` with the same size to stop layout shift.
- Use router-based navigation with `routerLink` and `routerLinkActive`.
  Each view has its own URL so users can share and reload it.
- Use `NgOptimizedImage` (`ngSrc`, `width`, `height`, `priority` for the
  main image). Always write `alt` text.
- Keep components small: one job each. Put shared UI in a shared folder.
