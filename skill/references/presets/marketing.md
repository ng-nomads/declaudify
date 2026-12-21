# Preset: marketing

Product pages, landing pages and company sites.

## Users and goal

- Visitors arrive from search, ads or a link. They decide in seconds if the
  product fits their problem.
- They want to know: what it is, who it is for, what it costs, and how to
  start. Answer those four in that order.
- Specific, honest copy and real product screenshots convert better than
  claims.

## Layout and navigation

- Top bar: logo, 3 to 6 links (Product, Pricing, Docs, Customers), sign in,
  one primary action. Not sticky unless the page is long.
- Content max width 1120 to 1280 px with 24 px gutters (16 px on phones).
- Prose blocks max 65 to 75 characters per line.
- First screen: a headline that names the product's job, one supporting
  sentence, one primary action and an optional secondary link, and a real
  screenshot or short demo of the product.
- Left-align the hero when it has a screenshot next to it. Center only a
  short headline with nothing beside it.
- Build sections from the product's real content: a workflow walk-through,
  an integration list, a real customer story, pricing, docs link.
- Footer: product links, company, legal, contact.

## Density and type scale

- Base size 16 to 18 px. Line height 1.5 to 1.6 for body.
- Scale steps (ratio about 1.25): 16, 20, 25, 31, 39, 49 px. Use the top
  step only for the main headline. Use `clamp()` for fluid sizes, for example
  `font-size: clamp(2rem, 1.2rem + 3vw, 3rem)`.
- Section spacing 64 to 96 px on desktop, 40 to 56 px on phones.
- Use the project's brand font. If there is none, use one well-made font
  with a clear scale.

## Color

- Neutral background (white or a near-white surface from the tokens).
- One brand color from the project for links and the primary action.
- Use product screenshots for visual interest, not gradients or blobs.
- Meet WCAG 2.2 AA: 4.5:1 for text, also for text on images.

## Key screens

- **Home or product page.** Hero with real screenshot, how it works in 3 to 5
  steps with images of the real UI, integrations, one sourced customer
  quote with name and role (only if real), pricing link, final action.
- **Pricing.** A table that compares plans by real limits and features.
  Monthly and yearly with the real price. FAQ only with real questions.
- **Feature page.** One feature, shown with screenshots and a short example.
- **Customer story.** The problem, what they did, a measured result.
- **Contact or demo.** A short form: name, work email, company, message.
  [`mat-form-field`, `matButton="filled"`]
- Use `NgOptimizedImage` with `priority` on the hero screenshot.

## Real-world references

Study these for the pattern, not the brand:
- GOV.UK service start pages: plain headline, what you need, one start button.
- Stripe, Linear and Vercel product pages: real UI screenshots, specific copy.
- Basecamp and 37signals pages: long-form honest copy.
- Material 3 and Carbon websites: type scale and grid on large screens.

## Do not

- Do not use the layout-tell skeleton (pill badge, two buttons, three icon
  cards, logo strip, three tiers, FAQ, CTA band) by default. See `tells.md`.
- Do not use gradients, glass panels, glowing blobs or gradient text.
- Do not write buzzwords. Name features and results.
- Do not add stats, logos or quotes that you cannot source.
- Do not fade content in on scroll.
- Do not use emoji as feature icons.
- Do not replace the product screenshot with an abstract illustration.
