# Touch and gestures

> A finger is thicker than a cursor and cannot hover.

## Must

- **Touch targets are at least 44px; 24px is the floor on the web.** It may look smaller as long as the hit area is not.
- **Anything done by dragging, swiping or holding also has a button.**
- **Nothing appears on hover only.**
- **Swiping over a slider or carousel still scrolls the page and changes nothing.** Say which axis it needs with `touch-action`.
- **A drag that is interrupted ends cleanly.** Handle `pointercancel`, `lostpointercapture` and switching apps.
- **Anything at the edge clears the notch and the home bar.** `env(safe-area-inset-*)` needs `viewport-fit=cover`, or it is always 0.

## Default

- **Leave 8px between targets.**
- **Enlarge targets by pointer type, not by screen width.** `@media (pointer: coarse)`. Touch laptops are wide too.
- **Follow the finger exactly, and spring only on release.** The spring takes over the release speed.
- **Dismiss on distance or speed.** Past halfway, or a quick flick.
- **Pulling past the end resists instead of stopping dead.**
- **Turn off the browser's tap flash and design a pressed state.**
- **The keyboard never covers an input at the bottom.** `interactive-widget=resizes-content` for Android Chrome.
- **Block text selection only on buttons and tabs.** People copy addresses, order numbers and errors.
- **Leave system gestures alone.**
- **Try it once on a real phone, or say you did not.** Emulators hide these bugs.

## It depends

| When | Do |
|---|---|
| The main button sits in a long phone page | A fixed one appears only after it scrolls away |
| Choosing between pictures on a phone | Side by side or in one swipe row, with the choice in view |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | A button generally needs a hit region of at least 44×44 pt, or 60×60 pt on Vision Pro. [Source](https://developer.apple.com/design/human-interface-guidelines/buttons) |
| Google | Touch targets are at least 48 by 48dp, even when the icon inside is smaller. [Source](https://m3.material.io/foundations/layout/grids-spacing/density) |
| Microsoft | Windows sets touch targets by physical size: 7.5mm square, about 40 by 40 pixels. [Source](https://learn.microsoft.com/en-us/windows/apps/develop/input/guidelines-for-targeting) |
| IBM | Clickable icons need a touch target of at least 44px. [Source](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) |
| Atlassian | An icon inside a button or link needs a target of at least 24 by 24 pixels. [Source](https://atlassian.design/components/icon/usage) |
| Ant Design | Enlarge the clickable area rather than the button itself, especially on mobile. [Source](https://ant.design/docs/spec/lightweight/) |
