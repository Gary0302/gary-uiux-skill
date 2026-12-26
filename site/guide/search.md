# Search and commands

> Results as you type, and a next step when there are none.

## Must

- **No results says what was searched and how to widen it.** Repeat the words; offer Clear or alternatives.
- **An old request never overwrites a newer result.** Cancel the last one on every keystroke.
- **Going back keeps the words and the filters.**

## Default

- **Search as people type.** Wait while an input method is still composing.
- **On focus, show recent searches and common items.**
- **Highlight what matched.**
- **Forgive typos, full-width letters and simplified or traditional Chinese.**
- **Only a search field may lack a visible label.** It still needs an icon, a placeholder and an `aria-label`.
- **One search for everything, always in the same place.**
- **⌘K has no animation, and the first item is preselected.**

## It depends

| When | Do |
|---|---|
| People know the name | Autocomplete |
| People do not know the name | Filters and browsing |
| Wide screen | Top right or centre, wide enough for a whole query |
| Phone | An icon in the header, or at the bottom within reach of a thumb |

## How the big companies do it

| Company | What they say |
|---|---|
| Apple | Give people one clearly identified place that searches everything in the app. [Source](https://developer.apple.com/design/human-interface-guidelines/searching) |
| Google | Search opens full screen on compact windows and as a docked panel on medium and expanded ones. [Source](https://m3.material.io/components/search/guidelines) |
| Microsoft | Show recent topics as soon as the search box gets focus. [Source](https://fluent2.microsoft.design/components/web/react/core/searchbox/usage/) |
| IBM | Always show how many results were found, even when it is none. [Source](https://www.carbondesignsystem.com/building-blocks/core/patterns/search) |
| Atlassian | No-results messages stay neutral in tone but still show people what to do next. [Source](https://atlassian.design/components/empty-state/usage) |
| Ant Design | Matching values drop down while the user is still typing. [Source](https://ant.design/docs/spec/reaction/) |
