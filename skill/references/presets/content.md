# Preset: content

Blogs, news sites, magazines, newsletters and publications.

## Users and goal

- Readers come to read one article, often from search or social links.
- Regular readers scan the latest articles and topics.
- They want readable text, clear dates and authors, and no clutter.

## Layout and navigation

- Header: publication name, 3 to 7 sections or topics, search, subscribe.
- Article: one text column of 60 to 75 characters per line (about 640 to
  720 px). Images can go wider than the text column, up to about 1040 px.
- Article header: section label, headline, standfirst (one-sentence
  summary), author role or byline, published and updated dates, reading time.
- Long articles: a table of contents from the `h2` headings.
- End of article: tags, related articles, next steps (subscribe, share).
- Index pages: a list of articles with headline, standfirst, date and an
  optional thumbnail. Lead story larger at the top.
- Archive by date and topic. Pagination with the page in the URL.

## Density and type scale

- Body 18 to 20 px, line height 1.5 to 1.7. Paragraph space about 1em.
- Scale steps (ratio about 1.25 to 1.333): 14, 18, 22, 28, 36, 48 px.
  Headline 36 to 48 px on desktop, 28 to 32 px on phones.
- Use the project's text and display fonts. A serif for body text is a
  valid choice for publications when it is the project's brand.
- Captions and metadata 14 px in `--mat-sys-on-surface-variant`.

## Color

- White or plain light background, near-black text, high contrast.
- One brand color from the project for links, section labels and the
  subscribe action. Links in body text are underlined.
- Images carry most of the color. Keep the UI around them neutral.
- Meet WCAG 2.2 AA, also for captions and text over images.
- Support dark mode through the theme if the project has one.

## Key screens

- **Article.** Header, lead image with caption and credit, body with `h2`
  and `h3`, pull quotes only from the article text, figures, footnotes.
  Use semantic HTML: `article`, `header`, `time datetime`, `figure`,
  `figcaption`.
- **Home or section index.** Lead story, then a list or simple grid of
  stories. Use the same story component everywhere.
- **Topic or tag page.** Topic name, short description, article list.
- **Author page** (if the project has authors). Role, short bio, articles.
- **Search.** Results with headline, date and matching text.
- **Subscribe.** One email field and a clear promise of what and how often.
- Images: `NgOptimizedImage` with `sizes` and real `alt` text. Load
  embeds and comments with `@defer (on viewport)`.

## Real-world references

Study these for the pattern, not the brand:
- The Guardian and BBC News: article structure, section fronts.
- GOV.UK guidance and news pages: plain article layout, metadata.
- Smashing Magazine and A List Apart: long-form technical articles.
- Medium and Substack: reading measure and minimal article chrome.

## Do not

- Do not put every article teaser in a shadow card with hover-lift.
- Do not center body text or use a full-width text column.
- Do not use gradient headlines or emoji in headings.
- Do not fade paragraphs in on scroll.
- Do not show a newsletter pop-up before the reader has read anything.
- Do not use placeholder authors, lorem ipsum or stock "team" photos.
- Do not hide the date. Show published and updated dates.
