# Style: ngnomads

The look of the ng-nomads sites: cool blue-gray paper, white surfaces, one
blue accent, Roboto, thin borders instead of shadows, and quiet motion.
Plain CSS with tokens. Use Angular CDK for behavior (dialog, menu, overlay).

## Tokens

Paste this into the global styles file. The values come from the real sites.

```css
:root {
  --paper: #f6f8fb;  --surface: #ffffff;  --surface-2: #eef2f7;
  --line: #e0e5ec;   --line-2: #c6cdd7;
  --ink: #191c21;    --ink-2: #41474f;    --ink-3: #5c6470;
  --accent: #0062c4; --accent-hover: #004f9f; --on-accent: #ffffff;
  --ok: #2f6b3a;
  --code-bg: #f1f4f8; --tok-key: #00468f; --tok-str: #2f5d3a; --tok-com: #5f6773;
  --sans: 'Roboto', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --mono: 'Roboto Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  --radius: 12px; --radius-sm: 8px;
  --page: 1120px; --gutter: 24px;
}
@media (prefers-color-scheme: dark) {
  :root {
    --paper: #101317; --surface: #181b20; --surface-2: #1f2329;
    --line: #2b3038;  --line-2: #3d434d;
    --ink: #e3e5ea;   --ink-2: #c3c7cf;   --ink-3: #a0a7b1;
    --accent: #4d9bea; --accent-hover: #7bb5f0; --on-accent: #00203f;
    --ok: #b5d8b9;
    --code-bg: #14171b; --tok-key: #8ec0f5; --tok-str: #b5d8b9; --tok-com: #8f97a2;
  }
}
@media (max-width: 720px) { :root { --gutter: 16px; } }
```

- Dark mode follows the OS through `prefers-color-scheme`. There is no toggle.
- `--ink` is body text, `--ink-2` is secondary text, `--ink-3` is metadata.
- `--line` divides sections and frames cards. `--line-2` frames controls.
- Some package pages use a lighter dark accent: `--accent: #a8c7ff`,
  `--accent-hover: #c6dafe`, `--on-accent: #00315f`. Either is correct.

## Base

```css
body { margin: 0; background: var(--paper); color: var(--ink); font: 400 17px/1.65 var(--sans); }
a { color: var(--accent); text-underline-offset: 3px; }
a:hover { color: var(--accent-hover); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 4px; }
code, pre { font-family: var(--mono); font-size: 14.5px; }
.wrap { max-width: var(--page); margin: 0 auto; padding: 0 var(--gutter); }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
```

- Links: accent color, underlined, `text-underline-offset: 3px`. Small meta
  links (download counts, byline) use `#06c` on hover in light mode and the
  accent (or `#4da3ff`) in dark mode.
- Body 17 px (16 px below 720 px). Line height 1.65.
- Add a "Skip to content" link as the first element.

## Type scale

| Role | Size / line height / weight |
|---|---|
| `h1` | 52 px / 1.12 / 700, `letter-spacing: -0.02em` (32 px / 1.2 on phones) |
| `h2` | 34 px / 1.2 / 700, `-0.01em` (26 px on phones) |
| `h3` | 18 px / 1.4 / 500 (20 px in cards and steps) |
| Lead | 20 px / 1.6, `--ink-2`, max 700 px wide |
| Intro under `h2` | 18 px, `--ink-2`, max 680 to 700 px wide |
| Body, card text | 16 to 17 px, `--ink-2` |
| Nav, meta, footer | 15 px; table headers 14 px in `--ink-3` |

Use `text-wrap: balance` on `h1` and the lead.

## Spacing and layout

- Page max 1120 px with 24 px gutters (16 px on phones).
- Header: 80 px high (72 px on phones), transparent, not sticky. Logo and
  name on the left at 20 to 22 px, 700. Nav links 15 px, 500, `--ink-2`,
  12 px padding; hover adds `--surface-2`. One outlined button on the right.
- Hero: 56 px top and bottom padding. No background image, no badge.
- Sections: 72 px vertical padding (48 px on phones), divided by a 1 px
  `--line` top border. No section backgrounds.
- Grids: 2 columns for cards (24 px gap), 3 columns for short points
  (40 px row, 32 px column gap). One column below 720 px.
- Spacing steps used: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 72 px.

## Components

- **Button:** `min-height: 48px; padding: 0 20px; border-radius: 8px;
  font: 500 16px/1 var(--sans); border: 1px solid var(--line-2);
  background: var(--surface)`. Hover: `border-color: var(--ink-3)`.
  Primary: background and border `--accent`, text `--on-accent`; hover
  `--accent-hover`. Transition only colors, 120 ms.
- **Input and select:** same frame as the button (48 px, 8 px radius,
  `--line-2` border, `--surface`). Focus with the global focus ring. Label
  above at 15 px, 500.
- **Card:** `background: var(--surface); border: 1px solid var(--line);
  border-radius: 12px; padding: 24px; gap: 12px`. No shadow, no hover move.
  Title 20 px links in `--ink`, hover `--accent`.
- **Feature point:** no card. A 1 px `--line-2` top border, 20 px top padding.
- **Numbered step:** a 32 px square, 8 px radius, 1.5 px `--accent` border,
  number in `--accent` at 15 px, 500.
- **Code block:** `--code-bg`, 1 px `--line` border, 12 px radius. Header row
  with file name (14 px, `--ink-3`) and a "Copy" text button, divided by a
  `--line` border. `pre` padding 16 px, line height 1.6, horizontal scroll.
- **Install line:** inline box, 8 px radius, `--code-bg` or `--surface`,
  command in mono and a "Copy" button that says "Copied" for 2 s.
- **Tabs:** a segmented control. Track `--surface-2`, 2 px padding, 8 px
  radius. Buttons 40 px high, 6 px radius, 14 px, 500, `--ink-2`. Selected:
  `--surface`, `--ink`, `box-shadow: 0 1px 2px rgb(0 0 0 / 0.12)`. Use
  `role="tab"` and `aria-selected`. This is the only shadow.
- **Table:** `--surface`, 1 px `--line` border, 12 px radius. Cells
  12px 16px. Header row `--surface-2`, 14 px, 500, `--ink-3`. Numbers right,
  `tabular-nums`.
- **List rows:** a `--line-2` top border, rows divided by `--line`, a
  name column of 160 to 280 px, then text in `--ink-2`.
- **Note:** 3 px `--accent` left border, 16 px left padding, `--ink-2`. Use
  it once per page at most, for an aside with meaning.
- **Dialog:** CDK `Dialog`, panel `--surface`, 12 px radius, 1 px `--line`
  border, 24 px padding, actions at the end.
- **Toast:** a small `--surface` bar with a `--line` border, announced with
  `LiveAnnouncer`.
- **Empty state:** left-aligned `h3`, one `--ink-2` sentence, one primary button.
- **Footer:** 1 px `--line` top border, 40px 0 56px padding, 15 px,
  `--ink-3`, links in `--ink-2`, 48 px targets.

## Do not

- Do not add shadows to cards, gradients, blur or hover lift.
- Do not use a sticky or tinted header.
- Do not copy the ng-nomads logo or its byline. Use the product's own name.
