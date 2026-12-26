# Moving between screens

> From A to B: no stall, no blank, no waiting page.

## Must

- **Something reacts within 100ms of the press.**
- **There is no blank in between, and no page whose only job is waiting.**
- **Going back is instant.** Scroll position, filters and input are still there.
- **People can press or go back halfway through.**

## Default

- **Carry the shared thing across.** Give a card or picture that exists on both sides the same `view-transition-name`.
- **One kind of transition for the whole product.** A crossfade of 200 to 300ms.
- **During a crossfade the two opacities add up to about 1.** Otherwise the screen dips.
- **When a card grows into a page, the container changes shape.** Clip or fade the text; never stretch it.
- **Reserve the sizes, so nothing shifts on arrival.**
- **Do not hide slowness behind a long animation.** Fix the slowness.
- **Go A to B to A five times in a row.** Then once on a slow network and CPU, recorded. Screenshots prove nothing here.

## It depends

| When | Do |
|---|---|
| Ready within 1 second | Keep A, show busy where it was pressed, then swap |
| Longer than 1 second | Go to B at once with the title and thumbnail A already has; skeletons for the rest |
| A long job (uploads, AI) | Run it in the background and let people carry on |
| Tools and admin | Cut, no animation |
| Steps in an order | Slide; back goes the opposite way |
| Between a dark and a light background | Cut; a fade passes through grey |
| Entering a mode (camera, full screen) | May grow from the finger, 420ms |
| Native apps | The system's own transitions, which keep the back gesture |
