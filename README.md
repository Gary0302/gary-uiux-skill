# gary-uiux-skill

**English** | [繁體中文](README.zh-TW.md)

**Find it first. Build it last.** A Claude Code skill for interface work. Your agent searches 637 ready-made parts before it writes one, and takes colour, motion and layout from written rules.

<a href="https://uiux.garyyang.in/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/finder-en-dark.svg">
    <img src=".github/assets/finder-en-light.svg" width="100%" alt="Searching the component index: “undo toast” finds the toaster template, “verification code” finds otp-form, “drag and drop upload” finds file-upload">
  </picture>
</a>

**[Try it at uiux.garyyang.in](https://uiux.garyyang.in/)**, where the search, the templates and the colour tool all run in your browser.

## Install

In Claude Code:

```
/plugin marketplace add Gary0302/gary-uiux-skill
/plugin install gary-uiux-skill@gary-uiux
```

<details>
<summary>Copy the folder, or use another agent</summary>

```sh
# As a plain skill folder. Update later with git pull.
git clone https://github.com/Gary0302/gary-uiux-skill ~/.claude/skills/gary-uiux-skill

# Codex, Cursor and others, through the skills CLI
npx skills add Gary0302/gary-uiux-skill
```

</details>

Then ask for interface work as usual:

> Build a page where staff approve leave requests.

> Review this screen. Don’t change any files.

> Replace our hand-built dropdowns with a library.

## Search the parts

Each link runs a real search on the site. Your agent runs the same one with `scripts/find_component.py`.

| I need | Search |
|---|---|
| Files dropped onto a page | [drag and drop upload](https://uiux.garyyang.in/?q=drag+and+drop+upload) |
| An SMS code field | [verification code](https://uiux.garyyang.in/?q=verification+code) |
| Delete without a scary dialog | [undo toast](https://uiux.garyyang.in/?q=undo+toast) |
| A number that rolls when it changes | [number counter, safe anywhere](https://uiux.garyyang.in/?q=number+counter&tier=S) |
| Something I can resell in a template | [animated button, MIT only](https://uiux.garyyang.in/?q=animated+button&license=mit) |

176 of the parts are micro-animations with a grade: **S** works anywhere, **A** is for one key moment, **B** is for marketing pages, **C** only when someone asks for it.

## Use the templates

15 React 19 and Tailwind v4 files, with keyboard support and empty, loading and error states already in place. Pick one to use it live and read its code.

<table>
  <tr>
    <td width="50%"><a href="https://uiux.garyyang.in/#kanban-board"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/kanban-board-dark.webp"><img src=".github/assets/kanban-board-light.webp" alt="A board with three columns of coffee orders"></picture><br><code>kanban-board</code></a></td>
    <td width="50%"><a href="https://uiux.garyyang.in/#data-table"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/data-table-dark.webp"><img src=".github/assets/data-table-light.webp" alt="A table of orders with two rows selected and a bulk action"></picture><br><code>data-table</code></a></td>
  </tr>
  <tr>
    <td><a href="https://uiux.garyyang.in/#file-upload"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/file-upload-dark.webp"><img src=".github/assets/file-upload-light.webp" alt="Three uploads, one of which failed and can be retried"></picture><br><code>file-upload</code></a></td>
    <td><a href="https://uiux.garyyang.in/#form-field"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/form-field-dark.webp"><img src=".github/assets/form-field-light.webp" alt="A form with an error under the email field that says how to fix it"></picture><br><code>form-field</code></a></td>
  </tr>
  <tr>
    <td><a href="https://uiux.garyyang.in/#command-menu"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/command-menu-dark.webp"><img src=".github/assets/command-menu-light.webp" alt="A command menu with grouped actions"></picture><br><code>command-menu</code></a></td>
    <td><a href="https://uiux.garyyang.in/#otp-form"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/otp-form-dark.webp"><img src=".github/assets/otp-form-light.webp" alt="A six-digit code field with three digits typed"></picture><br><code>otp-form</code></a></td>
  </tr>
</table>

Also: [date-picker](https://uiux.garyyang.in/#date-picker), [sortable-list](https://uiux.garyyang.in/#sortable-list), [toaster](https://uiux.garyyang.in/#toaster), [stat](https://uiux.garyyang.in/#stat), [carousel](https://uiux.garyyang.in/#carousel), [popover](https://uiux.garyyang.in/#popover), [tooltip](https://uiux.garyyang.in/#tooltip), [states](https://uiux.garyyang.in/#states), [app-shell](https://uiux.garyyang.in/#app-shell).

## Get a review that starts with the words

An empty headline is still empty in a nicer colour, so reviews go content, structure, visual. [Step through the fixes](https://uiux.garyyang.in/#review).

| Generated | After three passes |
|---|---|
| <img src=".github/assets/review-before.webp" alt="A purple gradient page that says “Supercharge your billing workflow” above three identical cards"> | <img src=".github/assets/review-after.webp" alt="The same page: a headline about invoices, one button, and a list with the overdue invoice first"> |

## Set the colours from one

```console
$ python3 scripts/color.py scale "#0f766e"        # a ten-step scale and matching greys
$ python3 scripts/color.py audit src/globals.css  # every text and background pair, light and dark
```

[Pick a colour on the site](https://uiux.garyyang.in/#colour) and the whole page switches to it.

## What your agent does differently

1. Reads your project first. Your components, tokens and names win over anything in the skill.
2. Decides which job it is: new screen, review, polish, or replacing hand-built widgets. A review never edits files.
3. Writes down who the screen is for, what they need to finish, and how they know it is done. Anything that does not serve that is left out.
4. Looks for each interactive part: your project, native HTML, shadcn, the templates, official examples, the underlying library. Writing it from scratch comes last.
5. Builds the working version with real content and every state, before any animation.
6. Adds colour and motion from the rules.
7. Scans the code, uses the screen the way a person would, and reports what it did not test.

<details>
<summary>Where sources disagree, it has already picked (6 of 18)</summary>

| Question | What sources say | The skill uses |
|---|---|---|
| Body text | 14, 15 or 16 px | Tools 14, products 15, long reading 16 |
| Scaling on hover | Never, or 1.05 | Never. Shrink to 0.97 on press |
| Submit button | Disable until complete, or keep active | Keep active, then point to the problem |
| Deleting | Ask first, or do it and offer undo | Undo when possible. Ask only when it is final |
| Dates | Full date, or relative | Relative, unless the day itself matters |
| Tab highlight | Banned, or recommended | Underline in tools, sliding pill in consumer apps |

The rest are in [SKILL.md](SKILL.md).

</details>

<details>
<summary>What is in the folder</summary>

| Path | What it is |
|---|---|
| [`SKILL.md`](SKILL.md) | The working order, the rulings and the minimum bar |
| [`references/`](references) | 14 files the agent opens only when needed: UX, colour, type, layout, motion, components, slop, checklist |
| [`data/components.csv`](data/components.csv) | The index: 637 parts from six collections and the templates here |
| [`assets/templates/`](assets/templates) | The 15 templates |
| [`assets/upstream/`](assets/upstream) | Official examples from seven libraries, for variations |
| [`scripts/`](scripts) | `find_component.py`, `color.py` and `scan_ui.py`. Python 3, nothing to install |
| [`vendor/ui-ux-pro-max/`](vendor/ui-ux-pro-max) | Searchable styles, palettes, font pairs and chart advice |
| [`site/`](site) | The website |

</details>

## Before you install

- The rules are written in Traditional Chinese. Agents read them and answer in your language.
- Template labels are in Traditional Chinese too. The agent translates them when your product is in another language.
- Templates are for React 19 and Tailwind v4. Other stacks get the rules and the package names.
- It is not for back-end work, data pipelines or slides.
- It adds about 110 tokens to a session, and about 1,600 more when it is used, plus any reference files the agent opens.

## Sources and licences

This project is [MIT](LICENSE). Rules were rewritten and merged so that each one lives in a single place; third-party code keeps its own licence, listed in [licenses/](licenses/NOTICE.md).

<details>
<summary>Every source, what it was used for, and its licence</summary>

| Source | Used for | Licence |
|---|---|---|
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Search script and design data, kept as is in vendor/ | MIT |
| [no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) | Slop catalogue, checklist, palettes | MIT |
| [design-anti-slop](https://github.com/prathameshagrawal/design-anti-slop) | The three layers and rule codes, review workflow | MIT (stated in its README) |
| [Ant Design](https://ant.design/docs/spec/introduce) | Form, feedback, data format and shadow rules | MIT |
| [cmdk](https://github.com/dip/cmdk) | ⌘K template and three example themes | MIT |
| [TanStack Table](https://github.com/TanStack/table) | Data table template and examples | MIT |
| [dnd-kit](https://github.com/clauderic/dnd-kit) | Board and sortable templates, tree example | MIT |
| [input-otp](https://github.com/guilhermerodz/input-otp) | Code input template and 19 examples | MIT |
| [DayPicker](https://github.com/gpbl/react-day-picker) | Date picker template and examples | MIT |
| [Embla](https://github.com/davidjerleke/embla-carousel) | Carousel template and examples | MIT |
| [NumberFlow](https://github.com/barvian/number-flow) | Number template and examples | MIT |
| [react-dropzone](https://github.com/react-dropzone/react-dropzone) | Behind the upload template | MIT |
| [Floating UI](https://github.com/floating-ui/floating-ui) | Behind the popover and tooltip | MIT |
| [Sonner](https://github.com/emilkowalski/sonner) | Behind the notifications | MIT |
| [Motion Primitives](https://motion-primitives.com) | Index | MIT |
| [Cult UI](https://www.cult-ui.com) | Index | MIT |
| [Libraries.dev](https://libraries.dev) | Index | MIT; its models differ |
| [React Bits](https://reactbits.dev) | Index | MIT + Commons Clause; index only |
| [Animate UI](https://animate-ui.com) | Index and some motion rules | MIT + Commons Clause; index only |
| [Aceternity UI](https://ui.aceternity.com) | Index | Custom licence; index only |
| [Color for Designers](https://x.com/isaacdsign) | Backbone of the colour rules (@isaacdsign) | No licence shown; ideas and values only |
| [Web Design is 95% Typography](https://ia.net/topics/the-web-is-all-about-typography-period) | The view that text is the interface (iA) | No licence shown; ideas and values only |
| [cuvii.dev](https://cuvii.dev) | Typography values | No licence shown; ideas and values only |
| [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/layout) | Platform layout | No licence shown; ideas and values only |
| [Atlassian Design](https://atlassian.design/foundations/spacing) | Spacing scale | No licence shown; ideas and values only |

What was left out, and why, is in [references/sources.md](references/sources.md).

</details>

## Work on it

The website shows the skill’s own files, so a change to a template, the tokens or the index appears there after the next build.

```sh
cd site
npm install
npm run dev     # http://localhost:4700
npm test        # the search and colour tools in the browser must match the Python ones
```

Found a wrong rule or a broken template? [Open an issue](https://github.com/Gary0302/gary-uiux-skill/issues).

Made by [Gary Yang](https://garyyang.in/).
