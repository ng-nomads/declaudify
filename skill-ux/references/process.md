# Plan, change, verify, report

## Plan

1. Find the purpose of the product, its users and their three most
   important tasks.
2. If a pattern library such as Mobbin is available, look at how mature
   products solve the same task. Use proven layout and interaction patterns.
   Keep the identity of the product.
3. Sort the problems: first those that stop or slow down the main task, then
   those that add noise, then the small details.
4. Decide the size of each change:

| Change | What to do |
| --- | --- |
| Small and clear (a label, a spacing token, a removed badge) | Do it. Give the reason in the report. |
| A screen gets a new structure | Make three structurally different options, with a design tool if one is available (Figma, Paper, Subframe), or as short sketches. Give the benefit and the cost of each. Wait for the choice of the user. |
| A feature does not fit any more | Ask the user. Do not remove it. |

5. Criticize your plan before you show it. Then do a second pass: remove
   each planned element that still has no clear purpose.

## Change

- Change a little at a time, and check after each step.
- Fix a shared component at its source, then check every page that uses it.
- After you remove an element, remove its styles, imports, state and logic.
  Search the code to make sure that nothing else uses them.
- Do not change unrelated features.
- Each change has a reason for usability or for maintenance.

## Verify

Do all of these before you say that the work is done:

1. Click each changed button, menu, form, filter and row.
2. Check the loading, empty, filled, error and disabled state of each changed
   screen.
3. Take screenshots before and after, with the same data and the same
   viewport: 1440, 1280, 1024, 768 and 390 px wide.
4. Look for overflow, cut text, bad alignment and layout shifts.
5. Run the type check, lint, build and tests of the project.
6. Run `npx @ng-nomads/declaudify check` and fix what it finds.
7. Look at the final rendered screens yourself.

## The last check of each screen

Ask these three questions. If an answer is "no", simplify again.

1. Can a user understand this screen in five seconds?
2. Can the user see the next action at once?
3. Is each element still necessary?

## Report

Give the report in this order. Keep each item short.

1. **Audit per page**: the problems found, with file and element.
2. **Priorities**: the usability and hierarchy problems, most serious first.
3. **Removed**: each element that you removed, and why.
4. **Text**: the old text and the new text, side by side.
5. **Components**: what you simplified, merged or reused.
6. **Screenshots**: before and after, at the same sizes.
7. **Responsive check**: the result at each of the five widths.
8. **Tests**: the commands that you ran and their results.
9. **Code removed**: the styles, imports and logic that are gone.
10. **Open questions**: what needs a design decision of the user.

For each large change, say what was wrong, what it cost the user, what you
changed and how you checked it.
