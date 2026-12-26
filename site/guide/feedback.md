# Feedback and notifications

> If the result is visible, do not announce it.

## Must

- **Errors and anything that needs action never vanish by themselves.**
- **Changes are announced to screen readers.** `role="status"`, or `role="alert"` when urgent. A full sentence: "3 items in the cart".
- **When something has failed, every loop stops.** A spinning icon says it is still trying.
- **Success and failure differ with the sound off and the screen in grey.**

## Default

- **Success is a tick, one sentence and on you go.** No OK button, no confetti.
- **A notification stays 4 seconds, longer if it has more to read.** And longer still when it holds an Undo.
- **Name the thing.** Retry 3 photos, not Retry.
- **If the result is unknown, say so.** It is neither success nor failure.
- **Put a status next to the thing it describes.**
- **One banner at a time.**
- **Badges and hints are for things that need attention now.**
- **Any temporary hint stays at least 1 second.**

## It depends

| When | Do |
|---|---|
| A wrong field | Under the field |
| The whole page is affected | A banner on top that stays |
| Done, or can be undone | A notification |
| Failed and needs action | In place, with a retry |
| A decision comes first | A dialog |
| The end of a long process | Its own result page |
| A background job finished | A notification that also stays in the inbox |
| Kiosks and wall displays | No toasts; change the whole screen |
| A scan locks on | Lock, tick, one sound, one sentence, and on within 0.6 seconds |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Confirm success only for important actions; people expect things to work and mainly need to know when they fail. [Source](https://developer.apple.com/design/human-interface-guidelines/feedback) |
| Google | A snackbar with an action stays until the user acts on it or dismisses it. [Source](https://m3.material.io/components/snackbar/guidelines) |
| Microsoft | Show at most four toasts at a time, 16 pixels apart. [Source](https://fluent2.microsoft.design/components/web/react/core/toast/usage/) |
| IBM | A toast with an action stays until the user dismisses it. [Source](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications) |
| Atlassian | Critical warnings and errors must never disappear on their own. [Source](https://atlassian.design/components/flag/usage) |
| Ant Design | Messages vanish after 3 seconds by default, so important failures should use a dialog instead. [Source](https://ant.design/docs/spec/feedback/) |
