---
name: declaudify
description: Use before you build, restyle or review any UI (page, screen, component, landing page, dashboard, form, layout or CSS). It makes the UI use the project's own design system, or the user's chosen default style, instead of the default AI look.
---

# declaudify

Not every site built with an AI agent should look like one.

This skill replaces the default AI look with:

1. The project's own design system and component library, if it has one.
2. Else the user's one default style, the same in all their projects.
3. Conventional UX patterns for the product type, as mature design systems
   use them (GOV.UK, Material 3, Carbon, Primer, Polaris, Atlassian).

Do not build a component library or a token system first. Use what exists.

## Workflow

Do these steps in this order for every UI task.

1. **Read `references/project.md`.** The install step writes it. It names the
   component library, the Angular version, the style files, the tokens, the
   `Style: <name>` line, a `Writing: <name>` line and an optional
   `Preset: <name>` line. If it says
   "Global default", it applies to every project of this user.
   If the file is not there (for example, you installed with `npx skills add`),
   run `npx @ng-nomads/declaudify detect` and use its output.
2. **Choose the look.**
   - If the project has its own design system or component library, use it.
     It wins over everything in this skill.
   - Else read `references/styles/<name>.md` for the `Style:` line
     (`material3`, `ngnomads` or `tailwind`). Make every component follow it.
   - A new project with no code: use the style as it is. Do not ask for a
     brand system and do not invent one.
3. **Read the preset, if there is one.** `references/presets/<name>.md` gives
   the layout and UX patterns for the product type: `saas-app`, `marketing`,
   `shop`, `docs`, `forms` or `content`. If there is no preset line, choose
   the closest one.
4. **Read the writing standard.** Before you write UI text (labels,
   buttons, errors, empty states, help text, alt text) or docs (README,
   JSDoc, CLI help, changelogs), read `references/writing/<name>.md` for the
   `Writing:` line (`ste`, `plain`, `google` or `microsoft`). Default: `ste`.
5. **Build.** Reuse the project's existing components first. Use
   `references/components.md` for patterns and `references/angular.md` for
   library components.
6. **Avoid the tells.** Read `references/tells.md`. Remove each tell from
   your change.
7. **Run the checker.** Run `npx @ng-nomads/declaudify check`. Fix each
   finding. Run it again until it reports no findings.
8. **Report.** Name the style or design system, the writing standard, and the
   components you used.

If the `declaudify-review` skill is installed, use it after UI changes.

## Decide in this order

When two sources disagree, the higher item wins.

1. The user's explicit instruction for this task.
2. The project's design system, component library and tokens.
3. Existing screens in the project that do the same job.
4. The style in `references/styles/<name>.md`.
5. The preset in `references/presets/<name>.md`.
6. The patterns in `references/components.md`.

## Rules for every screen

- One primary action per view. Buttons have verb labels.
- Use the library or style component for each control. Do not hand-roll.
- Use tokens for color, type, spacing and radius. No hex in components.
- Give each screen its empty, loading, error and success states.
- Write all UI text and docs to the standard in `references/writing/<name>.md`.
- Write specific, true copy. Use the user's real content when you have it.
- Meet WCAG 2.2 AA: 4.5:1 text contrast, visible focus, keyboard access,
  24 px minimum targets (48 px on touch layouts).
- Respect `prefers-reduced-motion`.

## Never

Each line points to a section in `references/tells.md`.

- Never fill headline text with a gradient (`gradient-text`).
- Never use purple, indigo, violet or pink gradients (`purple-gradient`).
- Never use framework default indigo or violet as the brand (`default-indigo`).
- Never use the cream and terracotta look unless it is the brand (`claude-palette`).
- Never use emoji as icons, bullets or decoration (`emoji-icons`).
- Never use glass panels, backdrop blur or glowing blobs (`glass-blur`).
- Never make every card move or scale on hover (`hover-lift`).
- Never put everything in shadow cards, or cards in cards (`card-overuse`).
- Never add thick colored left borders as decoration (`border-left-accent`).
- Never fade and slide content in on scroll (`fade-in-up`).
- Never write buzzword copy (`buzzwords`).
- Never ship fake people, lorem ipsum, fake quotes or fake stats (`placeholder-people`).
- Never use one default font with no type scale (`default-font`).
- Never hand-roll a control the library already has (`hand-rolled-control`).
- Never use the generic landing page skeleton (see "Layout tells").
