# UX review: cognitive load

Use this file after you build or change a screen, and when the user asks for
a UX review. It finds information overload and choice paralysis. When a
screen shows too many options, users lose interest and leave.

The fixes here must use the project's design system and the chosen style.
Never add an AI tell to fix a problem (see `references/tells.md` of the `declaudify` skill). Example: "chunk the
content" does not mean "put cards everywhere" (`card-overuse`).

## How to look

Count things. Give numbers, not opinions. Check a desktop width (1280 px) and
a phone width (375 px).

The numbers below are signals, not hard limits. First name the type of the
screen, because each type has different needs:

| Screen type | What is normal |
| --- | --- |
| Landing or marketing page | One main action in each viewport. |
| Form or wizard | One action in each step: "Next" or "Save". |
| Dashboard or work screen | One main action in each panel or task area. Many panels can each have one. |
| Settings or admin | Few primary buttons. Most actions are secondary or in menus. |

| Count | Signal: look closer when |
| --- | --- |
| Primary buttons for one task area | more than 1 |
| Items in the main navigation | more than 5 to 7 |
| Groups or sections on one screen | more than 5 to 7 |
| Options in one group | more than 5 to 7 |
| Words in one card or tile | more than 30 to 40 |
| Fields in one form step | more than 5 to 7 |

A count above the signal is not always a problem. A dashboard with 3 panels,
each with its own "Add" button, is fine. A problem is when the user cannot
see what to do first.

## The laws

`laws.md` has the 30 laws of UX in 5 categories: choices and decisions,
memory and attention, perception and layout, expectations, interaction and
time. For each law it says what to check and the usual fix. Read it before
you score.

Four laws cause most overload, so check them first:

1. **Hick's Law.** More choices give slower decisions.
2. **Miller's Law.** People hold about 5 to 7 items in mind.
3. **Progressive disclosure.** Show the main things first. Hide details
   until the user asks for them. (This is the fix for Cognitive Load.)
4. **Visual hierarchy.** The eye must see one thing first in each task area.
   (Von Restorff Effect and Selective Attention.)

## Score

Score each law of `laws.md` from 1 to 5, or `n/a` when it does not apply.
Use the counts as evidence.

| Score | Meaning |
| --- | --- |
| 5 | Clear. The user sees what to do at once. |
| 4 | Small friction. One or two items to clean up. |
| 3 | Noticeable friction. The user must stop and think. |
| 2 | Overload. The user can miss the main task. |
| 1 | The user cannot find what to do. |

- Law score: for the site. Use the lowest screen as the score of the law.
- Category score: the average of its laws, without `n/a`.
- Site score: the average of the five category scores.
- Screen score: the average of the five categories on that screen. Rank the
  screens from the lowest score, and fix the lowest first.

## Approved fixes

Use only these patterns. Do not invent others.

### Choice overload

- One primary button in each task area. Make the other actions secondary.
- Add a "Most popular" badge on the recommended option.
- Keep the main navigation to 5 items. Move the rest into a "More" menu.
- Use a short guided question flow when the user must choose from many options.

### Information overload

- Chunk content: one heading and 2 lines of text at most for each chunk.
- Split long forms into steps with 3 or 4 fields in each step.
- Use bullets with a bold lead-in: "**Fast setup.** One command."
- On an overview screen, show summary numbers (KPI tiles) and not a table.

### Complexity

- Put rare settings in an "Advanced options" accordion.
- Put rare details in a (?) tooltip.
- Cut long text after 3 lines and add "Read more".
- Show row actions on hover or when the row is selected.

### Hierarchy

- Make the primary button high-contrast. Use the token for the main action.
- Set a clear reading order in the hero: headline, one line of text, button.
- Leave enough whitespace between groups.
- Do not use an auto-rotating carousel.

## Report format

Write two things. Rank by impact. No filler.

### 1. The file `ux-review.json`

Write it at the project root. It must follow `references/report.schema.json`.
Include all 30 laws, exactly as named in `laws.md`.

- `site.score`: the average of the five category scores.
- `site.categories`: `choices`, `memory`, `layout`, `expectations`,
  `interaction`. Each is the average of its laws, without `null`.
- `laws`: one entry for each law, with `law`, `category`, `score` (1 to 5, or
  `null` for n/a), `violations` (element, file, line, count, reason) and
  `improve` (a list of fixes). For a law with score 5 or `null`, use empty
  lists.
- `screens`: each screen with its `name`, `type`, the five category scores and
  the `average`. Lowest first.

Run `npx @ng-nomads/declaudify report` to check the file. Use `--min 3.5` to
fail when the site score is too low.

### 2. A short markdown summary

Print: the site score, the five category scores, and the five lowest laws with
the reason and the improvement.

```md
Site score: 3.4 (choices 2.8, memory 3.5, layout 3.9, expectations 4.0, interaction 2.9)

| Law | Score | Reason | Improve |
| --- | --- | --- | --- |
| Hick's Law | 2 | Hero, home.html:12: 5 buttons | 1 primary + 1 text link |
| Fitts's Law | 3 | Row icons, orders.html:40: 24 px | 44 px targets |
```

Then fix the top problems with the approved fixes, score again, and run the
report command again.
