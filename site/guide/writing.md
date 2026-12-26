# Words and formats

> Use people's own words. Write facts and actions.

## Must

- **Never invent numbers, customers or quotes.** Leave it empty and say so.
- **A price, a time or an address is written one way across the page.**
- **Translate whole sentences, never pieces.** Word order differs between languages.

## Default

- **One word for one thing.**
- **An error says how to fix it, without blame or apology.**
- **Leave out what people already know.** A field called Name needs no "Please enter your name".
- **Do not mix "my" and "your".**
- **Sentence case for headings, buttons and menus.**
- **Counts read well at 0 and 1.** Use `Intl.PluralRules`.
- **The headings alone tell the story.**
- **In Taiwan, use full-width punctuation and 「」『』.**
- **Leave numbers and dates to `Intl`.** `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`.
- **Static pages carry the full date and turn it into "last week" in the browser.** Otherwise it goes stale.

## It depends

| When | Do |
|---|---|
| A time | Relative: 5 minutes ago, yesterday, last week, 2 weeks ago |
| The day itself matters (deadlines, bookings, bills) | The date; when it is near, both: next Wednesday (30 Dec) |
| A full timestamp | `2026-12-26 14:08`, in the details |
| Money | `NT$1,200`; add the code when currencies mix |
| No value | `--` in a table; in a card, leave the whole line out |
| Personal data | Phone `0912***678`; only the last four digits of a card |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Avoid “we” in the interface: write “Unable to load content”, not “We’re having trouble loading this content”. [Source](https://developer.apple.com/design/human-interface-guidelines/writing) |
| Google | Do not add an ellipsis to buttons or menu items that open a dialog. [Source](https://m3.material.io/foundations/content-design/style-guide/grammar-and-punctuation) |
| Microsoft | In body text, write zero to nine as words and use numerals from 10. [Source](https://learn.microsoft.com/en-us/style-guide/numbers) |
| IBM | Keep field labels to one to three words. [Source](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) |
| Atlassian | Avoid "please" and "sorry" in errors; "sorry" can make a problem seem worse than it is. [Source](https://atlassian.design/foundations/content/designing-messages/error-messages) |
| Ant Design | Never mix "my" and "your" in the same phrase. [Source](https://ant.design/docs/spec/copywriting/) |
