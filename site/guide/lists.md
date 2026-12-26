# Tables and lists

> Decide first whether people compare, scan or look closely.

## Must

- **Table headers are real headers.** `<th scope>`, and `aria-sort` on the sorted column.
- **Each row's button names its row.** "Edit Sam Lee", not twenty times Edit.

## Default

- **Numbers right with equal decimals, text left, headers follow their column.**
- **The main link is the name, and its whole cell is clickable.** Do not bind a click to the row.
- **Once rows are ticked, the toolbar shows batch actions and how many.**
- **Filters sit above the table; active ones are visible and removable one by one.**
- **New items appear on top with a brief highlight.** If someone is reading, hold them behind "3 new".
- **A removed item gives up its place at once.** The rest close the gap while it fades.
- **Time, status and action columns stay on one line.**
- **Zebra stripes only for very dense tables.**
- **No pagination when everything fits on one page.**
- **Separate list rows with space first; seven lines per screen at most.** Tables with four or more columns are exempt.
- **Rows in a virtualised list have no entrance.**

## It depends

| When | Do |
|---|---|
| To compare | A table |
| To scan | A list |
| To show each one off | Cards |
| A data table on a phone | Scroll inside its box with the first column fixed, or turn it into a list |
| Comparing plans on a phone | One block per plan, no sideways scroll |
| Over about 50 rows with pictures or buttons | Virtualise. Plain text can go to 200 |
| Only the latest matters | Load more |
| People return to a place | Pagination |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | In narrow columns, an ellipsis in the middle can work better because the start and end of the text stay visible. [Source](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) |
| Google | Use equal-width numerals in tables and anywhere values change often. [Source](https://m3.material.io/styles/typography/applying-type) |
| Microsoft | Use a table or data grid, not a list, when the columns relate to each other. [Source](https://fluent2.microsoft.design/components/web/react/core/list/usage/) |
| IBM | Wrap long column titles to two lines, then cut them off and show the full text on hover. [Source](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) |
| Atlassian | Each row's edit button needs its own label naming the row, not just a repeated 'Edit'. [Source](https://atlassian.design/components/dynamic-table/usage) |
| Ant Design | Right-align numbers and give them all the same number of decimal places. [Source](https://ant.design/docs/spec/alignment/) |
