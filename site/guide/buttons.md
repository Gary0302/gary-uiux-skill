# Buttons

> One main button per screen, and its words say what happens.

## Must

- **Buttons are `<button>`, links are `<a>`.** A `<div onClick>` cannot be reached by keyboard.
- **A request cannot be sent twice.** Block it while it runs, and use an idempotency key on the server.

## Default

- **One main button per screen.** If you cannot tell which it is, make them all secondary.
- **Name the action and the thing: Create invoice.** Not OK, Submit or Learn more.
- **Keep the submit button active and say what is missing when it is pressed.**
- **If a button must be disabled, say why next to it.**
- **Save, Saving and Saved are the same width.** The longest label sets it; lay the spinner on top.
- **Set a minimum width, never a fixed one.** Translations run about 30% longer.
- **Design every state: default, hover, focus, pressed, disabled, busy, selected.**
- **React within 100ms of the press, act on release, cancel if the finger slides off.**
- **Keep destructive actions apart and never give them the main style.**
- **Show an action once per screen.** Hide the one in the header while the one in the page is visible.
- **A copy button handles failure.** Select the text so people can copy it themselves; show the tick for 2 seconds.

## It depends

| When | Do |
|---|---|
| A form on a page | Main button on the left, in line with the fields |
| A dialog | Main button on the right |
| Back or previous | On the left |
| Takes time and stays on the page | The button turns into progress, then a tick; on failure it goes back and says why beside it |
| A small action that cannot be undone | Hold for about 2 seconds; it snaps back in 0.2 when released |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Never make a destructive button the primary one, even when it is the most likely choice. [Source](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| Google | Use the filled button sparingly, ideally for one action per page. [Source](https://m3.material.io/components/buttons/guidelines) |
| Microsoft | Do not use OK as the button that dismisses an error message. [Source](https://fluent2.microsoft.design/components/web/react/core/button/usage/) |
| IBM | On full-page designs, put the primary button on the left. [Source](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines) |
| Atlassian | Avoid disabled buttons: keep the button pressable and let validation explain what is still missing. [Source](https://atlassian.design/components/button/usage) |
| Ant Design | When unsure which button style to use, choose the default button. [Source](https://ant.design/docs/spec/buttons/) |
