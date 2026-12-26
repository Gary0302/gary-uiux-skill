# Numbers and charts

> Every chart answers one sentence. No sentence, no chart.

## Must

- **Never make up a number.** If there is no data, leave it empty and say so.
- **Bar charts start at zero.**
- **Colour is not the only difference.** Label directly, or add shapes and line styles.
- **After filtering, recompute rates from raw counts.** Handle a zero denominator, and round once at the end.
- **There is a table or a one-sentence summary.**

## Default

- **That sentence is the title.** "Returns have grown since September", not "Return trend".
- **Every number has something to compare with.** A target, the last period or a normal range.
- **Show the unit, the period, the source and when it was updated.**
- **Light grid, dark data.** The line you talk about is 2.5 to 3px in the accent, the others thin and grey.
- **Five or six colours at most; group the rest as Other.**
- **With few lines, put the names beside them.** Nobody has to look back and forth to a legend.
- **Write "after", not "because", unless you can prove it.**
- **Animate only when the value changes.** Refresh twice; nothing should draw itself again.
- **A progress bar stops at 100%, but the number is honest.** Test 142%, -3% and a total of zero.
- **Aggregate beyond 1,000 points.**

## It depends

| When | Do |
|---|---|
| A trend | Lines |
| Sizes | Bars |
| Shares | Bars, or a pie with up to 5 slices |
| One important number | Large, with a comparison and a small trend line |
| A dashboard | 5 to 9 blocks: summary, then filters, then details |
| A map | Rates, not totals; no rainbow scale; keep the data credit |
| Not sure which chart | `search.py "trend over time" --domain chart` |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Bar charts work well with a Y axis that starts at zero, because people can then compare bar heights. [Source](https://developer.apple.com/design/human-interface-guidelines/charts) |
| Google | Give people the data behind the chart, as a CSV download or an accessible table. [Source](https://m3.material.io/blog/data-visualization-accessibility) |
| Microsoft | Use a pie chart only with fewer than eight categories. [Source](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips) |
| IBM | Do not fill in missing periods with guessed values. [Source](https://www.carbondesignsystem.com/building-blocks/data-visualization/axes-and-labels) |
| Atlassian | Limit a chart to 5 or 6 colours by grouping the remaining categories together. [Source](https://atlassian.design/foundations/color/data-visualization-color) |
| Ant Design | Order a dashboard as summary first, then filters, then details on demand. [Source](https://ant.design/docs/spec/visualization-page/) |
