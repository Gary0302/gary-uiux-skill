# Layout

> Decide what matters most, then arrange everything around it.

## Must

- **The page never scrolls sideways.** Not at 320px wide, not at 200% zoom. A wide table scrolls inside its own box.
- **Nothing covers the text.** That includes sticky headers, floating layers and pictures. Content leaves room as tall as any fixed bottom bar.
- **Long text never squashes an avatar, icon or row action.** Give the text column `min-width: 0` and fixed-size items `flex-shrink: 0`. Test with a 60-character email address.
- **A smaller screen never loses a feature.** Move it into a menu instead.

## Default

- **One thing dominates each screen.** Make the rest about half its size. A 10% difference does not read as hierarchy.
- **Put the most important thing top left.** Top right in right-to-left languages.
- **Choose the layout from the space available, not the device.** Container queries for components, media queries for pages.
- **A phone gets another layout, not a squeezed one.** Sidebars become drawers, columns stack, minor columns fold away.
- **Check four widths: 375, 768, 1024 and 1440.** Then 320px, 200% zoom and a short landscape phone.
- **Edges line up exactly or differ clearly.** An offset of 1 to 4px looks like a mistake.
- **At most two left edges in one section.** Do not mix left-aligned and centred text on a page.
- **Cards are for repeated items and tools that need a frame.** Never a card inside a card.
- **Fill every row of cards.** For five, use 3 + 2 with the last two wider, or change the number of columns.
- **Hover, focus and selection never move the neighbours.** Reserve room for the border and the bold label at rest.
- **Top-align an avatar or icon once the text beside it can wrap.**
- **End the first screen on a whole element or an obvious crop.** Never halfway through a heading or a button.
- **No empty stretch taller than half a screen.** A full-page screenshot shows it at once.
- **No scroll area inside another scroll area.**
- **Lead with a summary, then expand.** Detail pages are the opposite: lay everything out.
- **Name your z-index values.** Sticky header 10, sidebar 20, floating layers 40, dialogs 100, notifications 1000. Never 9999.

## It depends

| When | Do |
|---|---|
| Tools and admin pages | A fixed 240px sidebar and a fluid content area. The sidebar sits flush, not as a floating rounded box |
| Content and marketing pages | Stacked sections, content up to 1152px wide |
| Wide tables, canvases and maps | Full width |
| Full height for app shells and drawers | `100dvh` |
| Full height for a marketing hero | `100svh`, so it does not jump when the phone's toolbar hides |
| Native apps | Numbers for each platform are in [platforms.md](../../references/platforms.md) |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Choose the layout from the space available (size class), never from device type or orientation. [Source](https://developer.apple.com/design/human-interface-guidelines/layout) |
| Google | Use one pane on compact and medium windows, and two panes on expanded and large ones. [Source](https://m3.material.io/foundations/layout/breakpoints/overview) |
| Microsoft | Windows apps use just three widths: small up to 640 pixels, medium up to 1007, and large from 1008. [Source](https://learn.microsoft.com/en-us/windows/apps/design/layout/screen-sizes-and-breakpoints-for-responsive-design) |
| IBM | From 1056px wide, the grid has 16 columns. [Source](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) |
| Atlassian | Content is capped at 1296px by default, or 864px for long-form reading, margins included. [Source](https://atlassian.design/foundations/grid) |
| Ant Design | In a left-right layout, the left navigation keeps a fixed width and only the work area scales. [Source](https://ant.design/docs/spec/layout/) |
