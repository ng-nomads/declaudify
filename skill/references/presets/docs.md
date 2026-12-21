# Preset: docs

Documentation sites, developer guides, API references and help centers.

## Users and goal

- Readers come to find one answer: how to do a task, what an option does,
  why something fails.
- Most arrive from search on a deep page. Each page must stand alone.
- They scan first, then read. They copy code.

## Layout and navigation

- Top bar: product name, version select, search, link to the main site and
  the repository.
- Three columns on wide screens:
  - Left nav, 240 to 300 px: sections and pages, current page marked,
    sections expand [`mat-nav-list`, `mat-tree` or `mat-expansion-panel`].
  - Content column: max width about 70ch (680 to 760 px).
  - On-page table of contents, 200 to 240 px, from the `h2` and `h3`
    headings, with the current section marked.
- Below 1200 px hide the TOC. Below 840 px move the left nav into a drawer.
- Breadcrumbs above the title. "Previous" and "Next" links at the end.
- Every heading has an anchor link. Each page has its own URL per version.

## Density and type scale

- Base size 16 px, line height 1.6 to 1.7 for prose.
- Scale steps: 14, 16, 18, 22, 28, 36 px (`h1` 32 to 36 px).
- Code: monospace at 14 px, line height 1.5.
- Space between paragraphs 16 px. Space above `h2` 40 to 48 px.

## Color

- Neutral surfaces. Code blocks on a slightly darker surface
  (`--mat-sys-surface-container`).
- One brand color from the project for links and the current nav item.
  Links are underlined in prose.
- Callouts (note, warning, danger) use semantic colors with a text label
  ("Warning") and an icon. Use only these 3 or 4 kinds.
- Syntax highlighting with a theme that meets 4.5:1 for all tokens.
- Meet WCAG 2.2 AA. Support dark mode through the theme.

## Key screens

- **Guide page.** Title, one-line summary, prerequisites, numbered steps,
  each step with its code, the expected result, next steps.
- **Reference page.** Signature, parameters table (name, type, default,
  description), return value, example, related pages.
- **Code block.** Language label, copy button with "Copied" feedback,
  line highlights, file name when useful. Do not wrap long lines; scroll.
- **Search.** Opens with `/` or Ctrl/Cmd+K. Shows page title and section in
  results. Keyboard navigable [`cdkListbox` or `mat-autocomplete`].
- **Landing.** Short intro, quick start link, links to the main sections.
  Not a marketing hero.
- **Not found.** Search box and links to the main sections.

## Real-world references

Study these for the pattern, not the brand:
- angular.dev: left nav, on-page TOC, code examples.
- MDN Web Docs: reference page structure, browser support tables.
- GOV.UK Design System docs: guidance pages, examples with code.
- Stripe API reference: parameters and code side by side.
- GitHub Docs (Primer): versioned docs, callouts.

## Do not

- Do not put prose in cards or feature grids.
- Do not use a full-width content column. Keep about 70ch.
- Do not use gradient headings, emoji in headings, or decorative left
  borders that are not callouts.
- Do not hide the nav behind a menu on wide screens.
- Do not animate content in on scroll.
- Do not use screenshots of code. Use text code blocks.
