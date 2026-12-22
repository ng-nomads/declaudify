# Writing: Google developer documentation style

Use this standard for all UI text (labels, buttons, errors, empty states,
help text, alt text) and for technical docs (README, JSDoc, CLI help,
changelogs). The voice: friendly, direct, like one developer who talks to
another.

This file is a short working summary in our own words. It is not the
official guide. For the full rules, see the source at the end.

## Voice and tone

- Be conversational but professional. Write the way you would explain it to a colleague at a desk.
- Use second person: "you". Do not use "the user" for the reader.
- Use the present tense. "The method returns a list", not "will return".
- Use the active voice. Say who does the action.
- Do not use hype, jokes or exclamation marks.
- Do not use "please" in instructions. Do not say "simply" or "easily".

| Do | Do not |
| --- | --- |
| You can set the size with the `size` input. | The size can be set by the user through the `size` input. |
| The component emits a `closed` event. | The component will emit a `closed` event. |

## Words

- Use short, common words. "Use", not "utilize".
- Use "can" for ability and permission. Use "might" for possibility.
- Avoid Latin abbreviations ("e.g.", "i.e.", "etc."). Write "for example" and "that is".
- Write numbers as digits for values. Write "one" for the single word use.
- Use the exact name of a UI element, in bold. Use code font for code, file names and commands.

## Headings and structure

- Use sentence case in headings: "Install the package".
- Make the heading say the task. For a task page, start with a verb: "Add a route".
- Do not skip heading levels. Do not put two headings together with no text between.
- Start with the point. One idea in each paragraph.
- Use a numbered list for steps and a bullet list for unordered items.
- Use a table when items have the same attributes.

## Procedures

- Start each step with a verb. One action in each step.
- Put the condition or place before the action: "In the **Settings** page, select **Save**."
- Tell the reader the result when it helps: "The page reloads."
- Use "select" for clicking or tapping, not "click on".

```md
1. In the toolbar, select **Export**.
2. Choose a format.
3. Select **Download**.
```

## Angular UI text

- Button: a verb phrase in sentence case. "Save changes", "Add member".
- Error: say what went wrong and how to fix it, in a calm tone. "We could not save the file. Check your connection and try again."
- Empty state: one sentence about the state, one action. "You have no projects. Create one to get started."
- Help text: short, in second person. "Use 3 to 20 characters."
- Alt text: describe what the image shows or does, as a short phrase, with no "image of".
- Do not use ALL CAPS or title case in labels.

## Library docs

- README: one sentence for what the library is, then install, then a minimal example, then links.
- Code samples: they must run. Keep them short and add comments only where the code is not clear.
- JSDoc: begin with a verb in the third person present: "Returns the current user."
- Document parameters with their type and what they mean, not only their name.
- Link to other pages with descriptive text, not "here".

| Do | Do not |
| --- | --- |
| See the [routing guide](#). | Click [here](#) for routing. |

## Changelog and CLI help

- Changelog: one line per change, start with a verb, say what the reader can now do or what broke.
- CLI help: one line per option. Show the option, its value and what it does.
- Show the most common command first.

## Check before you finish

- Search for "will", "the user", "please", "simply" and passive voice.
- Check headings for sentence case.
- Run each code sample and each command.

## Sources

Google developer documentation style guide: https://developers.google.com/style
