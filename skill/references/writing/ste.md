# Writing: ASD-STE100 Simplified Technical English

Use this standard for all UI text (labels, buttons, errors, empty states,
help text, alt text) and for technical docs (README, JSDoc, CLI help,
changelogs). The goal: one reading, for every reader, also for people who
read English as a second language.

This file is a short working summary in our own words. It is not the
official standard. For the full rules and the approved word list, see the
source at the end.

## Sentences

- Procedural sentence (an instruction): 20 words at most.
- Descriptive sentence (a fact): 25 words at most.
- One topic in each sentence. If you need "and" to join two ideas, make two
  sentences.
- Paragraph: 6 sentences at most. Start with the topic sentence.

| Do | Do not |
| --- | --- |
| Save the file. Then close the dialog. | Save the file and, when that is done, close the dialog and go on. |
| The service stops if the token expires. | The service, which uses a token, will be stopping when it is expired. |

## Voice and mood

- Use the active voice. Name who does the action.
- Use the imperative for instructions: "Select a row." not "You should select a row."
- Use the simple present for facts. Avoid "will", "would" and "should" when "is" or "does" is clear.

| Do | Do not |
| --- | --- |
| The server sends the response. | The response is sent by the server. |
| Enter your email address. | Your email address should be entered. |

## Words

- Use simple, common words. Prefer "use" to "utilize", "start" to "initiate", "show" to "display", "need" to "require".
- One word has one meaning. If "open" means to start a file, do not use "open" for "expand a panel". Use "expand".
- One meaning has one word. Do not mix "delete", "remove" and "erase" for the same action.
- Keep the technical names the same everywhere: the name in the UI is the name in the docs and in the code comments.
- Do not use phrasal verbs with many meanings ("set up", "carry out", "bring up") when a single verb is clear.
- Do not use slang, jokes, idioms or figures of speech.

| Do | Do not |
| --- | --- |
| Remove the item from the cart. | Get rid of the item, or delete or erase it. |
| Show the details. | Surface the details. |

## Noun phrases and -ing forms

- Do not stack more than 3 nouns. Break a long chain with "of", "for" or "in".
- Do not use -ing words as nouns when a verb is clear.
- Use the verb form for actions: "Save the file", not "File saving".

| Do | Do not |
| --- | --- |
| Settings for the user profile | User profile settings page layout options |
| Upload the image. | Image uploading |

## Articles and small words

- Keep the articles: "a", "an", "the". Do not drop them, also in labels, titles and error text.
- Keep "that" in a clause. "Make sure that the field is not empty."
- Repeat the noun instead of "it" or "this" when the link is not clear.

| Do | Do not |
| --- | --- |
| The file is too large. | File too large. |
| Make sure that the name is unique. | Make sure name unique. |

## Steps and lists

- Put steps in a vertical numbered list. One action in each step.
- Put a warning or condition before the step it applies to.
- Put the result after the step: "The dialog closes."
- Use a bullet list for items that have no order. Keep each item to the same grammar form.

```md
1. Open the **Settings** page.
2. Select **Export**.
3. Choose a format.
   The file starts to download.
```

## Angular UI text

- Button: a verb and a noun. "Save changes", "Delete project". Not "OK", "Submit" or "Yes".
- Error: say what is wrong, then what to do. "The email address is not valid. Enter an address such as name@example.com."
- Empty state: say what is missing, then give one action. "No projects yet. Select **New project** to start."
- Help text: one short sentence. Put it under the field.
- Alt text: describe the purpose of the image in 125 characters or less. Use "" for decoration.
- Tooltip and `aria-label`: same words as the visible label.

## Library docs

- JSDoc: the first sentence says what the item does, in the active voice. "Returns the user with the given ID."
- Name inputs and outputs in simple words: `selectedId`, `closed`.
- README: start with what the package does in one sentence, then the install command, then one example.
- CLI help: one line for each option, in the form "--name <value>  What it sets."
- Changelog: one line for each change, starting with a verb in the simple past or the present: "Fix the focus ring on the menu."

## Check before you finish

- Count the words in each long sentence.
- Search for "will", "should", "may", "-ing" nouns and passive verbs.
- Check that each technical name has one spelling in the whole change.

## Sources

ASD-STE100: https://www.asd-ste100.org
