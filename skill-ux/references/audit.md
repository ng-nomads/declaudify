# UI audit: six areas

Check each affected screen for the items below. For each problem, write down
the file, the element, what is wrong and what it costs the user.

Use the design system and the chosen style for every fix. Never fix a problem
with an AI tell (see `references/tells.md` of the `declaudify` skill).

## 1. Text

- Remove each sentence that the user does not need to do the task.
- Remove headings that repeat the page title, sub-labels that repeat the
  label, and paragraphs that explain the obvious.
- Use the words of the customer. Remove database names, code names and
  internal team words from the screen.
- Use one term for one concept on all screens.
- Show each fact one time on a page.
- Give each input one clear label. Keep helper text only when the user needs
  it to fill in the field or to recover from an error.
- Name buttons by their result: "Create project", not "Submit" or "OK".
- Remove slogans, jokes in headings and motivation text.
- Do not write contrast phrases of the type "X, not Y" for effect.
- Remove small upper-case labels above headings, and numbers such as "01".
- Do not join unrelated facts with dots, pipes or other separators. Use
  layout and space.
- Move optional explanations to contextual help that a keyboard can reach.

## 2. Visual noise

- Remove containers that only decorate. Never put a card in a card.
- Use the fewest borders that still show the structure.
- No colored left borders as decoration.
- A badge is for an exception, a warning or a state that needs action. Remove
  badges that show normal metadata or the default state.
- Remove statistic tiles, counters, time stamps and share buttons that the
  user cannot act on.
- Remove gradients, glows, heavy shadows, pulsing dots and decorative
  backgrounds.
- Remove sparkle icons. Keep an icon only when it helps the user recognize
  an item or an action.
- Use color for meaning, and the same color for the same meaning.
- Hide sections that do not apply to this user or this context.
- Show an empty state with an action only when the user can add the missing
  data. When an empty result needs attention, say why it is empty.

## 3. Layout and hierarchy

- Each screen has one main visual element. The main task is clear at once.
- Put related items close together. Put more space between groups.
- Put each control next to the content that it changes.
- Keep the main content and the main action visible without long scrolling.
  Check a 14-inch laptop screen (about 1440 x 900).
- Use the shared page container of the project.
- Use the width before you wrap or cut text. Remove maximum widths that only
  make empty space.
- Align headings, labels, buttons and table columns exactly.
- Give sibling controls the same height.
- Make oversized headers, paddings and sections smaller.
- Keep space for loading, hover, active and selected states, so that nothing
  moves. Do not change the font weight on selection if the text then moves.

## 4. Type and spacing

- List the font families, sizes, weights and line heights in use. Keep a
  small, clear scale.
- Remove extra bold text and oversized text. Items of equal importance get
  the same size.
- Check the contrast of all text (WCAG 2.2 AA).
- Use the spacing tokens of the project. Remove one-off margins and paddings.
- Use the same corner radius for the same type of component.
- Use a monospace font only for code, commands and IDs, or where the theme
  of the project uses it. Menus and dropdowns use the body font.
- Align numbers in tables to the right, with the same number of decimals.
- Make the screen denser where empty space only adds scrolling, but keep it
  easy to read.

## 5. Interactions

- A row that opens a page is clickable on its full area, with a visible cue
  before hover. Actions in the row, keyboard access and text selection still
  work.
- Show a summary first and the details on request. Shorten long lists with a
  "Show more" button that says what it shows.
- Make the main action of a view clear. Usually that is one filled button. A
  dashboard or a work screen can have one per panel: then rank them. Primary,
  secondary and destructive actions must look different.
- Never open a dialog from a dialog. Use a drawer, an inline edit or a page.
- Keep tabs, filters, sort order and page number in the URL. A reload or a
  shared link shows the same view.
- Use one loading skeleton with the shape of the final layout. No chains of
  skeletons, no extra spinners, no flashes.
- Never show the empty state while the data loads.
- Give clear feedback after each action. Block double submits.
- Remove animations that make the user wait.

## 6. Consistency

- Before you make a component, look for one that exists. Use the existing
  buttons, inputs, tables, menus, dialogs and navigation.
- Find components that do the same thing. Keep one.
- When you fix a page, fix its sibling pages the same way.
- Use the same header, action position, navigation and alignment on all
  pages.
- Hover, focus, disabled, selected and error states look the same everywhere.
- Use one icon set, one icon size and one stroke width.
- Use the real logos of external services, with an accessible name. Every
  icon-only control has an accessible name.
- Keep one strong anchor on each screen, but do not make all screens look
  the same.
- Remove charts that do not help a decision. A line chart uses straight lines
  and visible points. A data set with one value still shows its point. No
  decorative distortion.
