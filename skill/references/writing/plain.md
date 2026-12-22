# Writing: Plain language (ISO 24495-1)

Use this standard for all UI text (labels, buttons, errors, empty states,
help text, alt text) and for technical docs (README, JSDoc, CLI help,
changelogs). The test: the reader can find what they need, understand it,
and use it, on the first try.

This file is a short working summary in our own words. It is not the
official standard. For the full text, see the sources at the end.

## Know the reader

- Decide who reads the text and what they want to do. A developer who installs a library and a clerk who fills a form are different readers.
- Write for the least expert reader of the real audience.
- Name the task in the title. The reader should know in one second if the page is for them.

## Help the reader find

- Put the most important thing first: the answer, the action or the warning.
- Use headings that say what the section holds. "Install the package" is better than "Getting started".
- Keep one topic in each section. Keep sections short.
- Use the same order in all similar pages, so the reader learns the pattern.
- In UI, put help next to the field it explains. Do not hide it in a separate page.

| Do | Do not |
| --- | --- |
| Your payment failed. Check the card number. | An error occurred. |
| Install | Prerequisites and initial considerations |

## Help the reader understand

- Use short sentences with the main point early. Around 15 to 20 words is a good average.
- Use everyday words. Explain a technical term the first time, or link to it.
- Use the same word for the same thing. Do not change a term to avoid repeats.
- Use "you" for the reader and "we" for the team.
- Prefer the active voice and the positive form.
- Give an example when a rule is abstract.
- Do not use abbreviations the reader may not know. Write them in full the first time.

| Do | Do not |
| --- | --- |
| You can change the language in Settings. | Language modification is facilitated through the Settings module. |
| Enter a date after today. | Do not enter a date that is not after today. |

## Help the reader use

- Write instructions as numbered steps, one action each.
- Say what the reader must do before they start.
- Show the result of a step when it is not clear.
- Use lists for options and tables for comparisons.
- In an error, say what happened, why, and how to fix it. Do not blame the reader.
- Make links and buttons say where they go: "Download the report", not "Click here".

```md
1. Open **Settings**.
2. Select **Language**.
3. Choose your language and select **Save**.
```

## Angular UI text

- Labels: a short noun or phrase the reader uses themselves. Not internal names.
- Buttons: a verb that says what happens. "Send message", "Create account".
- Placeholders do not replace labels. Use a hint text under the field for format help.
- Error: "Your password needs at least 12 characters." Not "Invalid input".
- Empty state: say why it is empty and what to do next.
- Alt text: say what the image tells the reader, not "image of". Use "" for decoration.
- Dates, numbers and units: use one format, and name the unit.

## Library docs

- First sentence of the README: what the library does, and for whom.
- Show a working example before the full API list.
- JSDoc: one plain sentence, then the parameters, then an example when the use is not obvious.
- Explain why a rule exists when the reader may be tempted to break it.
- In a changelog, write what changed for the reader, not what changed in the code.

| Do | Do not |
| --- | --- |
| Fix: the menu now closes when you press Escape. | Refactor key handler. |

## Test the text

- Read it aloud. Cut what you stumble on.
- Ask: can a new reader do the task with only this text?
- Remove words that add nothing: "very", "just", "simply", "basically".
- Check headings alone: do they tell the story of the page?

## Sources

ISO 24495-1 / https://www.plainlanguage.gov
