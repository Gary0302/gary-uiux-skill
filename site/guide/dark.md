# Dark mode

> Choose the colours again. Do not invert them.

## Must

- **Measure contrast in both themes.** Passing in light says nothing about dark.
- **The first frame already has the right theme.** Read the saved choice in `<head>`, so the page never flashes white.
- **Dividers, disabled, focus and selection are visible in both themes.**

## Default

- **Dark grey behind, not pure black.** And no pure white for long text.
- **Higher layers are lighter; shadows do not show.** At least 1.3:1 between a panel and what is behind it.
- **Take lighter, less saturated steps of vivid colours.**
- **Set `color-scheme`.** Scrollbars and native form controls then follow.
- **Give `theme-color` one value per theme.** Match the header, not the brand colour.
- **Turn black logos white.** GitHub, Apple and X are the ones people forget.
- **Light text on dark gets a little more line height, and thin text one more step of weight.**
- **Content and hierarchy are identical in both themes.**

## It depends

| When | Do |
|---|---|
| Websites | Follow the system first, then offer a switch and remember it |
| Native apps | Follow the system; no switch of your own |
| Only one theme | Write who uses it, where and in what light, then choose from that |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Do not add your own light/dark switch inside the app; follow the system-wide setting. [Source](https://developer.apple.com/design/human-interface-guidelines/dark-mode) |
| Google | Android advises following the system light or dark setting, and also offering a control inside the app. [Source](https://developer.android.com/design/ui/mobile/guides/styles/themes) |
| Microsoft | In dark mode, Fluent changes the saturation and brightness of its shared colours to reduce eye strain. [Source](https://fluent2.microsoft.design/color/) |
| IBM | In dark themes, each layer placed on top is one step lighter. [Source](https://www.carbondesignsystem.com/building-blocks/foundations/color/overview) |
| Atlassian | Dark mode shows height with lighter surfaces, because shadows are hard to see on dark backgrounds. [Source](https://atlassian.design/foundations/elevation) |
| Ant Design | Avoid strong contrast in dark mode, because it tires the eyes over long use. [Source](https://ant.design/docs/spec/dark/) |
