# Tells: the default AI look

One section per tell. `npx @ng-nomads/declaudify check` uses the ids in
backticks. Remove each tell from your change. If the project's own design
system uses one on purpose, keep it and say so in your report.

## `gradient-text`

**What it looks like.** A headline with a gradient fill: `linear-gradient(...)`
with `background-clip: text` and `-webkit-text-fill-color: transparent`.

**Why it is a problem.** Contrast changes along the word, so part of it can
fail WCAG 1.4.3. It also breaks in forced-colors mode and on text selection.

**Do instead.** Use one solid text color from the tokens, for example
`color: var(--mat-sys-on-surface)`. Make the headline stand out with size and
weight from the type scale (`font: var(--mat-sys-display-small)`).

## `purple-gradient`

**What it looks like.** Purple, indigo, violet or pink gradients on the hero,
on buttons or on section backgrounds, often on plain white.

**Why it is a problem.** It is not the product's brand. Users cannot tell the
product apart from many others. Text on a gradient has uneven contrast.

**Do instead.** Use a solid surface (`var(--mat-sys-surface)`) and the
project's one brand color for the primary action only. If the project has no
brand color, ask the user, or use the library default theme as it is.

## `default-indigo`

**What it looks like.** The framework default indigo or violet used as the
brand color: Tailwind `indigo-600` `#4f46e5`, `indigo-500` `#6366f1`,
`violet-600` `#7c3aed`, and classes such as `bg-indigo-600`.

**Why it is a problem.** It signals "no one chose a color". It also makes
the product look like a starter template.

**Do instead.** Read the brand color from `references/project.md` or the theme
file. In Angular Material, set it once in `mat.theme((color: ...))` and use
`var(--mat-sys-primary)`. In Tailwind, map `primary` to the brand token in the
config and use `bg-primary`, not a palette step.

## `claude-palette`

**What it looks like.** Warm cream or ivory backgrounds (`#faf9f5`, `#f5f4ed`,
`#f0eee6`), a terracotta or clay orange accent (`#d97757`, `#c96442`,
`#cc785c`), and often serif display headings.

**Why it is a problem.** This is the look of the AI agent's own product, not
the user's brand. Many agent-built sites copy it, so the product looks like
the tool that built it.

**Do instead.** Use the project's surface and brand tokens. If the project has
none, use the library default theme (for example Material 3 neutral surfaces)
and ask the user for a brand color. Use the project's heading font.

## `emoji-icons`

**What it looks like.** Emoji (sparkles, rockets, lightning, check marks) as
icons in headings, buttons, navigation, feature lists or bullets.

**Why it is a problem.** Emoji look different on each OS. Screen readers read
their long names aloud. They do not take the theme color, size or weight.

**Do instead.** Use the project's icon set: `<mat-icon>` with Material Symbols,
or the library's icon component. Mark decorative icons `aria-hidden="true"`.
Give icon-only buttons an `aria-label`. Use plain list bullets.

## `glass-blur`

**What it looks like.** Glass panels with `backdrop-filter: blur(...)` and
semi-transparent fills, or large blurred color blobs behind the hero.

**Why it is a problem.** Text contrast changes with whatever is behind the
panel. Blur costs GPU time and battery on low-end phones.

**Do instead.** Use solid surfaces from the tokens
(`--mat-sys-surface-container`, `--mat-sys-surface-container-high`).
Show depth with the elevation tokens or a 1 px `--mat-sys-outline-variant` border.

## `hover-lift`

**What it looks like.** Every card gets `translateY(-4px)` or `scale(1.05)`
and a bigger shadow on hover.

**Why it is a problem.** Movement says "the whole card is clickable", often
falsely. It does nothing on touch screens and moves targets from the pointer.

**Do instead.** Show a hover state only on elements that do something. Use the
library state layer or a color change (`--mat-sys-surface-container-high`).
Make the whole card a link only if it has one action. Add a visible focus ring.

## `card-overuse`

**What it looks like.** Every block sits in a `rounded-2xl` card with a soft
shadow. Cards sit inside cards. Features are a grid of three icon cards.

**Why it is a problem.** When everything is a card, nothing is grouped. Nested
borders waste space and add noise. Users scan cards slower than a list or table.

