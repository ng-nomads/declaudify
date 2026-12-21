# Preset: forms

Form-heavy services: government services, applications, claims, onboarding,
enterprise request flows.

## Users and goal

- Users must complete a task: apply, register, claim, request, pay.
- Many use the service once. Many are stressed, on a phone, or use
  assistive technology.
- They want to finish without errors and know what happens next.

## Layout and navigation

- Simple header: service name and sign out. No marketing nav.
- One column, max width about 640 to 720 px, left-aligned.
- "One thing per page": one question or a small group of related fields
  per page. Each page has its own route.
- A "Back" link at the top of each question page.
- Show progress for long flows: "Step 2 of 5" or a task list page with the
  status of each section. A `mat-stepper` fits short flows only.
- End with "Check your answers": a summary list of each answer with a
  "Change" link back to that page. Then a confirmation page.
- Save progress for long flows. Tell the user how.

## Density and type scale

- Base size 16 px minimum (19 px is the GOV.UK body size on desktop).
- Scale steps: 16, 19, 24, 36, 48 px. Page heading 32 to 48 px.
- Line height 1.3 to 1.5. Field labels at body size, bold or medium.
- Spacing scale 5, 10, 15, 20, 30, 40, 50 px (GOV.UK) or 8, 16, 24, 32, 48 px.
- Inputs at least 40 px high. Touch targets 44 to 48 px.
- Material: keep `density: 0`.

## Color

- White or plain neutral background. Black or near-black text.
- One brand color from the project for links and the primary button.
- Error color only for errors, always with text. Focus state very visible
  (for example a 3 px yellow or brand outline).
- Meet WCAG 2.2 AA. Do not rely on color for required or error state.

## Key screens

- **Start page.** What the service does, who can use it, what you need,
  how long it takes, one "Start now" button.
- **Question page.** The question as the page heading (`h1` is the label),
  hint text, the field, "Continue" button [`mat-form-field`, `mat-hint`,
  `mat-radio-group`, `matButton="filled"`].
- **Error state.** Error summary at the top with links to each field, focus
  moved to it, "Error:" prefix in the page title, message at the field
  [`mat-error`].
- **Task list.** Sections with status tags ("Completed", "In progress",
  "Not started").
- **Check your answers.** Summary list: question, answer, "Change" link.
- **Confirmation.** Reference number in a panel, what happens next, contact.
- Use radios for 2 to 6 options, not a select. Use checkboxes for "all that
  apply". Use separate day, month, year fields for known dates.
- Use reactive forms with `Validators`. Validate on submit, not on every key.
- Set `autocomplete` on name, email, address and phone fields.

## Real-world references

Study these for the pattern, not the brand:
- GOV.UK Design System and its "question pages", "check answers" and
  "task list" patterns.
- US Web Design System (USWDS): form templates and step indicator.
- NHS digital service manual: forms and error messages.
- IBM Carbon: form and notification guidance for enterprise.

## Do not

- Do not put many unrelated questions on one long page.
- Do not use placeholder text as the label.
- Do not disable the submit button to show errors. Let users submit and
  show the error summary.
- Do not use toasts for validation errors.
- Do not add decoration: cards around fields, gradients, emoji, animations.
- Do not ask for data you do not need. Explain why you ask for sensitive data.
- Do not clear the form after an error.
