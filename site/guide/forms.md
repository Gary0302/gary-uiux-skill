# Forms

> Ask little, block little, and say how to fix mistakes.

## Must

- **Every field has a visible label.** A placeholder is only for an example; it vanishes when typing starts.
- **Nothing typed is lost when something fails.**
- **An error sits under its field and says how to fix it.** "Write the date like 2026-12-26." Connect it with `aria-describedby`.
- **Say it worked only after the server confirms.** A `mailto:` form must never say Sent.
- **Never block pasting, password managers or autofill.** Set `type`, `inputmode` and `autocomplete`.
- **Enter does not submit while someone is choosing characters.** Check `event.nativeEvent.isComposing`.

## Default

- **One column, top to bottom.** Only short related fields share a row.
- **Check a field when people leave it, then as they type once it has shown an error.** Empty required fields wait for submit.
- **More than one error: put a summary on top and move focus there.** Each item links to its field. Add `noValidate` to the `<form>`.
- **Reserve a line for the error.** The button is then never pushed away.
- **Mark the exceptions: optional fields when most are required, required ones when most are not.**
- **Be forgiving.** Trim the ends and ignore spaces, hyphens and brackets.
- **Never ask twice.** Six fields at most for an enquiry or a booking.
- **Save long forms as drafts.** Ask before leaving only when something is unsaved.
- **Turn off auto-capitals and autocorrect for usernames and codes.**
- **Shake only a password or a code, and only once.**
- **A settings page either applies at once or has a save button, never both.**

## It depends

| When | Do |
|---|---|
| Choose one of 2 to 5 | Radio buttons, all visible |
| 6 to 15 options | A select |
| More than 15 | A searchable select |
| Choose several | Checkboxes that apply on save |
| On or off, effective at once | A switch |
| A rough value | A slider with a number field beside it |
| Many settings | No groups under 7, groups for 7 to 15, tabs above that |
| Several records of the same kind | Inline up to 3 fields, an editable table up to 5, collapsible panels up to 8, a drawer beyond |
| A long form | 2 to 5 steps, with a way back and a review before sending |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Keep a Next or Continue button unavailable until the required fields are filled in. [Source](https://developer.apple.com/design/human-interface-guidelines/entering-data) |
| Google | Put the error message where the helper text was, so the fields below do not jump. [Source](https://m3.material.io/components/text-fields/guidelines) |
| Microsoft | Essential instructions belong in the label or helper text, never in the placeholder. [Source](https://fluent2.microsoft.design/components/web/react/core/field/usage/) |
| IBM | Check a field as soon as the user leaves it. [Source](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) |
| Atlassian | Forms use one column, because people using screen magnifiers may miss a second one. [Source](https://atlassian.design/components/form/usage) |
| Ant Design | On settings pages, leave under 7 items ungrouped, group 7 to 15, and use tabs above 15. [Source](https://ant.design/docs/spec/research-form/) |
