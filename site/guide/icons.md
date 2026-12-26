# Icons

> An icon helps people recognise something. It is not decoration.

## Must

- **An icon-only button has a name.** `aria-label` plus a tooltip. If text sits beside the icon, use `aria-hidden`.

## Default

- **One icon set, one stroke, one fill style.** `lucide-react` if the project has none.
- **Sizes are 16, 20 and 24.** Inline icons take the colour of the text.
- **Centre the icon on the letters, not on the line box.** 1.5px off is already visible.
- **No emoji and no characters such as → ✓ ★ as icons.**
- **If no icon comes to mind in five seconds, use a word.**
- **No icon before every heading, and none in a coloured tile.**
- **Use official logo files.** No recolouring, no stretching.
- **Size a row of logos by shape.** Wide ones by width, tall ones by height. At equal height the square ones look huge.

## It depends

| When | Do |
|---|---|
| Phone tab bar | Icon plus word; the selected one is filled |
| An unusual action | Icon plus word, or just the word |
| A toolbar action everyone knows | Icon only, with a tooltip |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Give an icon the same weight as the text next to it, unless one of them is meant to stand out. [Source](https://developer.apple.com/design/human-interface-guidelines/icons) |
| Google | Draw standard icons at 24 by 24dp and check them at 100% scale. [Source](https://m3.material.io/styles/icons/designing-icons) |
| Microsoft | Use the filled version of an icon to show it is selected. [Source](https://fluent2.microsoft.design/iconography/) |
| IBM | Next to text, centre-align the icon with it. [Source](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) |
| Atlassian | Five-second rule: if a fitting icon takes longer than that to think of, an icon probably cannot convey the action. [Source](https://atlassian.design/components/button/icon-button/usage) |
| Ant Design | A button showing only an icon needs a tooltip that says what it does. [Source](https://ant.design/docs/spec/buttons/) |
