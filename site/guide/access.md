# Keyboard and accessibility

> It works without a mouse, without perfect sight and without sound.

## Must

- **The main task can be done by keyboard, in the order things appear.**
- **You can see where the focus is.** A 2px ring, 2px away, at 3:1, never under a sticky header.
- **Never lock zoom.** No `user-scalable=no`, no `maximum-scale=1`.
- **Nothing is cut off at 200% text, and the page still works at 400% zoom.** 400% is the same as a 320px screen.
- **Pictures have alternative text; decorative ones have an empty one.**
- **Warn before a screen resets or moves on by itself.** Give at least 20 seconds and one simple way to extend it.

## Default

- **Use native elements first.** `<button>`, `<dialog>`, `popover` and `<details>` come with keyboard support.
- **Headings go h1, h2, h3 without gaps.** Change the style, not the level.
- **The first focusable thing is Skip to content.**
- **After an in-page navigation, move focus to the main content.**
- **Arrow keys move between tabs; Tab goes into the content.**
- **Put `inert` on anything leaving or hidden.**
- **Respect reduced transparency and increased contrast.**
- **Say what you tested and what you did not.**

## It depends

| When | Do |
|---|---|
| Native elements are not enough | Base UI, Radix or React Aria, not your own |
| Animations off on Android | Loops jump to their end value, so make it a readable still |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Ideally let people enlarge text by at least 200 percent, or 140 percent on Apple Watch. [Source](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| Google | Leave words like "button" or "menu" out of accessibility labels. [Source](https://m3.material.io/foundations/designing/elements) |
| Microsoft | Pages must reflow without sideways scrolling at up to 400% zoom. [Source](https://fluent2.microsoft.design/accessibility/) |
| IBM | When a modal opens, put focus on the first place that accepts input. [Source](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) |
| Atlassian | The focus ring sits 2px outside the component, with a corner radius 2px larger. [Source](https://atlassian.design/foundations/radius) |
| Ant Design | Modals can be closed with the Esc key by default. [Source](https://ant.design/components/modal/) |
