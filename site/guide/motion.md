# Motion

> Move only for a reason you can name: feedback, origin, a change of state.

## Must

- **Content is visible by default; motion is added on top.** It must show even if the script fails. When you remove an entrance, remove its `opacity: 0` too.
- **People can act while things move.** No `isAnimating` guards. A closing backdrop gets `pointer-events: none` at once.
- **Under reduced motion, drop movement, scaling, parallax and autoplay.** Fades may stay. If a loader is the only sign of a wait, slow it down rather than freeze it.
- **Anything that moves by itself for over 5 seconds can be stopped, and nothing flashes more than three times a second.**

## Default

- **Feedback 120ms, entering 200ms, leaving 130ms.** Only dialogs, drawers and notifications may pass 300ms.
- **Animate `transform` and `opacity` only.** Never `transition: all`.
- **Ease-out to enter, ease-in-out to move, linear to spin.** No bounce or elastic curves.
- **Springs are for letting go of a drag or a flick.**
- **Use transitions, not keyframes, for anything that toggles.** Only then can it turn back from where it is. Toggle it five times in a second to test.
- **Enter over 8 to 16px; floating layers start at 0.9 scale.** They grow from the button that opened them, never from zero.
- **Stagger a list by 30 to 50ms, 300ms in total.** Never stagger important text.
- **Animate the container or its contents, not both.**
- **At most one endless loop per screen.** Pause it off screen and in hidden tabs.
- **No scaling on hover; press goes to 0.97.** Keep hover inside `@media (hover: hover)`, and move the content, not the hit area.
- **Never count up a price or a year.** A half-counted price is a wrong price.
- **Focus rings appear at once.**

## It depends

| When | Do |
|---|---|
| Used a hundred times a day or opened by keyboard (⌘K) | No animation |
| Admin, tools, forms | Colour changes and fades of 100 to 200ms, no entrances |
| Ordinary products | Add movement that shows where things come from |
| Marketing pages | One main move in the hero. Do not fade up every section |
| Photos that are links on a marketing page | A slow 1.02 to 1.06 zoom inside a fixed frame |
| Pinned scroll stories | Four screens at most; a plain list on phones and under reduced motion |
| Public screens and older users | Page changes of 240 to 400ms; one slow invitation when idle, 2.4s or more per cycle |
| While people read something important | Stop everything |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | In apps, generally do not add custom motion to interactions people repeat often. [Source](https://developer.apple.com/design/human-interface-guidelines/motion) |
| Google | With reduced motion on, swap big slides and scaling for subtle fades, and turn off parallax and shape morphing. [Source](https://m3.material.io/styles/motion/transitions/applying-transitions) |
| Microsoft | Windows has three standard animation durations: 250ms normal, 167ms fast and 83ms faster. [Source](https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing) |
| IBM | Small interactions such as buttons and toggles take 70ms. [Source](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) |
| Atlassian | Motion people trigger dozens of times a day stays under 150ms; once-a-session motion can be more expressive. [Source](https://atlassian.design/foundations/motion) |
| Ant Design | Three durations: 0.1s for state changes, 0.2s inside a component, 0.3s for modals and drawers. [Source](https://ant.design/design.md) |
