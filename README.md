# gary-uiux-skill

**English** | [繁體中文](README.zh-TW.md)

**Find it first. Build it last.** A Claude Code skill for interface work. Your agent follows a design guide of 29 topics and searches 784 ready-made parts before it writes one.

<a href="https://uiux.garyyang.in/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/finder-en-dark.svg">
    <img src=".github/assets/finder-en-light.svg" width="100%" alt="Searching the component index: “undo toast” finds the toaster template, “verification code” finds otp-form, “drag and drop” finds file-upload">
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

## Read the design guide

29 topics and 531 rules. Each rule says how strict it is:

| Level | Rules | Meaning |
|---|---|---|
| **Must** | 101 | Breaking it is a bug |
| **Default** | 275 | Do it, or say why not |
| **It depends** | 155 | Find your situation, do that |

| | Topics |
|---|---|
| Layout and visuals | [Layout](https://uiux.garyyang.in/guide/layout/), [Spacing](https://uiux.garyyang.in/guide/spacing/), [Typography](https://uiux.garyyang.in/guide/typography/), [Colour](https://uiux.garyyang.in/guide/colour/), [Dark mode](https://uiux.garyyang.in/guide/dark/), [Borders, corners, shadows](https://uiux.garyyang.in/guide/depth/), [Icons](https://uiux.garyyang.in/guide/icons/), [Pictures and video](https://uiux.garyyang.in/guide/media/), [Motion](https://uiux.garyyang.in/guide/motion/) |
| Components | [Buttons](https://uiux.garyyang.in/guide/buttons/), [Forms](https://uiux.garyyang.in/guide/forms/), [Navigation](https://uiux.garyyang.in/guide/navigation/), [Dialogs and overlays](https://uiux.garyyang.in/guide/dialogs/), [Tables and lists](https://uiux.garyyang.in/guide/lists/), [Numbers and charts](https://uiux.garyyang.in/guide/charts/), [Search and commands](https://uiux.garyyang.in/guide/search/) |
| States and input | [Loading and waiting](https://uiux.garyyang.in/guide/loading/), [Moving between screens](https://uiux.garyyang.in/guide/transitions/), [Feedback and notifications](https://uiux.garyyang.in/guide/feedback/), [Empty and error pages](https://uiux.garyyang.in/guide/empty/), [Touch and gestures](https://uiux.garyyang.in/guide/touch/), [Keyboard and accessibility](https://uiux.garyyang.in/guide/access/) |
| Flow and words | [Flow](https://uiux.garyyang.in/guide/flow/), [First use](https://uiux.garyyang.in/guide/onboarding/), [Words and formats](https://uiux.garyyang.in/guide/writing/), [AI features](https://uiux.garyyang.in/guide/ai/) |
| Quality | [Removing the AI look](https://uiux.garyyang.in/guide/slop/), [Speed](https://uiux.garyyang.in/guide/performance/), [Design tokens](https://uiux.garyyang.in/guide/tokens/) |

24 of the topics include what Apple, Google, Microsoft, IBM, Atlassian and Ant Design do about it, with links to their pages. You can also [read them by company](https://uiux.garyyang.in/guide/companies/).

## Search the parts

Each link runs a real search on the site. Your agent runs the same one with `scripts/find_component.py`.

| I need | Search |
|---|---|
| Files dropped onto a page | [drag and drop](https://uiux.garyyang.in/?q=drag+and+drop) |
| An SMS code field | [verification code](https://uiux.garyyang.in/?q=verification+code) |
| Delete without a scary dialog | [undo toast](https://uiux.garyyang.in/?q=undo+toast) |
| A number that rolls when it changes | [number counter, safe anywhere](https://uiux.garyyang.in/?q=number+counter&tier=S) |
| Something I can resell in a template | [animated button, MIT only](https://uiux.garyyang.in/?q=animated+button&license=mit) |

784 parts in 17 kinds: [Forms and input](https://uiux.garyyang.in/parts/form/) 67, [Buttons](https://uiux.garyyang.in/parts/button/) 45, [Navigation and layout](https://uiux.garyyang.in/parts/nav/) 44, [Overlays and dialogs](https://uiux.garyyang.in/parts/overlay/) 41, [Lists, tables, dragging](https://uiux.garyyang.in/parts/list/) 26, [Notices and status](https://uiux.garyyang.in/parts/status/) 20, [Loading and progress](https://uiux.garyyang.in/parts/loading/) 19, [Numbers and charts](https://uiux.garyyang.in/parts/data/) 25, [AI interfaces](https://uiux.garyyang.in/parts/ai/) 29, [Images and carousels](https://uiux.garyyang.in/parts/media/) 49, [Cards](https://uiux.garyyang.in/parts/card/) 53, [Page sections and device frames](https://uiux.garyyang.in/parts/section/) 37, [Entrance and scroll](https://uiux.garyyang.in/parts/motion/) 28, [Text effects](https://uiux.garyyang.in/parts/text/) 91, [Cursor and hover](https://uiux.garyyang.in/parts/cursor/) 36, [Backgrounds](https://uiux.garyyang.in/parts/background/) 127, [Illustration and decoration](https://uiux.garyyang.in/parts/art/) 47.

Each one has a grade. It says how often to use the part, not how good it is:

| Grade | Parts | Where |
|---|---|---|
| **S Anywhere** | 124 | Any screen, admin pages too |
| **A Key moments** | 148 | One or two per flow |
| **B Some places** | 400 | Marketing pages and celebrations |
| **C Rarely** | 112 | Portfolios, or when asked for |

78 were run in a browser and 114 graded from their source code. The other 592 are graded from their name and description only, so open the page before you use one.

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
4. Picks the topics that apply and reads their “Must” rules first.
5. Looks for each interactive part: your project, native HTML, shadcn, the templates, official examples, the underlying library. Writing it from scratch comes last.
6. Builds the working version with real content and every state, then adds colour and motion.
7. Scans the code and uses the screen the way a person would, following the checklist. A broken “Must” is fixed before handing over, and it reports what it did not test.

<details>
<summary>Where sources disagree, it has already picked (10 of 23)</summary>

| Question | What sources say | The skill uses |
|---|---|---|
| Body text | 14, 15 or 16 px | Tools 14, products 15, long reading 16 |
| Scaling on hover | Never, or 1.05 | Never. Shrink to 0.97 on press |
| Submit button | Disable until complete, or keep active | Keep active, then point to the problem |
| Deleting | Ask first, or do it and offer undo | Undo when possible. Ask only when it is final |
| Dates | Full date, or relative | Relative, unless the day itself matters |
| Tab highlight | Banned, or recommended | Underline for tabs; it may slide on a control with 2 to 5 options |
| When to show a loader | After 0.2, 1 or 3 seconds | After 0.3; skeletons from 1 second |
| Notifications | 3 to 10 seconds, or until dismissed | From 4 seconds, longer with more text. Errors stay |
| Main button | On the left, or on the right | Left on a page, right in a dialog |
| Touch targets | 24, 40, 44 or 48 px | 44; 24 is the floor on the web, 48 on Android |

The rest are in [SKILL.md](SKILL.md).

</details>

<details>
<summary>What is in the folder</summary>

| Path | What it is |
|---|---|
| [`SKILL.md`](SKILL.md) | The working order, the directory, the rulings and the minimum bar |
| [`references/guide/`](references/guide) | The rules, one page per topic. The English version is in [`site/guide/`](site/guide) |
| [`references/`](references) | The deeper files: palettes, motion recipes, numbers per platform, slop codes, checklist |
| [`data/components.csv`](data/components.csv) | The index: 784 parts from eight collections and the templates here |
| [`assets/templates/`](assets/templates) | The 15 templates |
| [`assets/upstream/`](assets/upstream) | Official examples from seven libraries, for variations |
| [`scripts/`](scripts) | `find_component.py`, `color.py` and `scan_ui.py`. Python 3, nothing to install |
| [`vendor/ui-ux-pro-max/`](vendor/ui-ux-pro-max) | Searchable styles, palettes, font pairs and chart advice |
| [`site/`](site) | The website |

</details>

## Before you install

- Agents read the rules in Traditional Chinese and answer in your language. The website has them in English.
- Template labels are in Traditional Chinese too. The agent translates them when your product is in another language.
- Templates are for React 19 and Tailwind v4. Other stacks get the rules and the package names.
- It is not for back-end work, data pipelines or slides.
- It adds about 130 tokens to a session, and about 2,300 more when it is used, plus the topic pages the agent opens.

## Sources and licences

This project is [MIT](LICENSE). Rules were rewritten and merged so that each one lives in a single place, and the companies’ guidelines are summarised, not copied; third-party code keeps its own licence, listed in [licenses/](licenses/NOTICE.md).

<details>
<summary>Every source, what it was used for, and its licence</summary>

| Source | Used for | Licence |
|---|---|---|
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Search script and design data, kept as is in vendor/ | MIT |
| [Impeccable](https://github.com/pbakaus/impeccable) | Rules and checks for alignment, overflow, touch and slop | Apache-2.0 |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Rules for marketing pages, photos and headings | MIT |
| [Emil Kowalski Skills](https://github.com/emilkowalski/skills) | Rules for motion, dragging and drawers | MIT |
| [no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) | Slop catalogue, checklist, palettes | MIT |
| [design-anti-slop](https://github.com/prathameshagrawal/design-anti-slop) | The three layers and rule codes, review workflow | MIT (stated in its README) |
| [Ant Design](https://ant.design/docs/spec/introduce) | Design guidelines, each point linked; shadow values | MIT |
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
| [shadcn/ui](https://ui.shadcn.com) | Index | MIT |
| [Magic UI](https://magicui.design) | Index | MIT |
| [Motion Primitives](https://motion-primitives.com) | Index | MIT |
| [Cult UI](https://www.cult-ui.com) | Index | MIT |
| [Libraries.dev](https://libraries.dev) | Index | MIT; its models differ |
| [React Bits](https://reactbits.dev) | Index | MIT + Commons Clause; index only |
| [Animate UI](https://animate-ui.com) | Index | MIT + Commons Clause; index only |
| [Aceternity UI](https://ui.aceternity.com) | Index | Custom licence; index only |
| [Color for Designers](https://x.com/isaacdsign) | Backbone of the colour rules (@isaacdsign) | No licence shown; ideas and values only |
| [Web Design is 95% Typography](https://ia.net/topics/the-web-is-all-about-typography-period) | The view that text is the interface (iA) | No licence shown; ideas and values only |
| [cuvii.dev](https://cuvii.dev) | Typography values | No licence shown; ideas and values only |
| [Apple](https://developer.apple.com/design/human-interface-guidelines) | Human Interface Guidelines; every point links to its page | No licence shown; ideas and values only |
| [Google](https://m3.material.io) | Material 3, Android, People + AI Guidebook; every point links to its page | No licence shown; ideas and values only |
| [Microsoft](https://fluent2.microsoft.design) | Fluent 2, Windows, Power BI; every point links to its page | No licence shown; ideas and values only |
| [IBM](https://www.carbondesignsystem.com) | Carbon; every point links to its page | No licence shown; ideas and values only |
| [Atlassian](https://atlassian.design) | Atlassian Design System; every point links to its page | No licence shown; ideas and values only |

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
