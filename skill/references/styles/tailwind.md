# Style: tailwind

Tailwind CSS 4 with zinc neutrals and one brand color. Angular CDK gives the
behavior for dialogs, menus, listboxes and overlays. Do not use Tailwind's
`indigo`, `violet` or `purple` as the brand (see `default-indigo`).

## Theme

Put this in the global stylesheet (for example `src/styles.css`):

```css
@import "tailwindcss";

@theme {
  --color-brand-50: #eef5fc;
  --color-brand-100: #d6e7f8;
  --color-brand-300: #8ec0f5;
  --color-brand-400: #4d9bea;
  --color-brand-600: #0062c4;
  --color-brand-700: #004f9f;
  --color-brand-800: #003d7a;
  --font-sans: "Roboto", system-ui, -apple-system, "Segoe UI", sans-serif;
}
```

- The brand values are an example blue. Replace them with the project's
  brand color if it has one. Keep the same step names.
- Neutrals: `zinc` (or `slate`) for all surfaces, text and borders.
- Status: `red-700` error, `green-700` success, `amber-800` warning, always
  with a text label.
- Dark mode: the `dark:` variant follows `prefers-color-scheme`. No toggle.
- Radius: `rounded-md` (6 px) for controls, `rounded-lg` (8 px) for panels.
  Not `rounded-2xl`.
- Shadows: none on cards. `shadow-lg` only on overlays (menus, dialogs).

## Base

```html
<body class="bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
```

- Body `text-base` (16 px) with `leading-relaxed`. Secondary text
  `text-zinc-600 dark:text-zinc-400`.
- Type scale: `text-sm` meta, `text-base` body, `text-lg` lead,
  `text-xl` card titles, `text-2xl` page titles, `text-4xl` marketing `h1`.
  Headings `font-semibold tracking-tight`.
- Spacing: Tailwind's 4 px scale. Use 2, 3, 4, 6, 8, 12, 16.
- Page width: `mx-auto max-w-6xl px-4 sm:px-6`. Prose: `max-w-prose`.
- Focus on every interactive element:
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`.

## Components

Put repeated class lists in small Angular components, not copied markup.

**Primary button**
```html
<button type="button" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-50 dark:bg-brand-400 dark:text-zinc-950 dark:hover:bg-brand-300">Save changes</button>
```

**Secondary button**
```html
<button type="button" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800">Cancel</button>
```

**Text input with label, hint and error**
```html
<label for="email" class="block text-sm font-medium">Email address</label>
<p id="email-hint" class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">We send the receipt here.</p>
<input id="email" type="email" formControlName="email" aria-describedby="email-hint email-error"
  class="mt-2 block min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base focus-visible:outline-2 focus-visible:outline-brand-600 aria-invalid:border-red-700 dark:border-zinc-700 dark:bg-zinc-900">
@if (email.invalid && email.touched) {
  <p id="email-error" class="mt-1 text-sm text-red-700 dark:text-red-400">Enter your email address.</p>
}
```

**Select.** Native `<select>` with the input classes plus `appearance-auto`
for short lists. For search or custom options, use CDK `cdkListbox` in a
`cdkConnectedOverlay`.

**Table**
```html
<table class="w-full text-left text-sm">
  <thead class="border-b border-zinc-300 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
    <tr><th scope="col" class="py-2 pr-4 font-medium">Name</th><th scope="col" class="py-2 text-right font-medium">Amount</th></tr>
  </thead>
  <tbody class="divide-y divide-zinc-200 dark:divide-zinc-800">
    @for (row of rows(); track row.id) {
      <tr><td class="py-3 pr-4">{{ row.name }}</td><td class="py-3 text-right tabular-nums">{{ row.amount }}</td></tr>
    }
  </tbody>
</table>
```

**Dialog.** CDK `Dialog.open(Component)`. Panel:
`rounded-lg bg-white p-6 shadow-lg dark:bg-zinc-900 w-full max-w-md`.
Title `text-lg font-semibold`. Actions: `mt-6 flex gap-3`.

**Toast.** A fixed bar `fixed bottom-4 left-4 rounded-md bg-zinc-900 px-4 py-3 text-sm text-white`
shown for 4 s, announced with CDK `LiveAnnouncer`.

**Nav.** Top bar: `flex h-16 items-center justify-between`. Links
`rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100`.
Current link: `routerLinkActive="bg-zinc-100 text-zinc-900"` and
`ariaCurrentWhenActive="page"`. App side nav: `w-64 border-r border-zinc-200`.

**Card.** Only for self-contained items:
`rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900`.
No shadow, no `hover:-translate-y-*`, no `hover:scale-*`.

**Empty state**
```html
<div class="py-12">
  <h2 class="text-lg font-semibold">No invoices yet</h2>
  <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Invoices you send appear here.</p>
  <button type="button" class="mt-4 inline-flex min-h-11 items-center rounded-md bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700">Create invoice</button>
</div>
```

## Do not

- Do not use `bg-gradient-to-*`, `bg-clip-text`, `backdrop-blur-*` or
  `animate-*` on content.
- Do not use `indigo-*`, `violet-*` or `purple-*` classes.
- Do not stack `shadow-xl rounded-2xl` cards.
