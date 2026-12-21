# Real-world component patterns

These patterns replace AI defaults. They come from mature design systems.
The Angular Material name is in brackets. Use the project's own component
first if it has one.

## Page header

- Put the page title (`h1`) on the left. Put the primary action on the right
  of the same row [`matButton="filled"`].
- Put secondary actions in an overflow menu [`mat-menu`].
- Add breadcrumbs above the title for deep pages. Add tabs below it for
  sibling views [`mat-tab-nav-bar`].
- Do not add a subtitle that only repeats the title.

## Navigation

- Marketing and docs sites: a top bar with 3 to 7 links and one action
  [`mat-toolbar`].
- Apps: a side nav with grouped sections and the current page marked
  [`mat-sidenav`, `mat-nav-list`, `routerLinkActive`]. Collapse it to a menu
  button below 840 px.
- Deep hierarchies: breadcrumbs, each level a link, the current page as text
  with `aria-current="page"`.
- Show the signed-in user and the sign-out action in the top bar.

## Data table or cards

- Use a table when users compare many records on the same fields
  [`mat-table`, `matSort`, `mat-paginator`].
- Left-align text. Right-align numbers and use tabular figures
  (`font-variant-numeric: tabular-nums`).
- Use cards only for items with images or mixed content, such as products
  or files [`mat-card`].
- On phones, turn each table row into a stacked list item. Keep the
  primary field first.

## Forms

- Use one column. Put labels above fields [`mat-form-field`, `mat-label`].
- Add hint text under the field when the format is not obvious [`mat-hint`].
- Show each error at its field, in words that say how to fix it
  [`mat-error`]. "Enter a date in the past", not "Invalid input".
- On submit, show an error summary at the top with links to each field.
  Move focus to it.
- Put the primary button left-aligned at the end of the form. Put "Cancel"
  next to it as a text button.
- Size each field to its expected input (postcode short, address long).

## Empty states

- Say what will appear here, in one sentence.
- Give one action that fills it: "Create project" [`matButton="filled"`].
- Use a small icon or none. Do not use a large illustration in an app.
- For empty search results, say what was searched and offer to clear filters.

## Loading

- Use a skeleton with the same layout when content takes more than about
  300 ms to load.
- Use a spinner only for short actions inside a button or a small panel
  [`mat-progress-spinner`, diameter 20 to 24].
- Use a progress bar at the top for page loads [`mat-progress-bar`].
- Keep the old content visible while you refresh it.

## Errors

- Inline: a field or a single panel failed. Show the message next to it.
- Page: the whole view cannot load. Say what happened and give "Try again".
- Toast: never for errors that need action. The user can miss it.
- Write what happened and what to do. Do not show stack traces or codes alone.

## Toasts

- Use a toast only to confirm an action that is done: "Invoice sent"
  [`MatSnackBar`].
- Add "Undo" for destructive actions instead of a confirm dialog when you can.
- Keep it to one line. Show it for 4 to 6 seconds. Announce it to screen
  readers (the snack bar does this; with CDK use `LiveAnnouncer`).

## Dialogs

- Use a dialog only for a blocking decision: confirm delete, unsaved changes.
  [`MatDialog`]
- Title is a question. Buttons are verbs: "Delete project", "Keep editing".
- Do not use a dialog for long forms. Use a page or a side sheet.
- Return focus to the trigger when the dialog closes.

## Buttons

- One primary button per view [`matButton="filled"`]. Others are outlined,
  tonal or text.
- Labels are verbs plus a noun: "Save changes", "Add member".
- Destructive actions use the error color and say what they delete.
- Minimum target 24 by 24 px (WCAG 2.2). Use 48 px on touch layouts.

## Badges and status

- Show status as text plus color: "Overdue" in an error-colored chip
  [`mat-chip`]. Never color alone.
- Use the semantic tokens: error, warning, success, info. Use them only for
  status.
- Keep the set small: 3 to 5 statuses per screen.

## Search and filters

- Put search at the top of the list it filters [`mat-form-field` with a
  search icon].
- Show filters as a row of selects or chips above the table, or a side panel
  when there are more than 5 [`mat-select`, `mat-chip-listbox`].
- Show active filters with a "Clear all" action. Keep filters in the URL.
- Show the result count: "48 invoices".

## Pagination or infinite scroll

- Use pagination for tables and search results where users return to a
  place [`mat-paginator`].
- Use "Load more" for feeds and catalogs. Use infinite scroll only for
  feeds with no footer and no need to return to a place.
- Keep the page number in the URL.
