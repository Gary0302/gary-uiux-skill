# Borders, corners, shadows

> Shadow means height. Things that sit on the page get a border.

## Must

- **Text on glass still meets the contrast rule.** Tint it 60 to 75%, and go solid when the system asks for less transparency.

## Default

- **Three levels of shadow.** On the page: none. Can be picked up: one. Floating, dialogs, dragging: two.
- **Corners: 8px on controls, 10px on containers, 12px at most.** Keep the project's own if it has them.
- **Inner radius is the outer radius minus the padding.**
- **Pill shapes are for tags, avatars and other small things.**
- **On a row of cards, choose a hairline border or a wide soft shadow, not both.**
- **Tint shadows with the background hue.** Change the one value `--shadow-tint`.
- **A bottom bar casts its shadow up, a side drawer towards the content.**
- **Frosted glass is for controls over photos, video or scrolling content.** Over a flat colour it does nothing.

## It depends

| When | Do |
|---|---|
| Dropdowns and menus | A semi-transparent hairline plus the second shadow |
| A cut-out product photo | A tight contact shadow plus a wide soft one, from one light |
| Hard shadows without blur | Only when the whole product has that style |
| Behind long text or on weak hardware | No glass, a solid colour |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Do not use Liquid Glass in the content layer; its job is to separate interactive elements from content. [Source](https://developer.apple.com/design/human-interface-guidelines/materials) |
| Google | Material 3 separates surfaces by a difference in tone by default; drop shadows are an alternative. [Source](https://m3.material.io/styles/elevation/applying-elevation) |
| Microsoft | Rectangles get 4-pixel corners by default. [Source](https://fluent2.microsoft.design/shapes/) |
| IBM | Tiles get no drop shadow; use modals, popovers or dialogs for content that should float above the page. [Source](https://www.carbondesignsystem.com/building-blocks/core/components/tile/guidelines) |
| Atlassian | Raised surfaces sit slightly above the page and are reserved for cards that can be moved. [Source](https://atlassian.design/foundations/elevation) |
| Ant Design | Borders and tone carry hierarchy; shadows appear only on surfaces that really float. [Source](https://ant.design/design.md) |
