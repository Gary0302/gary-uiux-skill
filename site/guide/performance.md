# Speed

> Show the right content first, then keep it still.

## Must

- **The console has no errors.** Reload and walk through the main task.
- **Nothing that arrives later pushes what is already there.** Banners and notices have reserved space, or float at the bottom.

## Default

- **LCP under 2.5s, INP under 200ms, CLS under 0.1.** Measured at the speed of a mid-range phone on a slow network.
- **Fix a jump by reserving the final size.** Never by hiding or delaying the content.
- **The hero picture stays under 400KB, others under 250KB.** AVIF or WebP with `srcset`.
- **Preload only the one or two files the first screen needs.**
- **Decide signed-in and sidebar state on the server.** Keep it in a cookie, so the header never swaps after loading.
- **Reserve width for changing numbers.** `tabular-nums` plus `min-width`, so 9 to 10 moves nothing.
- **Keep values that follow a finger or scrolling out of React state.** Write `transform` directly or use a motion value.
- **Use CSS for motion that plays while loading.** It survives a busy main thread.
- **Preload the next slide in a carousel.** Native lazy loading may not fire there.

## It depends

| When | Do |
|---|---|
| A hero with an effect behind it | Load the heavy part once the page is usable; lower its density on phones |
| Measuring smooth scrolling | Scroll 1,500px a second; at most 2% of frames over 50ms |
| A screen that runs all day | An hour on the real device, watching heat and dropped frames |