**Do instead.** Use the page background and spacing to group content. Use a
table for records, a list for items, and sections with headings for prose.
Use a card only for a self-contained item that the user acts on (`mat-card`).

## `border-left-accent`

**What it looks like.** A 4 px colored left border on cards or callouts as
decoration, often on every item in a list.

**Why it is a problem.** The border looks like a status signal but carries no
meaning. Users learn to ignore it, so real status signals get ignored too.

**Do instead.** Use a left border only where the design system gives it a
meaning, for example a GOV.UK inset text or a warning callout. Show status with
a text label and an icon, for example a `mat-chip` or a badge.

## `fade-in-up`

**What it looks like.** Sections fade in and slide up on scroll
(`opacity: 0; transform: translateY(20px)` plus an observer or AOS).

**Why it is a problem.** Content stays hidden until scroll, so Find in page,
fast readers and screenshots see blanks. It often ignores reduced motion.

**Do instead.** Show content at once. Use motion only to explain a change of
state (a panel opens, an item is added). Keep it under 200 ms. Wrap it in
`@media (prefers-reduced-motion: no-preference)`.

## `buzzwords`

**What it looks like.** Copy with seamless, supercharge, unlock, elevate,
effortless, revolutionize, cutting-edge, game-changer, next-level, empower,
"harness the power", delve, "in today's fast-paced world".

**Why it is a problem.** Users cannot check these words. They skip them and
lose trust in the rest of the page.

**Do instead.** Say what the product does, for whom, and the result. Use real
nouns and numbers: "Export invoices to CSV" not "Unlock seamless workflows".
Use verbs on buttons: "Create project", "Download report".

## `placeholder-people`

**What it looks like.** John Doe, Jane Doe, lorem ipsum, stock avatars, made-up
testimonials, and made-up stats such as "10k+ users" or "99.9% uptime".

**Why it is a problem.** Fake proof is false advertising and breaks trust when
found. Placeholder text hides layout problems that real content shows.

**Do instead.** Use real content from the user. Else use clearly sample
content with roles ("Account owner") and list each placeholder in your report.
Remove stats and quotes that you cannot source.

## `default-font`

**What it looks like.** The project has no font of its own. Inter or
`system-ui` is on every element, with ad hoc sizes and no type scale.

**Why it is a problem.** Without a scale there is no clear hierarchy, so users
scan slower. Note: Roboto in an Angular Material app is the system's font.

**Do instead.** Use the project's font and type tokens if they exist. Else use
the library scale: `mat.theme((typography: ...))` and tokens such as
`--mat-sys-body-large` and `--mat-sys-headline-medium`. For a custom scale, use
a ratio of about 1.25 from a 16 px base: 16, 20, 25, 31, 39 px.

## `hand-rolled-control`

**What it looks like.** The project has a component library (Angular Material,
PrimeNG, Taiga UI, NG-ZORRO, Spartan) but the code has a raw `<button>`,
`<input>` or `<select>` with custom CSS, or a hand-made modal `div`.

**Why it is a problem.** Hand-made controls miss focus, keyboard support,
ARIA, error states and theme tokens. They look different from the rest.

**Do instead.** Use the library control. Angular Material: `matButton`,
`mat-form-field` with `matInput`, `mat-select`, `MatDialog`. See
`references/angular.md` for each library. With ng-bootstrap, native elements
with Bootstrap classes (`btn`, `form-control`) are the library way.

## Layout tells (no checker rule)

The checker cannot find these. Check them yourself.

- **The same landing page skeleton:** centered hero with a pill badge, two
  buttons, three feature cards, a logo strip, three pricing tiers with the
  middle one highlighted, an FAQ accordion and a CTA band. **Do instead:**
  start from the user's goal on this page. Show the real product near the
  top. Include only sections that have real content. See `presets/marketing.md`.
- **A dark-mode toggle nobody asked for.** **Do instead:** follow the OS with
  `color-scheme: light dark` and the library theme. Add a toggle only on request.
- **A stats row** ("10x faster", "500+ teams") with no source. **Do instead:**
  remove it. Show one sourced fact in context, if you have one.
- **Centered text for everything.** **Do instead:** start-align body text,
  lists, forms and tables. Center only short headings or one-line empty states.
- **A giant hero on an app.** **Do instead:** open on the work: the list,
  table or summary the user came for. See `presets/saas-app.md`.
