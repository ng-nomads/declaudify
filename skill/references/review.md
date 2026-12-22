# UX review: cognitive load

Use this file after you build or change a screen, and when the user asks for
a UX review. It finds information overload and choice paralysis. When a
screen shows too many options, users lose interest and leave.

The fixes here must use the project's design system and the chosen style.
Never add an AI tell to fix a problem (see `tells.md`). Example: "chunk the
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

## Four laws

1. **Hick's Law.** More choices give slower decisions. Remove choices, or
   split them into steps.
2. **Miller's Law.** People hold about 5 to 7 items in mind. Put content in
   groups that are easy to scan.
3. **Progressive disclosure.** Show the main things first. Hide details
   until the user asks for them.
4. **Visual hierarchy.** The eye must see one thing first in each task area.
   The main action of that area is the most visible.

## Score

Give each law a score from 1 to 5 for the screen. Use the counts as evidence.

| Score | Meaning |
| --- | --- |
| 5 | Clear. The user sees what to do at once. |
| 4 | Small friction. One or two items to clean up. |
| 3 | Noticeable friction. The user must stop and think. |
| 2 | Overload. The user can miss the main task. |
| 1 | The user cannot find what to do. |

The screen score is the average of the four laws. Rank the screens of the
site from the lowest score to the highest, and fix the lowest first.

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

Write the report in this order. Rank the problems by impact. No filler.

1. **Scores.** A table: each screen, its type, a score for each law, and the
   average. Lowest first.
2. **Primary goal.** For each low screen: the main action of each task area,
   and what competes with it.
3. **Problems.** For each one, give the element, the file, the law, and the
   count.
4. **Before and after.** For each problem, give the fix from the approved
   list. Add a small wireframe or the new micro-copy.

```md
1. Scores
   | Screen | Type | Hick | Miller | Disclosure | Hierarchy | Average |
   | Home | landing | 2 | 3 | 4 | 2 | 2.75 |
   | Orders | dashboard | 4 | 4 | 3 | 4 | 3.75 |
2. Home, primary goal: "Start free trial". Competes with: 4 other buttons in the hero.
3. Problems
   - Hero buttons, home.html:12. Hick's Law. 5 buttons in one viewport.
4. Before -> after
   - 5 buttons -> 1 primary ("Start free trial") + 1 text link ("See pricing").
```

Then fix the top problems, score the screen again, and run the check again.
