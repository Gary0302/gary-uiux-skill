# Loading and waiting

> Say nothing about short waits. Explain long ones, and let people leave.

## Must

- **Every block that fetches data has a loading, an empty and an error state.**
- **Never fake progress or hold back a finished result.** A progress bar follows real work.
- **Past 10 seconds, or when the length is unknown, people can leave or cancel.** Tell them when it is done.
- **A timeout says what happened, offers a retry and keeps the input.**
- **One broken block does not take down the page.** Only that block shows a retry.

## Default

- **Show a loader after 0.3 seconds, then keep it for at least 0.5.** Otherwise it only flashes.
- **A skeleton has the shape, line height and number of rows of the real thing.** Never together with a spinner.
- **Keep the old rows while refreshing, filtering or paging.** With a quiet sign that they are updating.
- **Update at once when success is almost certain.** Likes, ticks, sorting. Undo and explain if it fails. Never for money or anything irreversible.
- **Show each part as it arrives.**
- **Start loading the next page when a link is hovered or focused.**
- **One spinner per screen at most.**
- **Loading, out of date, missing and zero look different.** Not the same dash four times.
- **The shimmer is faint and pauses between sweeps.** 1.4 seconds, then 0.8 of rest; one sweep for the whole group.

## It depends

| When | Do |
|---|---|
| Under 0.3 seconds | Show nothing |
| 0.3 to 1 second | The control that was pressed shows it is busy |
| 1 to 3 seconds, layout known | A skeleton |
| 1 to 3 seconds, layout unknown | One small animation and a sentence about the wait |
| 3 to 10 seconds | Real progress, or the name of the current step |
| A camera or device is starting | A designed cover that opens when it is really ready |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Do not turn a spinner into a progress bar partway through; the change of shape is disruptive. [Source](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) |
| Google | Show nothing for waits under 200ms, a loading indicator up to 5 seconds, and a progress indicator beyond that. [Source](https://m3.material.io/components/progress-indicators/guidelines) |
| Microsoft | For waits under one second, show no indicator, because the flash confuses people. [Source](https://fluent2.microsoft.design/wait-ux/) |
| IBM | Use the loading spinner only for waits longer than three seconds. [Source](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines) |
| Atlassian | Show a spinner only for waits expected to exceed one second, and never more than one per page. [Source](https://atlassian.design/components/spinner/usage) |
| Ant Design | If loading takes long, let people cancel it. [Source](https://ant.design/docs/spec/feedback/) |
