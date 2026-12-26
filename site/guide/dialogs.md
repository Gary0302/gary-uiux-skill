# Dialogs and overlays

> If you can avoid interrupting, do.

## Must

- **Focus moves in and stays in, Escape closes, and focus returns to the button.**
- **A dialog never opens another dialog.**
- **Menus and tooltips are never clipped.** Put them in the top layer: `popover`, `<dialog>` or a portal. Test on the last row.
- **Nothing important lives only in a tooltip.** Touch users never see it.

## Default

- **The button repeats the verb in the title.** "Delete 3 invoices?" gets the button Delete 3 invoices.
- **Dim the page only behind something that blocks it.** A side panel needs no backdrop.
- **It leaves the way it came.** Swipe to dismiss goes in the same direction.
- **Opening one does not nudge the page sideways.** `scrollbar-gutter: stable` on `html`.
- **Scrolling to its end does not move the page behind.** `overscroll-behavior: contain`.
- **A process with several steps is a page, not a dialog.**

## It depends

| When | Do |
|---|---|
| A decision that must come first | A dialog |
| Deleting, can be undone | Do it and offer Undo |
| Deleting, cannot be undone | Confirm and list what goes; for serious ones, type the name |
| Details, less than a screen | Expand in place |
| Details, more than a screen | A drawer |
| To share or to work in for long | Its own page |
| Going through many items | Two panes side by side |
| One extra sentence | A tooltip; a popover if it holds a button or a link |
| Phone | A bottom sheet. Base UI's Drawer for new projects; keep Vaul where it is in use |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Do not show an alert for a common action people can undo, even a destructive one such as deleting an email. [Source](https://developer.apple.com/design/human-interface-guidelines/alerts) |
| Google | A dialog has two actions at most; if there is only one, it must simply acknowledge the message. [Source](https://m3.material.io/components/dialogs/guidelines) |
| Microsoft | If an action can be undone, offer undo instead of a confirmation. [Source](https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics) |
| IBM | Never open a dialog when the user is not expecting one. [Source](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs) |
| Atlassian | Never open a dialog from another dialog. [Source](https://atlassian.design/components/modal-dialog/usage) |
| Ant Design | When the main action is destructive, name the consequence on the button: 'Delete / Cancel'. [Source](https://ant.design/docs/spec/buttons/) |
