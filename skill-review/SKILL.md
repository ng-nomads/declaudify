---
name: declaudify-review
description: Use after UI changes, or when the user asks for a "UX review", to "score the UI", for the "laws of UX" or for a "usability audit". It scores a screen on the 30 laws of UX and writes a JSON report.
---

# declaudify-review

An optional skill. It checks a built UI for information overload and choice
paralysis, with scores.

## When to use it

- After you build or change a screen, if the project installed this skill.
- When the user asks for a UX review, a usability audit or a score.

## Steps

1. Read `references/review.md`. It says how to look, how to score and which
   fixes are approved.
2. Read `references/laws.md`. Score each of the 30 laws from 1 to 5, or null
   when a law does not apply.
3. Write `ux-review.json` at the project root. It must follow
   `references/report.schema.json`, with all 30 laws.
4. Print a short markdown summary: the site score, the 5 category scores and
   the 5 lowest laws with the reason and the improvement.
5. Fix the lowest scores first, with the approved fixes. Then score again.
6. Run `npx @ng-nomads/declaudify report` to check the file.
