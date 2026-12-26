# Design tokens

> Names say what a value is for, not what it looks like.

## Must

- **If the project has a design system, use it.** Never add a second one beside it.
- **Components use semantic names only.** `bg-primary` and `text-muted-foreground`, not `#0f766e` or `gray-500`.

## Default

- **Three layers: raw value, meaning, component.** `teal-700` → `--primary` → `--button-bg`. Add the third only when needed.
- **A name is the same in both themes; only its value changes.**
- **Pick a token for its meaning, not because the colour happens to match.** Otherwise the next theme breaks it.
- **Sizes, corners, spacing and durations come from a scale too.** If you need a new step, add it on purpose.
- **Two curves are enough: one to enter, one to move.** Sheets may have their own: `cubic-bezier(0.32, 0.72, 0, 1)`.
- **Mix greys in OKLab, not OKLCH.** OKLCH turns near-greys pink.

## It depends

| When | Do |
|---|---|
| A new project | Import `tokens.css` and `typography.css` |
| A shadcn project | Import only `shadcn-bridge.css`, which adds what shadcn lacks |
| It has its own design system | Rename the classes in the templates |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Use each system colour only for its named role; for example, never use the separator colour for text. [Source](https://developer.apple.com/design/human-interface-guidelines/color) |
| Google | Material has three token layers: reference, system and component. [Source](https://m3.material.io/foundations/design-tokens/overview) |
| Microsoft | The second layer, alias tokens, gives those raw values a meaning. [Source](https://fluent2.microsoft.design/design-tokens/) |
| IBM | Token names stay the same in every theme; only their values change. [Source](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) |
| Atlassian | Pick a token for its meaning; choosing one because the colour matches can break other themes. [Source](https://atlassian.design/foundations/tokens/design-tokens) |
| Ant Design | Change one seed value, such as colorPrimary, and the related colours are calculated automatically. [Source](https://ant.design/docs/react/customize-theme/) |
