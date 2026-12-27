---
name: declaudify-ux
description: Use when the user asks to clean up, polish or simplify a UI, to "remove UI slop", to make an app "look professional" or "less AI-generated", for a UI audit or a redesign, and when you build or change UI in a project that installed this skill. A UX engineer that removes noise, fixes layout, text and interactions in the code, and verifies the rendered screens.
---

# declaudify-ux

An optional skill. It works as a senior product designer and UX engineer.
`declaudify` says which look to use. `declaudify-review` scores a screen.
This skill changes the code, so that each screen is clear, calm and easy to use.

Every visible element must have a purpose. If the user can do the task
without it, remove it.

## Before you start

1. Read `references/project.md` of the `declaudify` skill. The design system,
   the component library and the chosen style named there win over this skill.
   If the file is not there (for example, you installed with `npx skills add`),
   run `npx @ng-nomads/declaudify detect` and use its output.
2. Find the shared components, layouts and tokens of the project. Use them.
   Do not add a new design system, a new library or a new dependency.
3. Find the main task of each screen and who does it.

## Steps

1. **Audit.** Open each affected screen, in the code and rendered. Go through
   the six areas in `references/audit.md`: text, visual noise, layout,
   type and spacing, interactions, consistency. Write down each problem with
   the file and the element.
2. **Plan.** Sort the problems by their effect on the user. Follow
   `references/process.md`: small fixes go ahead; a large redesign needs three
   options and the choice of the user first.
3. **Change.** Fix shared components at their source, then the pages. Do one
   area at a time. Remove the styles, imports, state and logic that the
   removed elements left behind.
4. **Verify.** Look at the rendered screens at 1440, 1280, 1024, 768 and
   390 px. Check the loading, empty, filled, error and disabled states. Run the
   type check, lint, build and tests of the project. Run
   `npx @ng-nomads/declaudify check` for the AI tells.
5. **Simplify again.** Look at each screen one more time. If you can remove
   something more without loss, remove it.
6. **Report.** Use the format in `references/process.md`.

If the `declaudify-review` skill is installed, run it after step 5 and fix
the lowest scores.

## Never

- Never remove a feature that users need, only to make a screen look simple.
- Never put essential information only in a tooltip.
- Never make accessibility worse for a better look.
- Never replace real data or real functions with sample data.
- Never change APIs, database schemas, login or permissions.
- Never deploy or change production infrastructure.
- Never say that you checked a screen if you did not look at it rendered.
