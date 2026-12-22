# Writing: Microsoft Writing Style Guide

Use this standard for all UI text (labels, buttons, errors, empty states,
help text, alt text) and for technical docs (README, JSDoc, CLI help,
changelogs). The voice: warm, crisp and ready to help. Short words, clear
next step.

This file is a short working summary in our own words. It is not the
official guide. For the full rules, see the source at the end.

## Voice

- Be warm and relaxed. Talk like a helpful person, not like a manual.
- Be crisp and clear. Get to the point, then stop.
- Be ready to help. Say what the reader can do next.
- Use contractions (it's, you'll, don't) in conversational text. Keep them out of legal and error text that must be exact.
- Use second person: "you".
- Do not use jargon, buzzwords or marketing claims.

| Do | Do not |
| --- | --- |
| You're all set. | The operation has completed successfully. |
| We couldn't find that page. | Error 404: resource not located. |

## Words and sentences

- Use short words. "Use", "help", "start", "end".
- Make sentences short. Cut every word that does no work.
- Put the main point first. Put the condition before the action.
- Use the active voice and the present tense.
- Use positive phrasing: tell the reader what to do, not what to avoid.
- Use bias-free language. Say "allow list" and "deny list", "primary" and "secondary".
- Use "select" for choosing an item. Use "enter" for typing.

| Do | Do not |
| --- | --- |
| To save your work, select **Save**. | Select **Save** in order to save your work. |
| Use a strong password. | Don't use a weak password. |

## Capitalization and punctuation

- Use sentence case for headings, titles, buttons and labels: "Create a new project".
- Capitalize only the first word and proper nouns.
- Use the serial comma: "red, green, and blue".
- Skip the period on short labels, buttons and list items that are not full sentences.
- Use one space after a period. Do not use exclamation marks, except for a real celebration.

## Headings and lists

- Make headings short and useful. Start task headings with a verb, or use a noun for concepts.
- Use a numbered list for steps in order, and a bullet list for items.
- Start every list item the same way, with the same grammar form.
- Introduce a list with a sentence that ends in a colon.

```md
To export your data:

1. Open **Settings**.
2. Select **Export**.
3. Choose a format.
```

## Angular UI text

- Button: a clear verb, sentence case. "Add to cart", "Save changes". Avoid "OK" when a verb is better.
- Error: say what happened and what to do, with no blame. "That email address isn't valid. Check it and try again."
- Empty state: friendly, with one action. "Nothing here yet. Add your first task."
- Confirmation: name the action. "Delete this project?" with the buttons "Delete project" and "Keep project".
- Help text: one short sentence under the field.
- Alt text: say what matters in the image, in a short phrase. Use "" for decoration.
- Placeholders show an example, never a label.

## Library docs

- README: what it is, who it is for, how to install it, one working example.
- Lead with the task the reader wants to do, then the API detail.
- JSDoc: start with a verb. "Gets the selected row." Describe each parameter in one phrase.
- Keep code samples short and complete. Name things for what they are.
- Link text says where the link goes. Do not use "click here".
- Changelog: one line per change, in plain words, with the effect for the reader first.

| Do | Do not |
| --- | --- |
| The menu now closes when you press Esc. | Fixed keydown handler in menu. |

## Accessibility and inclusion

- Do not rely on color words alone ("the red button"). Add the label.
- Write for screen readers: meaningful link text, real headings, alt text.
- Avoid idioms and culture-specific examples. They do not translate well.

## Sources

Microsoft Writing Style Guide: https://learn.microsoft.com/style-guide
