# Typography

> Most of a screen is text. Set it well and most of the work is done.

## Must

- **Input text is at least 16px on phones.** Any smaller and iOS zooms the whole page.
- **Never cut off a number, an amount or a date.**
- **Long strings can wrap.** Use `overflow-wrap: anywhere` on IDs, addresses and anything people type.
- **Mark the language.** `lang="zh-Hant"` for Traditional Chinese, so glyphs and punctuation are right; `lang="en"` on English passages inside it.

## Default

- **Three to five sizes and at most three weights.** Body 400, labels 500, headings 600.
- **Build hierarchy from space and weight, then size, and colour last.**
- **Headings are at least 1.25 times the body size.** Dense lists may use weight instead.
- **The main heading takes two lines at most, at every width.** Shrink it until it fits. Five words or more: 40 to 64px. Keep 80px and up for very short ones.
- **A line holds 45 to 75 characters, or about 40 Chinese ones.** Put `max-width` on the element that sets the font size, or `ch` measures the wrong size.
- **Set line height as a multiple, not in pixels.** The longer the line, the larger it should be.
- **`text-wrap: balance` for headings, `pretty` for body text.**
- **Align left, never justify.** Browsers stretch the gaps unevenly.
- **Use `tabular-nums` for numbers that change or get compared.**
- **Leave the gap between Chinese and Latin text to `text-autospace: normal`.** Never put spaces in the data; they break copying and search.
- **List the Latin font first, then the Chinese one.** `Inter, system-ui, 'PingFang TC', 'Noto Sans TC'`.
- **Set Chinese body text in system fonts.** A Chinese web font runs to several megabytes; if you need one, use a sliced version.
- **Load every bold and italic you use.** Otherwise the browser fakes one. `font-synthesis: none` on headings exposes a missing file.
- **Text does not jump when the font arrives.** `font-display: swap`, and a fallback matched with `size-adjust`.
- **Only touch letter-spacing on Latin text.** About -0.03em from 48px up, never tighter than -0.04em. Leave Chinese alone.
- **Never set a whole sentence in capitals.**
- **Monospace is for code, data and IDs.** Set inline code at 0.875em so it looks the same size.
- **Put `dir="auto"` on names people type.** Arabic names then display correctly.

## It depends

| When | Do |
|---|---|
| Long reading | 16px, line height 1.6, or 1.75 in Chinese |
| Ordinary product screens | 15px, line height 1.6 |
| Dense tools and tables | 14px on a 22px line |
| Secondary text | 13px; labels and times 12px, never less |
| Headings in tools | Fixed sizes. Only marketing pages scale with `clamp()` |
| Text that does not fit | Wrap it if you can. Cut file names, paths and IDs in the middle, titles at the end, and always offer the full text |
| Choosing a face for a brand page | Use the brand's own. Leave Inter, Geist and Space Grotesk to tools |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Default text is 17 pt on iPhone and iPad with an 11 pt minimum; on Mac it is 13 pt with a 10 pt minimum. [Source](https://developer.apple.com/design/human-interface-guidelines/typography) |
| Google | Keep lines of text between 40 and 60 characters at every window size. [Source](https://m3.material.io/foundations/layout/breakpoints/overview) |
| Microsoft | On Windows, do not go below 12px regular or 14px semibold. [Source](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography) |
| IBM | Carbon has two type sets: productive with a 14px base for product screens, and expressive with a 16px base for web pages. [Source](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets) |
| Atlassian | Long-form text should be at least 16px; the smallest size in the system is 12px. [Source](https://atlassian.design/foundations/typography/applying-typography) |
| Ant Design | Outside display pages, a product should use only three to five font sizes. [Source](https://ant.design/docs/spec/font/) |
