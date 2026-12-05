#!/usr/bin/env node
import { createRequire as __pilotRequire } from "node:module"; const require = __pilotRequire(import.meta.url);
import {
  AGENTS,
  BRIDGE_VERSION,
  DEFAULT_BRIDGE_PORT,
  FORK_REPO,
  PACKAGE_SPEC,
  RunnerError,
  agentFromEnv,
  configFile,
  detectAgents,
  installCommand,
  isAgentKind,
  markSetUp,
  projectName,
  relPath,
  saveAgent,
  shownPath,
  startRunner,
  startWithDevServer
} from "./chunk-22TTMVFU.js";

// src/index.ts
import { spawn } from "child_process";
import { createInterface } from "readline/promises";

// ../usepilot/GUIDE.md
var GUIDE_default = "# Pilot guide\n\nHow to use Pilot, task by task. This guide is for **usepilot 0.25.0**: it ships with Pilot, so the copy in your project (`node_modules/usepilot/GUIDE.md`, or `npx usepilot guide`) always matches the version you have.\n\n**Agents:** when someone asks how to do something with Pilot, answer from this file. If it isn't here, Pilot doesn't do it yet: say so rather than guessing.\n\n## Contents\n\n- [Setting up](#setting-up)\n- [Opening, hiding and closing Pilot](#opening-hiding-and-closing-pilot)\n- [The toolbar](#the-toolbar)\n- [Selecting elements](#selecting-elements)\n- [Editing properties](#editing-properties)\n- [Variables and tokens](#variables-and-tokens)\n- [Screen widths (breakpoints)](#screen-widths-breakpoints)\n- [Hover, focus, dark mode and other states](#hover-focus-dark-mode-and-other-states)\n- [Editing an image](#editing-an-image)\n- [Editing text](#editing-text)\n- [Undo, discard and reloads](#undo-discard-and-reloads)\n- [Sending changes to your agent](#sending-changes-to-your-agent)\n- [Comments](#comments)\n- [Skills and Pilot's tasks (the / list)](#skills-and-pilots-tasks-the--list)\n- [Mentions (@)](#mentions-)\n- [When the agent asks you something](#when-the-agent-asks-you-something)\n- [Measuring distances](#measuring-distances)\n- [The DOM tree](#the-dom-tree)\n- [Keyboard shortcuts](#keyboard-shortcuts)\n- [When something's wrong](#when-somethings-wrong)\n- [What Pilot doesn't do (yet)](#what-pilot-doesnt-do-yet)\n- [Commands and options](#commands-and-options)\n\n## Setting up\n\n1. **Add Pilot to the project**: ask your agent, in the project, to *run `npx usepilot@github:envokerid/pilot#npm init` and follow what it prints*. It installs Pilot as a dev dependency, loads it in development only (Pilot never ships to your live site), and sets it to start with your dev server. Pilot runs your agent's command-line tool for each job, not its chat window: if that isn't installed, your agent installs it, after asking you.\n2. **Restart your dev server** and open your app. Pilot opens on every page, and you can design right away. The dev server's terminal shows each job's progress (`[pilot]` lines).\n3. **Sign in once, when Pilot asks.** The first time you send something (Send, or a comment), Pilot opens your agent's sign-in page in your browser; what you sent waits, and goes once you've signed in. Already signed in to your agent's command-line tool? Nothing to do. To sign in in a terminal instead: `claude auth login`, `codex login` or `cursor-agent login`.\n\n**Your teammates:** the setup lives in the project's files, but Pilot starts with the dev server only on computers where it's set up (where `init` or `npx usepilot` ran). Teammates who haven't set it up see one line in their dev server's terminal and nothing else; to use Pilot, they ask their agent the same as in step 1 (or run `npx usepilot init` in the project once): it changes none of the project's files, and turns Pilot on for them.\n\n**A dev server Pilot can't start with?** Run `npx usepilot` in the project's folder, in a terminal beside it, and keep it running.\n\n**Over a Tailscale tailnet:** open the app from another device at its `*.ts.net` address and Pilot works there too: `init` sets the app up so the page reaches Pilot through the dev server (`/api/pilot`). Share the dev server with `tailscale serve`, never Funnel: anyone who can open the page can send Pilot jobs.\n\n**Choosing the agent:** Pilot uses the agent you set it up with. `npx usepilot init --agent codex` (or `claude`, `cursor`) switches, remembered for the project; then restart your dev server. (`npx usepilot --agent codex` does the same when you run Pilot that way.)\n\n**What the agent may do:** edit the project's files, and whatever you've already set it to always allow. Anything it would normally ask permission for is refused, since no one is there to answer; its reply says what was refused. For an MCP server or a website, the reply has a **Copy instructions** button: paste them into your agent's chat to allow it for this project. Commands are never allowed this way.\n\n**Updating:** run `npx usepilot@github:envokerid/pilot#npm update` in the project's folder, then restart your dev server (and `npx usepilot`, if you run it).\n\n## Opening, hiding and closing Pilot\n\n- **Option+P** (Alt+P on Windows and Linux) opens Pilot on any page of your app. Pilot starting (with the dev server, or `npx usepilot`) also opens it in the app's open tabs.\n- **Hide:** Option+P again, or the toolbar's eye button, hides Pilot in this tab and keeps everything as it was (the selection, the dialog, what you typed). The page is fully yours meanwhile: hover, click and focus work normally, your edits stay on it. Press Option+P again to come back. Use it to try a hover or a click for real.\n- **Close:** the toolbar's last button closes Pilot in every tab of the site. Jobs keep running, and Option+P opens it again.\n- Pilot remembers per browser tab whether it's open, so reloads don't open or close it.\n\n## The toolbar\n\nFrom left to right:\n\n| Button | What it does |\n| --- | --- |\n| **Comment** (speech bubble, Option+C) | Click an element to ask the agent for a change in your own words. Its count is the threads waiting for you; clicking it while it's on goes to the next one. |\n| **Select** (cursor, Option+V) | Click an element to edit its properties. |\n| **Send** | Sends your changes not sent yet to the agent, as one job. Its count is how many it would send. |\n| **Discard** (brush) | Takes your unsent changes off the page, in one undo step. Sent ones stay. |\n| **Jobs** (a robot at a laptop) | Shows while jobs are running, with how many. Clicking it scrolls to the next job's elements. |\n| **Hide** (eye) | Hides Pilot in this tab, everything kept. |\n| **Close** | Closes Pilot on the whole site. |\n\nDrag the toolbar by the strip along its top edge; it stays where you put it.\n\n## Selecting elements\n\n- **Select** (Option+V), then **hover** an element to see its name and size, and **click** to select it. The click doesn't reach the page, so links and buttons don't fire.\n- **Click where the page has nothing** (an empty page, or below the content) to select the page itself, its `body`, outlined around the window when it's shorter. With **Comment**, that's how you ask your agent to build something on an empty page.\n- **Several elements:** Shift+click adds an element or takes it out. A plain click selects just one again.\n- **Select similar** (a button above the selection's corner) adds every element like the selected one: in a React or Vue app, the same part of every instance of its component (every card's title, not every heading); elsewhere, the same part of every repeated copy.\n- **Show in DOM** (`< >` on the selection's corner) opens the [DOM tree](#the-dom-tree) on it.\n- **Esc** clears the selection; with nothing selected, Esc turns the tool off.\n- Grid containers show their grid lines and numbers; hovering an element stripes its padding, margin and gaps.\n- The selection survives your agent's reloads (hot reload and full reloads).\n\n## Editing properties\n\nSelect an element and its **property dialog** opens beside it.\n\n- **With nothing typed**, it lists every property the element sets, grouped (Image, for an image; Content, for a `::before` or `::after`; Layout, Position, Appearance, Effects, Transform, Transition, Typography, Interactivity, SVG, Visibility).\n- **Search** by CSS name or Tailwind class: `p`, `pt`, `px`, `w`, `min-w`, `gap`, `display`, `items`, `aspect`, `bg`, `font`, `text`, `rounded`, `shadow`\u2026 Abbreviations work too (`mxw` is max-width). The search finds properties only: type values in the editor (`pt-4` in the search isn't a value).\n- **Tab** or **Enter** goes into the editor, **Enter** applies and goes back to the search for the next property: `pt` Tab `24` Enter.\n- **Values:** type a number (`12` is 12px), any CSS unit, a keyword (`auto`), math (`100% - 20px`), or a [variable](#variables-and-tokens). **\u2191/\u2193** step by 1, **Shift** by 10; the scroll wheel does the same on a field being edited. Some fields have a **drag handle** to scrub the value. The handle moves `em` and `rem` by 0.1. Letter spacing steps finer, with the handle and the arrows alike: 0.1px, or 0.01em.\n- **Colors** show as hex in capitals, without the `#` (`0F172A`); type them with or without it. One digit is repeated: `f` is white (`FFFFFF`), `0` black. Click the swatch for the color picker.\n- **Linked sides** work like Tailwind: `p` sets all four sides, `px` left and right, `py` top and bottom. The button beside padding, margin, inset, gap and radius switches between one value and each side.\n- **Several selected:** each change goes to all of them. A field whose value differs between them says **Mixed**; typing a value sets it on all. If they'd take it at different screen widths (one card has a rule for large screens, the other doesn't), each follows its own, and the footer says so: \"Widths differ: from 1024px on 1, Base on 1\".\n- **Clearing a field** (empty it and press Enter) means \"this element doesn't set this property\": Pilot takes the property off that element, not set to 0.\n- **Rich properties** (background image, box shadow, filter, backdrop filter, mask image) show their values as chips: click one to edit it in a panel beside the dialog, **+** to add one.\n- **Background image** (`bg-image`): **+** adds an image. In its panel, pick the type (an image, a linear or radial gradient, custom CSS, or none). An image takes its url: type it, or hover the field and click the button on its right for the images on the page and in the project's `public` folder (it shows the first 20: type to search them all). A gradient has its **interpolation**, the color space it blends in (sRGB, HSL, OKLab, OKLCH; empty, the browser's), and for HSL and OKLCH which way round the **hue** goes (shorter, longer, increasing, decreasing; longer sweeps through the rainbow); then a row per color stop: its position (empty, the browser spreads them; the field shows where; type a percentage, or step it with the arrows and leave the field, and the stop moves to its place in the list), then its color: click it to pick one (and its opacity), or hover it and click the variables button for one of the page's color variables; **\xD7** takes the stop off (a gradient keeps at least two, so there's no \xD7 at two). **+** under the stops adds one. Each layer's panel ends with its own **size**, **position** and **repeat** (search `bg-cover`, `bg-center` or `bg-no-repeat` to find them).\n- **Background clip** (`bg-clip`): how far the background reaches: the border, the padding, the content, or the text (`text` shows the background through the letters).\n- **Transform:** one row for everything that moves, turns, sizes or slants the element, its chip saying what's set (\xD7 takes it all off). Click it and pick its **type**: **default** has translate, rotate, scale and skew (each one value, or each axis on its own with the button at the right of its row; scale takes a factor, `1.5`, or a percentage), **custom** takes it all as CSS functions in one value (`translate(-50%, -50%) rotate(5deg)`), **none** turns them all off.\n- **3D:** turning an element around X or Y, or moving it along Z, only looks 3D with a perspective on its parent; without one, the footer says \"Add perspective to the parent\". Select the parent and set its perspective.\n- **Transition:** each transition is a chip (`opacity 300ms`); click it to pick what animates (or **custom** for any property, **none** for no transition) and its own duration, easing and delay. **+** adds one. The **duration**, **easing** and **delay** rows under the chips apply to every transition at once, over the chips' own (like Tailwind's `duration-300 ease-out`); a chip's footer says when they do. A bare number is milliseconds. **Easing** shows its curve: drag its two handles to make your own (**Shift** snaps a handle to the top or bottom line), or pick **spring** and set its bounce (the duration is how long it feels; the footer says when it really settles), or **custom** for anything else, your project's easing variables included.\n- **Copy and paste:** right-click a property's name for **Copy CSS**, **Copy properties** and **Paste properties** (onto the selected elements).\n- **Fields show what your CSS declares**, not computed values; hover a field to see what math or a variable comes to.\n- The dialog stays where it opened while you edit; drag it by the strip along its top edge. Switching to Comment and back keeps it (and the comment box) where you dragged it, until you select another element. It never goes under the toolbar: it opens above it, shorter if it has to. Drag its bottom edge to make it shorter (its properties scroll); it stays that height for the next elements you select.\n\n## Variables and tokens\n\nUse your project's tokens anywhere a value goes:\n\n- **Type `--`** in a field to list the page's CSS variables that fit (spacing for a padding, colors for a color\u2026), filtered as you type, by name or value. It works inside math too: `calc(--sp`\u2026\n- **The variable button** on the right edge of a hovered field opens the same list to browse; type to narrow it (`brand`), and Enter picks the first match.\n- **\u2191/\u2193** on a field holding a token move along its scale (`--space-3` \u2192 `--space-4`); Shift+drag on the handle does the same.\n- Tokens kept in files rather than CSS (a W3C or Style Dictionary `tokens.json`, Sass `$variables`) are listed too while Pilot runs for the project. Tailwind v3 configs aren't read.\n\nThe agent writes the token the project's way, never a raw value.\n\n## Screen widths (breakpoints)\n\n**By default, an edit goes where your CSS already puts it at the current window width.** With `pt-2 md:pt-4 lg:pt-12` and the window between md and lg, padding-top shows and changes the `md:` value. Resize, and the field follows. Where nothing sets the property, the edit is the base value.\n\nTo choose the widths yourself, start the search with a **width modifier**:\n\n- `from-768 ` (with a space): from 768px up. `to-767 `: up to 767px. Both make a range: `from-768 to-1199 `.\n- `base `: the value with no media query (no breakpoint).\n- `all-widths `: one value at every width; your breakpoint rules for that property are removed.\n- After `from-` or `to-`, a list offers the window's width and the page's breakpoints; **Tab** takes the suggestion.\n- **The width ruler:** hover the very top of the window to see the window's width and the page's breakpoints. Click the width or a breakpoint to set `from` it; Shift+click for `to`.\n- While a property is in use, the ruler shows bars for where its values apply: green where your edit goes.\n\nModifiers stay set across selections until you remove them (the pill's \xD7, or Backspace at the start of the search). Click **default** in the pill row to go back to no modifiers without losing them. Edits for widths other than the window's don't show on the page until you resize into them.\n\n## Hover, focus, dark mode and other states\n\nStart the search with a state, Tailwind style, or type `/` to pick one:\n\n| Modifier | Edits |\n| --- | --- |\n| `hover:` `focus:` `focus-visible:` `active:` | the element in that state |\n| `dark:` `light:` | the page in dark (or light-only) mode, the way your project does dark mode |\n| `before:` `after:` `placeholder:` | the element's `::before`, `::after`, or a field's placeholder |\n\n- They combine with each other and with widths: `hover:from-768 `, `dark:hover:`.\n- **`before:` and `after:`** add `content: \"\"` with your first change when the element has no `::before` (`::after`) yet, so it's drawn; one Cmd+Z takes both back. Type its text in **content** (`Popular`, `\u2713`): Pilot adds the quotes.\n- **Pilot doesn't force the state on the page.** The fields show and edit what's set for that state; to see it, hide Pilot (Option+P) and hover or focus the element, or switch your system or site to dark mode.\n- **`/` at the start of the search** lists every modifier, and first the combinations this element already uses, with what each sets.\n\n## Any other condition, in words\n\nFor a condition no modifier lists, type `/` and describe it right there: \"the parent .card has focus inside\", \"it has data-open\", \"the peer input is invalid and not focused\". The menu offers **Create modifier**; press **Enter**. Your edits are then only for when it holds.\n\n- You won't see those edits live until the agent has written them: check **force state** beside the pill to see the selected elements as if the condition held, whatever the page is doing: your edits, and the values your code already has under that condition. Uncheck it for the page as it is.\n- When the job comes back, the agent gives the condition a short name, which the pill and the `/` menu show from then on, and your edits show live when the condition holds.\n- If the agent can't tell what you mean, it asks you in the thread. A modifier only stays in the menu once the agent has written it as CSS; if it doesn't say how it wrote it (even after Pilot asks again), the job's notes tell you, and the modifier isn't kept.\n- CSS works too, with `&` for the element (`.card:hover &`): that one shows live right away.\n- A comment you write while a condition is in the pill is about that condition only: the comment box says so.\n- The `/` menu also lists the conditions your code already has on the element (`group-hover/hero`, `.card:hover &`, `motion-reduce`), even when they don't hold right now. Pick one to see and edit its values.\n- Backspace at the start of the search removes it, like the other modifiers.\n\n## Editing an image\n\nSelect an image and its dialog starts with an **Image** section: **src**, the image it shows, and **alt**, what a screen reader says for it (search `src` or `alt` to jump there). Type a new address in **src**, or hover it and click the button on its right for the images on the page and in your project's `public` folder (type to narrow the list); the new image shows on the page at once. Type a short description in **alt**, or empty it to mark the image decorative (`alt=\"\"`: screen readers skip it; the field then says *decorative*; type `\"\"` for an image with no alt yet). Emptying **src** changes nothing: press Cmd/Ctrl+Z to take a new image back. Both are for every screen width and state, and are sent, undone and checked like any other change; your agent sets them where the image comes from in your code.\n\n## Editing text\n\nWith **Select** on, **double-click** a text to edit it in place. **Enter** is done, **Esc** cancels. In an element with other elements inside, you edit the run of text under the pointer. Text edits are sent and undone like any other change.\n\n## Undo, discard and reloads\n\n- **Cmd/Ctrl+Z** undoes, **Cmd/Ctrl+Shift+Z** (or Ctrl+Y) redoes. A whole drag is one step.\n- **Discard** takes every unsent change off the page, as one undo step.\n- Your changes survive reloads in the same browser tab, and stay previewed on the page until they're really in your code.\n\n## Sending changes to your agent\n\n- **Send** sends your unsent changes as one job. Keep designing: new changes go in the next job, and up to five jobs run at once.\n- While a job is on an element, it shows a **loader** on its corner; its tooltip says where the job stands. Hover the loader and click the \xD7 to **stop** the job.\n- A new change or comment on an element with a job on it **waits** (\"Queued\") and goes once that job is done, so two jobs never edit the same element at once.\n- **Pilot checks the page** when the agent is done. What landed stops being previewed. What didn't goes back to the agent once; after that, Pilot accepts what the code gives. To insist on a value, edit it again and Send.\n- The agent writes your changes in the project's own way (Tailwind classes, CSS modules, tokens\u2026), never as inline styles.\n- **Sounds**, if you want them: ask your agent to turn Pilot's sounds on, or add `sounds: true` where your app loads Pilot yourself ([options](#commands-and-options)). Pilot then plays a short sound when changes are sent or discarded, when a job is done, when the agent replies or asks you something, when something's stuck, and when you mark a comment as solved. Dragging a field's wheel clicks softly as it turns; dragged slowly, it clicks on every value. An angle's dial taps once as you start turning it. After a reload, they play right away if they already played in that tab; otherwise, once you've clicked or typed on the page.\n\n## Comments\n\n- **Comment** (Option+C), click an element (Shift+click for several), and write what you want in your own words. **Enter** sends, **Shift+Enter** is a new line, **Esc** closes (your draft is kept, and comes back as you left it, an open `@` or `/` list included).\n- **Attach** images, text files or PDFs with the attach button, or drop them on the box.\n- **Unsent edits go along:** edits you made on those elements, or on what's inside them, show as a chip (\"2 changes\") and go with the comment; remove the chip to keep them for Send. Send with nothing typed sends just those edits, as the toolbar's Send would, and leaves your other edits for the toolbar. Where the comment and an edit disagree, the comment wins. With a skill or `pilot-make-responsive` picked, the edits go first, then the skill works on the result: both chips show, the edits' first.\n- Each element has a **thread**: the agent replies in it, and you can reply to follow up (\"a bit more\"): the agent remembers the thread.\n- A thread with a reply to read shows a **comment icon** on its element and counts on the Comment button, while its element is on the page: a comment on an element that was removed, or isn't on the page right now, counts again once the element is back. Click the icon to open the thread; on the selected element, it opens and closes it. When a reply or a question arrives, the comment icon on its element wiggles to catch your eye.\n- **Edit manually**, under a reply that changed the element's look, switches to Select with those elements selected, to fine-tune what the agent chose. If you answered **All of them** to the agent's question, every look-alike on the page is selected with it, so your tweak goes to all of them. A reply with **Copy instructions** doesn't have it: allow what was refused and ask again first.\n- **Show in DOM**, under a reply whose job added elements to the page, selects what was added and opens the DOM tree on it, with the comment box on it (switch to Select to edit it), even when it doesn't show on the page (empty, or only in a state, like a closed menu's items). The agent says in its reply what makes it show.\n- **Mark as solved** (or Option+Enter) closes the thread. Sending your own edits on its element closes it too, once the agent has replied: your change comes after the agent's, so its reply is out of date. A thread with a question for you stays until you answer it or mark it solved.\n- **Stop** (beside send) cancels the job while the agent works.\n\n## Skills and Pilot's tasks (the / list)\n\nType `/` at the start of a word in the comment box:\n\n- **Your agent's skills**, the ones its own `/` shows (the project's, then yours). A bare `/` lists the first few; type to see every match (`/emil`). Pick one and the agent uses it for this comment.\n- **Props**, on a component's instance: lists the props that change how it looks. Reply with a line like `tone: dark` to change one.\n- **pilot-make-responsive** (`/responsive` finds it too): makes the element work at every screen width. Pilot checks the result at a phone width, each breakpoint and a wide desktop, and sends problems back to the agent once.\n- **pilot-break-and-fix**: makes the element hold up with real-world content. Pilot first puts odd content into a copy of the page (very long text, long words like URLs, many more items, images that fail to load or come in odd shapes) and measures what breaks at each width; the agent fixes exactly that, without changing how it looks with its usual content; Pilot tests again after.\n- **pilot-make-accessible**: fixes what Pilot's audit finds: text contrast (in light and dark mode), names for icon buttons and fields, an `alt` for every image that has none (a short description, or empty for a decorative one; its reply lists each one so you can check the wording; an image you gave an alt in Pilot is left as you wrote it), a visible focus style, tap targets on phones, and animations for people who prefer reduced motion. The agent also reviews the code for what can't be measured, and changes nothing of your layout: Pilot checks every element's size and position at every width before and after. Its reply lists what it changed.\n\nPilot's three always end their reply with what Pilot measured itself (\"**Pilot checked it:** 4 problems before, 0 now\"), and send what's left back to the agent once.\n\n## Mentions (@)\n\nType `@` in a comment to name things instead of describing them: the page's **tokens** and **breakpoints** (`--color-brand`, `@768px`), its **components** (`@ProductCard`, also ones not on this page while Pilot runs for the project), and its **named elements** (`@section#features`). The agent gets exactly what you picked, and where it is in the code.\n\nThe list shows a few of each at first; type to narrow it, and it shows every match. Type a kind of token to list all of that kind, whatever their names: `@color` for every color, `@font` for every font, also `@shadow`, `@easing` and `@duration`.\n\n## When the agent asks you something\n\nWhen part of a job needs your decision, the agent asks in a thread instead of guessing. The most common question: you changed one card, or commented on it, and there are other cards like it on the page (the ones **Select similar** would add). The agent changes only yours, then asks whether the others get it too (\"Changed only this one: every **card** too?\"), whether they come from one component or are written out one by one. A question about several elements gets a thread of its own. Answer with a button:\n\n- **All of them** changes every one: the component itself, or, on a site without components, every copy on this page.\n- **Only this** keeps it on this one.\n- **New variant** adds a named option to the component (or a modifier class) and uses it here.\n\nOr write your own answer (only the buttons' exact words are read as \"every copy\" for the loaders). Selecting every instance of a component (Select similar) already says \"all of them\", so the agent changes the component without asking.\n\nOnce you answer, the loaders show where the agent works now: on the element it asked about, and with **All of them** on every instance like it on the page. The rest of the job's elements are done.\n\nDon't want to answer? **Mark as solved**: the others stay as they are, and the question isn't asked again.\n\n## Measuring distances\n\nWith an element selected, **hold Alt (Option)** and move the pointer: Pilot shows the distances from the selection to the element under the pointer (or to its parent), in red. Release Alt to go back.\n\n## The DOM tree\n\n**Alt+D** (or Show in DOM) opens a tree of the page's elements, starting at `<html>` and `<body>`, to select what's hard to click: overlapping, zero-size or hidden elements, or the page itself (its background, colors and fonts). Click a row to select it, **\u2191/\u2193** to move, **\u2192/\u2190** to open and close. Cmd/Ctrl+click adds a row, Shift+click selects a range. In a React or Vue app, **Components** at the top switches to the tree of component instances. `::before` and `::after` are listed too: hover one to see its box on the page, click it to edit it (its element is selected with the `before:` or `after:` modifier on). Clicking the element's own row takes that modifier off.\n\n## Keyboard shortcuts\n\n| Keys | Does |\n| --- | --- |\n| **Option+P** (Alt+P) | Open Pilot; once open, hide and show it |\n| **Option+V** / **Option+C** | Select tool / Comment tool |\n| **Alt+D** | DOM tree |\n| hold **Alt** | Measure distances |\n| **Esc** | One step back: editor \u2192 search \u2192 clear search \u2192 close the dialog \u2192 turn the tool off |\n| **Cmd/Ctrl+Z**, **Cmd/Ctrl+Shift+Z** | Undo, redo |\n| **Tab** / **Enter** in the search | Into the editor |\n| **Enter** in an editor | Apply, back to the search |\n| **\u2191/\u2193**, **Shift+\u2191/\u2193** | Step a value by 1, by 10 (a token: along its scale) |\n| **Tab** / **Shift+Tab** in an editor | Next / previous field |\n| `/` at the start of the search | Modifiers (widths, states) |\n| **Backspace** at the start of the search | Remove the last modifier |\n| double-click a text | Edit it in place |\n| **Shift+click** | Add to the selection |\n| **Enter** / **Option+Enter** in a comment | Send / mark as solved |\n\nThe shortcuts with Option work in Pilot's own fields too, but not while you're typing in the page's fields.\n\n## When something's wrong\n\nPilot says when it's stuck: a red **!** on a toolbar button (hover it for what to do), a red warning on an element's corner, or a red reply in a thread.\n\n- **The toolbar doesn't appear.** Pilot only loads in development, in the browser. Press Option+P. If nothing happens, ask your agent to check where `usepilot/auto` is imported (Option+P is ignored while you type in the page's fields).\n- **\"Pilot isn't running for this site\"**: restart your dev server, which starts Pilot (its terminal says why, if it doesn't). Without that setup, run `npx usepilot` in the project's folder and keep it running. Its terminal says why it skipped the page (another project's page, or a loader set up before 0.15: run `npx usepilot@github:envokerid/pilot#npm update`).\n- **\"Sign in to \u2026\"**: your agent isn't signed in. Click Send to open its sign-in page; what you sent goes once you've signed in. If the page doesn't open, or the sign-in doesn't finish, sign in in a terminal (see [Setting up](#setting-up)).\n- **Your agent's tool isn't installed**: ask your agent to install its command-line tool (or run the command Pilot shows). What you sent waits, and goes once it's ready.\n- **\"\u2026 couldn't do this job\"**: the dev server's terminal (or the one running `npx usepilot`) shows what the agent said.\n- **\"\u2026 needs an update\"**: your agent's command-line tool is too old for Pilot; run the command it gives.\n- **\"\u2026 has gone quiet\"**: no sign of work for 2 minutes. Click to stop the job, then send again.\n- **A reply says something was refused**: the agent wasn't allowed to do it in its settings. See *What the agent may do* in [Setting up](#setting-up).\n- **A change shows on the page but not in the code yet**: it stays previewed until the agent's job lands. A change for another screen width or a state can't be checked on the page, so Pilot takes the agent's word for it.\n\n## What Pilot doesn't do (yet)\n\n- It never edits your code itself, and never runs on your live site: the agent writes the code.\n- No adding, moving or deleting elements from Pilot: ask in a comment.\n- No forcing hover or focus on the page while editing those states (hide Pilot to try them).\n- No values typed in the search (`pt-4` + Enter): search for the property, then type the value.\n- No Copy prompt: everything goes through Pilot running for the project (with the dev server, or `npx usepilot`).\n- Components are read in React and Vue only (not Svelte or Angular). Tailwind v3 config tokens aren't read.\n- Props work on one component instance at a time.\n\n## Commands and options\n\n| Command | Does |\n| --- | --- |\n| `usepilot dev -- <command>` | Run your dev server with Pilot in it, in a `package.json` script (`\"dev\": \"usepilot dev -- vite\"`); Vite and Next.js use their own way (`usepilot/vite`, `usepilot/next`), set up by `init` |\n| `npx usepilot` | Run Pilot for this project, beside a dev server Pilot doesn't start with. `--agent claude\\|codex\\|cursor` picks the agent, `--url <address>` gives the app's address when Pilot can't tell |\n| `npx usepilot@github:envokerid/pilot#npm init` | Set Pilot up in a project (ask your agent to run it) |\n| `npx usepilot@github:envokerid/pilot#npm update` | Update Pilot in this project |\n| `npx usepilot guide` | Print this guide |\n| `npx usepilot help` | List the commands |\n\nOptions, where your app loads Pilot:\n\n```ts\nimport { mountPilot } from \"usepilot\";\n\nmountPilot({\n  shortcut: \"alt+p\",              // or \"ctrl+shift+e\", or false\n  launch: false,                  // true: open on load\n  nameAttributes: [\"data-block\"], // attributes your project names elements with\n  project: \"my-app\",              // your package.json's name: npx usepilot runs for its own project's pages\n  sounds: true,                   // sounds for sent, discarded, done, replies, stuck, solved, and dragging values. Default false\n});\n```\n\nTo change one, ask your agent (\"turn Pilot's sounds on\", \"open Pilot on load\"), or edit it yourself and reload the page.\n\n**Agents**, to set an option: search the app's code for `usepilot` to find where it loads Pilot, a `mountPilot({ project: \u2026 })` call (in `import(\"usepilot\").then(\u2026)`, or a `<script type=\"module\">` importing `\u2026/node_modules/usepilot/dist/pilot.js`), and add the option beside `project`, keeping the development-only check around it. An import of `usepilot/auto` takes no options: replace it with `import(\"usepilot\").then((p) => p.mountPilot({ project: \"<the package.json name>\", \u2026 }))`, under the same check. `usepilot/vite` and `usepilot/next`, in the build config, don't take these options. The page picks the change up on reload.\n";

// src/init.ts
import { spawnSync } from "child_process";
import { existsSync as existsSync2, readdirSync, readFileSync as readFileSync2 } from "fs";
import { homedir } from "os";
import { dirname, join as join2 } from "path";

// src/legacy.ts
import { existsSync, lstatSync, readFileSync } from "fs";
import { readFile, rm, unlink, writeFile } from "fs/promises";
import { join } from "path";
function serverConfigs(root, home, platform) {
  return [
    { file: join(home, ".cursor", "mcp.json"), key: "mcpServers" },
    { file: join(vscodeUserDir(home, platform), "mcp.json"), key: "servers" },
    { file: join(root, ".mcp.json"), key: "mcpServers" },
    { file: join(root, ".cursor", "mcp.json"), key: "mcpServers" },
    { file: join(root, ".vscode", "mcp.json"), key: "servers" }
  ];
}
function skillFolders(root, home) {
  return [
    join(home, ".claude", "skills", "pilot"),
    join(home, ".cursor", "skills", "pilot"),
    join(home, ".copilot", "skills", "pilot"),
    join(home, ".agents", "skills", "pilot"),
    join(root, ".claude", "skills", "pilot"),
    join(root, ".cursor", "skills", "pilot"),
    join(root, ".github", "skills", "pilot"),
    join(root, ".agents", "skills", "pilot")
  ];
}
function isPilotServer(entry) {
  const e = entry;
  if (!e || typeof e.command !== "string") return false;
  const args = Array.isArray(e.args) ? e.args.map(String) : [];
  const line = [e.command, ...args].join(" ");
  return args.includes("mcp") && /usepilot|packages\/cli\/dist\/index\.js/.test(line);
}
async function removeOldSetup(root, home, platform, run2) {
  const removed = [];
  for (const { file, key } of serverConfigs(root, home, platform)) {
    let config;
    try {
      config = JSON.parse(await readFile(file, "utf8"));
    } catch {
      continue;
    }
    const servers = config?.[key];
    if (!servers || !isPilotServer(servers.pilot)) continue;
    delete servers.pilot;
    await writeFile(file, `${JSON.stringify(config, null, 2)}
`);
    removed.push(tilde(file, home));
  }
  const claude = readJson(join(home, ".claude.json"))?.mcpServers?.pilot;
  if (isPilotServer(claude) && run2("claude", ["mcp", "remove", "--scope", "user", "pilot"], home)) removed.push("Claude Code's `pilot` server");
  if (/\[mcp_servers\.pilot\][^[]*usepilot/.test(readText(join(home, ".codex", "config.toml"))) && run2("codex", ["mcp", "remove", "pilot"], home))
    removed.push("Codex's `pilot` server");
  for (const folder of skillFolders(root, home)) {
    if (!await removeSkill(folder)) continue;
    removed.push(tilde(folder, home));
  }
  return removed;
}
async function removeSkill(folder) {
  let link = false;
  try {
    link = lstatSync(folder).isSymbolicLink();
  } catch {
    return false;
  }
  if (!/^name:\s*pilot\s*$/m.test(readText(join(folder, "SKILL.md")))) return false;
  if (link) await unlink(folder);
  else await rm(folder, { recursive: true, force: true });
  return true;
}
function vscodeUserDir(home, platform) {
  if (platform === "darwin") return join(home, "Library", "Application Support", "Code", "User");
  if (platform === "win32") return join(process.env.APPDATA ?? join(home, "AppData", "Roaming"), "Code", "User");
  return join(home, ".config", "Code", "User");
}
function tilde(path, home) {
  return shownPath(path.startsWith(home) ? `~${path.slice(home.length)}` : path);
}
function readText(file) {
  try {
    return existsSync(file) ? readFileSync(file, "utf8") : "";
  } catch {
    return "";
  }
}
function readJson(file) {
  try {
    return JSON.parse(readText(file));
  } catch {
    return null;
  }
}

// src/version.ts
var VERSION = "0.25.0";
function olderThan(a, b) {
  const parts = (v) => v.replace(/^[^\d]*/, "").split(/[.-]/).slice(0, 3).map((n) => Number.parseInt(n, 10) || 0);
  const [x, y] = [parts(a), parts(b)];
  for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) < (y[i] ?? 0);
  return false;
}

// src/init.ts
function agentKindOf(value) {
  const v = value?.toLowerCase().replace(/^claude-code$/, "claude");
  return isAgentKind(v) ? v : void 0;
}
function agentsToInstall(platform = process.platform) {
  return Object.values(AGENTS).map((cli) => `${cli.label}: \`${installCommand(cli, platform)}\`, then \`${cli.signIn}\``).join("; ");
}
function installedVersion(cwd, root) {
  for (let dir = cwd; ; dir = dirname(dir)) {
    const version = readJson2(join2(dir, "node_modules", "usepilot", "package.json"))?.version;
    if (version) return version;
    if (dir === root || dirname(dir) === dir) return null;
  }
}
function installArgs(pm, spec = PACKAGE_SPEC) {
  return pm === "npm" ? ["install", "-D", spec] : pm === "bun" ? ["add", "-d", spec] : ["add", "-D", spec];
}
function agentLines(found, wanted, platform = process.platform) {
  const ready = found.filter((a) => a.signedIn);
  const label = (kind) => AGENTS[kind].label;
  const signInLater = (cli) => `They sign in to ${cli.label} once, when Pilot asks: its toolbar has a sign-in button the first time they send (or \`${cli.signIn}\` in a terminal).`;
  const shell = platform === "win32" ? " in PowerShell" : "";
  if (wanted) {
    const it = found.find((a) => a.kind === wanted);
    const cli = AGENTS[wanted];
    if (it?.signedIn) return { done: [`Pilot will run ${cli.label} for this project (signed in).`], todo: [] };
    if (it) return { done: [`Pilot will run ${cli.label} for this project.`], todo: [`**Tell the user** ${signInLater(cli)}`] };
    return {
      done: [],
      todo: [
        `**Install ${cli.label}'s command-line tool**: Pilot runs it for each job (not this chat). Ask the user first, then run \`${installCommand(cli, platform)}\`${shell} (${cli.label}'s own installer). **Tell the user** ${signInLater(cli)}`
      ]
    };
  }
  if (ready.length === 1) return { done: [`Pilot will run ${label(ready[0].kind)}, signed in here, for each job.`], todo: [] };
  if (ready.length > 1)
    return { done: [`Found ${ready.map((a) => label(a.kind)).join(" and ")} signed in: Pilot runs the first, the first time (\`npx usepilot --agent <name>\` picks another).`], todo: [] };
  const installed = found[0];
  if (installed) return { done: [`Pilot will run ${label(installed.kind)} for this project.`], todo: [`**Tell the user** ${signInLater(AGENTS[installed.kind])}`] };
  return {
    done: [],
    todo: [
      `**Ask the user which coding agent Pilot should run** for each job (none's command-line tool is installed here), then install it and run init again with \`--agent <claude|codex|cursor>\`. One of: ${agentsToInstall(platform)}${shell}.`
    ]
  };
}
function devServerStep(framework, cwd, pkg) {
  const first = (...files) => files.map((f) => join2(cwd, f)).find((f) => existsSync2(f));
  const code = (lang, text) => `

   \`\`\`${lang}
${text.replace(/^(?=.)/gm, "   ")}
   \`\`\``;
  const intro = "**Start Pilot with the app's dev server**, so the user never runs `npx usepilot`:";
  const end = " It only runs in development (never in a build or on a server).";
  const config = (names) => first(...names.flatMap((n) => [".ts", ".mts", ".js", ".mjs", ".cjs"].map((e) => `${n}${e}`)));
  const has = (file, text) => !!file && readText2(file).includes(text);
  const viteLike = ["vite", "vite-html", "sveltekit", "react-router"].includes(framework.kind);
  if (viteLike || framework.kind === "astro" || framework.kind === "nuxt") {
    const name2 = framework.kind === "astro" ? "astro.config" : framework.kind === "nuxt" ? "nuxt.config" : "vite.config";
    const file = config([name2]);
    if (has(file, "usepilot/vite")) return { done: `Pilot starts with the dev server (\`usepilot/vite\` in \`${relPath(cwd, file)}\`).` };
    const at = file ? `\`${relPath(cwd, file)}\`` : `its config (create \`${name2}.ts\` if there's none)`;
    const where = viteLike ? "its `plugins` (keep the others)" : "its `vite.plugins` (create `vite: { plugins: [] }` if there's none, keep the others)";
    return {
      todo: `${intro} in ${at}, add Pilot's Vite plugin to ${where}:${code("ts", 'import { pilot } from "usepilot/vite";\n\n// in the config:\nplugins: [pilot()],')}

   Vite applies it only while it serves: never in a build or on a server.`
    };
  }
  if (framework.kind === "next-app" || framework.kind === "next-pages") {
    const file = config(["next.config"]);
    if (has(file, "usepilot/next")) return { done: `Pilot starts with the dev server (\`withPilot\` in \`${relPath(cwd, file)}\`).` };
    const at = file ? `\`${relPath(cwd, file)}\`` : "`next.config.ts` (create it if there's none)";
    return {
      todo: `${intro} in ${at}, wrap the exported config with \`withPilot\`:${code("ts", 'import { withPilot } from "usepilot/next";\n\nexport default withPilot(nextConfig);')}

   In a CommonJS config (\`module.exports\`): \`module.exports = withPilot(nextConfig)\`, with \`const { withPilot } = require("usepilot/next")\`.${end} Pilot starts only in \`next dev\`.`
    };
  }
  const scripts = pkg.scripts ?? {};
  const name = Object.keys(scripts).find((s) => s === "dev" || ["start", "serve", "develop"].includes(s) && DEV_SERVER.test(scripts[s]));
  if (!name) return {};
  const script = scripts[name];
  if (/\busepilot dev\b/.test(script)) return { done: `Pilot starts with the dev server (\`${name}\` runs through \`usepilot dev\`).` };
  if (script.includes('"')) return {};
  const wrapped = /[&|;<>]/.test(script) ? `usepilot dev -- "${script}"` : `usepilot dev -- ${script}`;
  return {
    todo: `${intro} in \`package.json\`, run its \`${name}\` script through Pilot: \`"${name}": ${JSON.stringify(wrapped)}\`. Pilot starts and stops with the dev server.${end}`
  };
}
var DEV_SERVER = /\b(ng serve|react-scripts start|gatsby develop|vue-cli-service serve|webpack(-dev-server| serve)|rsbuild dev|rspack (serve|dev)|parcel(?! build)|vite(?! (build|preview)))\b/;
async function init(options = {}) {
  const cwd = options.cwd ?? process.cwd();
  const run2 = options.run ?? runCommand;
  const pkgFile = join2(cwd, "package.json");
  if (!existsSync2(pkgFile)) {
    return `# Pilot: not set up

There's no package.json in ${cwd}. Run \`npx ${PACKAGE_SPEC} init\` again in the app's folder: the one with the package.json of the web app the user works on.
`;
  }
  const pkg = readJson2(pkgFile) ?? {};
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const root = projectRoot(cwd);
  const framework = detectFramework(cwd, deps);
  if (framework.kind === "unknown" && isWorkspaceRoot(cwd, pkg)) {
    const apps = workspaceApps(cwd);
    return `# Pilot: not set up yet

${cwd} is a monorepo's root, not an app. Run \`npx ${PACKAGE_SPEC} init\` again in the folder of the web app the user works on${apps.length ? `, one of:

${apps.map((a) => `- ${a}`).join("\n")}` : "."}
`;
  }
  const done = [];
  const todo = [];
  const pm = packageManager(cwd, root);
  const args = installArgs(pm);
  const install = `${pm} ${args.join(" ")}`;
  const fork = !!deps.usepilot?.includes(FORK_REPO);
  const installed = fork ? installedVersion(cwd, root) : null;
  if (fork && installed && olderThan(installed, VERSION))
    todo.push(
      `**Tell the user** Pilot ${installed} is installed here, and ${VERSION} is out: \`npx ${PACKAGE_SPEC} update\` updates it (run it now if they ask).`
    );
  if (fork) done.push("`usepilot` was already a dependency.");
  else if (options.install !== false && run2(pm, args, cwd))
    done.push(deps.usepilot ? `Replaced npm's \`usepilot\` with this fork's (\`${install}\`).` : `Installed \`usepilot\` as a dev dependency (\`${install}\`).`);
  else todo.push(`Install Pilot as a dev dependency: run \`${install}\` in ${cwd}.`);
  const wanted = agentKindOf(options.agent) ?? agentFromEnv(options.env ?? process.env) ?? void 0;
  const found = await (options.detect ?? detectAgents)();
  const platform = options.platform ?? process.platform;
  const agents = agentLines(found, wanted, platform);
  done.push(...agents.done);
  todo.push(...agents.todo);
  const home = options.home ?? homedir();
  const settings = options.configFile ?? configFile(options.env ?? process.env, platform, home);
  if (wanted) saveAgent(cwd, wanted, settings);
  markSetUp(cwd, settings);
  const removed = await removeOldSetup(root, home, platform, run2);
  if (removed.length) done.push(`Removed Pilot's old chat setup (its MCP server and \`/pilot\` skill): ${removed.map((r) => `\`${r}\``).join(", ")}. Pilot runs the agent itself now.`);
  if (framework.loads) {
    const naming = namingStep(framework.loads, cwd);
    if (naming) todo.push(naming);
    else done.push(`The app already loads Pilot (\`${relPath(cwd, framework.loads)}\`).`);
  } else todo.push(loadStep(framework, cwd));
  const devServer = devServerStep(framework, cwd, pkg);
  if (devServer.done) done.push(devServer.done);
  if (devServer.todo) todo.push(devServer.todo);
  const tailnet = tailnetStep(framework, cwd);
  if (tailnet.done) done.push(tailnet.done);
  if (tailnet.todo) todo.push(tailnet.todo);
  todo.push(
    devServer.done || devServer.todo ? `**Tell the user**, in a few lines: Pilot is set up. It starts with the app's dev server: they restart it (if it's running) and open the app, and Pilot opens on every page. They design and press Send (or comment on an element), Pilot runs their agent for each job, and the dev server's terminal shows what it does. No chat needs to stay open. ${GUIDE_LINE}` : `**Tell the user**, in a few lines: Pilot is set up. To use it, run \`npx usepilot\` in ${cwd}, in a terminal beside the app's dev server, and open the app: Pilot opens on every page. They design and press Send (or comment on an element), Pilot runs their agent for each job, and the terminal shows what it does. No chat needs to stay open; without \`npx usepilot\` running, the toolbar says so. ${GUIDE_LINE}`
  );
  return `# Pilot: set up

Done:
${done.map((d) => `- ${d}`).join("\n")}

Left for you (the agent), in order:
${todo.map((t, i) => `${i + 1}. ${t}`).join("\n")}
`;
}
var GUIDE_LINE = "For how to do anything in Pilot, `npx usepilot guide` prints the guide for this version (also in `node_modules/usepilot/GUIDE.md`): read it when they ask how Pilot works, rather than the package's code.";
function projectRoot(cwd) {
  for (let dir = cwd; ; dir = dirname(dir)) {
    if (existsSync2(join2(dir, ".git"))) return dir;
    if (dirname(dir) === dir) return cwd;
  }
}
function packageManager(cwd, root) {
  for (let dir = cwd; ; dir = dirname(dir)) {
    if (existsSync2(join2(dir, "pnpm-lock.yaml"))) return "pnpm";
    if (existsSync2(join2(dir, "yarn.lock"))) return "yarn";
    if (existsSync2(join2(dir, "bun.lock")) || existsSync2(join2(dir, "bun.lockb"))) return "bun";
    if (existsSync2(join2(dir, "package-lock.json"))) return "npm";
    if (dir === root || dirname(dir) === dir) return "npm";
  }
}
function detectFramework(cwd, deps) {
  const has = (name) => name in deps;
  const first = (...files) => files.map((f) => join2(cwd, f)).find((f) => existsSync2(f));
  const loads = findLoader(cwd);
  const result = (kind, file) => ({ kind, file, loads });
  if (has("next")) {
    const app = first("src/app", "app");
    if (app)
      return result(
        "next-app",
        first("src/app/layout.tsx", "src/app/layout.jsx", "src/app/layout.js", "app/layout.tsx", "app/layout.jsx", "app/layout.js")
      );
    return result(
      "next-pages",
      first("src/pages/_app.tsx", "src/pages/_app.jsx", "src/pages/_app.js", "pages/_app.tsx", "pages/_app.jsx", "pages/_app.js")
    );
  }
  if (has("nuxt")) return result("nuxt", first("plugins/pilot.client.ts", "app/plugins/pilot.client.ts"));
  if (has("@sveltejs/kit")) return result("sveltekit", first("src/hooks.client.ts", "src/hooks.client.js"));
  if (has("astro")) return result("astro");
  if (has("@react-router/dev") || has("@remix-run/react")) return result("react-router", first("app/root.tsx", "app/root.jsx"));
  if (has("@angular/core")) return result("angular", first("src/main.ts"));
  if (has("gatsby")) return result("gatsby", first(...GATSBY_BROWSER));
  if (has("vite") || Object.keys(deps).some((d) => d.startsWith("@vitejs/"))) {
    const entry = viteEntry(cwd);
    if (entry) return result("vite", entry);
    if (existsSync2(join2(cwd, "index.html"))) {
      const config = ["vite.config.ts", "vite.config.mts", "vite.config.js", "vite.config.mjs"].map((f) => join2(cwd, f)).find((f) => existsSync2(f));
      return result("vite-html", config);
    }
    return result("vite");
  }
  if (has("@rsbuild/core")) return result("rsbuild", first(...JS_ENTRIES));
  if (has("parcel")) return result("parcel", parcelEntry(cwd));
  if (has("react-scripts") || has("webpack") || has("@vue/cli-service") || has("@rspack/core") || has("@rspack/cli")) {
    return result(
      "webpack",
      first("src/index.tsx", "src/index.ts", "src/index.jsx", "src/index.js", "src/main.tsx", "src/main.ts", "src/main.js")
    );
  }
  return { kind: "unknown", loads };
}
var GATSBY_BROWSER = ["gatsby-browser.tsx", "gatsby-browser.ts", "gatsby-browser.jsx", "gatsby-browser.js"];
var JS_ENTRIES = ["src/index.tsx", "src/index.ts", "src/index.jsx", "src/index.js", "src/main.tsx", "src/main.ts", "src/main.jsx", "src/main.js"];
function parcelEntry(cwd) {
  const source = readJson2(join2(cwd, "package.json"))?.source;
  const page = [...typeof source === "string" ? [source] : Array.isArray(source) ? source.filter((s) => typeof s === "string") : [], "index.html", "src/index.html"].map((f) => join2(cwd, f)).find((f) => f.endsWith(".html") && existsSync2(f));
  if (page) {
    for (const tag of readFileSync2(page, "utf8").match(/<script\b[^>]*>/gi) ?? []) {
      const src = /src=["']([^"'?#]+)/i.exec(tag)?.[1];
      const file = src && !/^[a-z]+:|^\/\//i.test(src) ? join2(src.startsWith("/") ? cwd : dirname(page), src) : void 0;
      if (file && existsSync2(file)) return file;
    }
  }
  if (typeof source === "string" && /\.[mc]?[jt]sx?$/.test(source) && existsSync2(join2(cwd, source))) return join2(cwd, source);
  return JS_ENTRIES.map((f) => join2(cwd, f)).find((f) => existsSync2(f));
}
function viteEntry(cwd) {
  const html = join2(cwd, "index.html");
  if (existsSync2(html)) {
    for (const tag of readFileSync2(html, "utf8").match(/<script\b[^>]*>/gi) ?? []) {
      if (!/type=["']module["']/i.test(tag)) continue;
      const src = /src=["']\/?([^"'?#]+)/i.exec(tag)?.[1];
      if (src && existsSync2(join2(cwd, src))) return join2(cwd, src);
    }
    return void 0;
  }
  return ["src/main.tsx", "src/main.ts", "src/main.jsx", "src/main.js", "src/index.tsx", "src/index.ts"].map((f) => join2(cwd, f)).find((f) => existsSync2(f));
}
var SOURCE_DIRS = ["src", "app", "pages", "plugins", "components", "lib"];
var SOURCE_FILE = /\.(m?[jt]sx?|vue|svelte|astro|html)$/;
var LOADS_PILOT = /["']usepilot(\/auto)?["']|node_modules\/usepilot\/dist\//;
function findLoader(cwd) {
  let budget = 3e3;
  const walk = (dir, depth) => {
    let names;
    try {
      names = readdirSync(dir);
    } catch {
      return void 0;
    }
    for (const name of names) {
      if (budget-- <= 0 || name === "node_modules" || name.startsWith(".")) continue;
      const path = join2(dir, name);
      if (SOURCE_FILE.test(name)) {
        if (LOADS_PILOT.test(readText2(path))) return path;
      } else if (depth > 0 && !name.includes(".")) {
        const found = walk(path, depth - 1);
        if (found) return found;
      }
    }
    return void 0;
  };
  for (const name of ["index.html", "vite.config.ts", "vite.config.mts", "vite.config.js", "vite.config.mjs", ...GATSBY_BROWSER]) {
    const file = join2(cwd, name);
    if (existsSync2(file) && LOADS_PILOT.test(readText2(file))) return file;
  }
  for (const dir of SOURCE_DIRS) {
    const found = walk(join2(cwd, dir), 6);
    if (found) return found;
  }
  return void 0;
}
function readText2(file) {
  try {
    return readFileSync2(file, "utf8");
  } catch {
    return "";
  }
}
function isWorkspaceRoot(cwd, pkg) {
  return !!pkg.workspaces || existsSync2(join2(cwd, "pnpm-workspace.yaml"));
}
function workspaceApps(cwd) {
  const found = [];
  for (const group of ["apps", "packages", "examples", "sites"]) {
    const dir = join2(cwd, group);
    if (!existsSync2(dir)) continue;
    for (const name of readdirSync(dir)) {
      const pkg = readJson2(join2(dir, name, "package.json"));
      if (pkg && detectFramework(join2(dir, name), { ...pkg.dependencies, ...pkg.devDependencies }).kind !== "unknown")
        found.push(`${group}/${name}`);
    }
  }
  return found;
}
function baseLoadStep(framework, cwd) {
  const at = (file, otherwise) => file ? `\`${relPath(cwd, file)}\`` : otherwise;
  const code = (lang, text) => `

   \`\`\`${lang}
${text.replace(/^(?=.)/gm, "   ")}
   \`\`\``;
  const intro = "**Load Pilot in the app, in development only** (it must never reach production), the way this project writes code.";
  switch (framework.kind) {
    case "vite":
      return `${intro} It's a Vite app: in its entry module, ${at(framework.file, 'the module its HTML page loads (`<script type="module" src=\u2026>`)')}, add:${code("ts", 'if (import.meta.env.DEV) import("usepilot/auto");')}`;
    case "vite-html":
      return `${intro} It's a Vite app whose pages load no module of their own (classic scripts only, which Vite doesn't process), and its HTML may be deployed as it is. So don't edit the HTML: inject Pilot from ${at(framework.file, "its Vite config (create `vite.config.js` if there's none)")}, only while Vite serves. Add this plugin to its \`plugins\` (keep any that are there):${code(
        "js",
        `{
  name: "pilot",
  apply: "serve", // development only: builds never get it
  transformIndexHtml: {
    order: "pre", // before Vite's own processing, so it resolves the package
    handler: () => [{ tag: "script", attrs: { type: "module" }, children: 'import("usepilot/auto");', injectTo: "body" }],
  },
}`
      )}

   It's added to every HTML page Vite serves.`;
    case "next-app":
      return `${intro} It's Next.js (App Router): add a client component, and render it in ${at(framework.file, "the root layout")}, inside \`<body>\`:${code(
        "tsx",
        `"use client";
import { useEffect } from "react";

export function Pilot() {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") import("usepilot/auto");
  }, []);
  return null;
}`
      )}`;
    case "next-pages":
      return `${intro} It's Next.js (Pages Router): in ${at(framework.file, "the custom App, `pages/_app` (create it if there's none)")}, in the App component:${code(
        "tsx",
        `useEffect(() => {
  if (process.env.NODE_ENV === "development") import("usepilot/auto");
}, []);`
      )}`;
    case "nuxt":
      return `${intro} It's Nuxt: add a client plugin, \`plugins/pilot.client.ts\` (\`app/plugins/\` in Nuxt 4's layout):${code(
        "ts",
        `export default defineNuxtPlugin(() => {
  if (import.meta.dev) import("usepilot/auto");
});`
      )}`;
    case "sveltekit":
      return `${intro} It's SvelteKit: in ${at(framework.file, "`src/hooks.client.ts`")} (create it if there's none), add:${code("ts", 'if (import.meta.env.DEV) import("usepilot/auto");')}`;
    case "astro":
      return `${intro} It's Astro: in the layout every page uses, add:${code("astro", '<script>\n  if (import.meta.env.DEV) import("usepilot/auto");\n</script>')}`;
    case "react-router":
      return `${intro} It's React Router (or Remix): in ${at(framework.file, "the root route module (`root.tsx` in the app folder)")}, in the root component:${code(
        "tsx",
        `useEffect(() => {
  if (import.meta.env.DEV) import("usepilot/auto");
}, []);`
      )}`;
    case "angular":
      return `${intro} It's Angular: in ${at(framework.file, "the file that bootstraps the app (`src/main.ts`)")}, after the bootstrap, add:${code("ts", 'if (typeof ngDevMode === "undefined" || ngDevMode) import("usepilot/auto");')}

   Use \`ngDevMode\`, not \`isDevMode()\`: Angular's production build sets \`ngDevMode\` to false and drops Pilot from the bundle, while \`isDevMode()\` is decided in the browser and leaves Pilot's files in the build.`;
    case "gatsby":
      return `${intro} It's Gatsby: in ${at(framework.file, "`gatsby-browser.js` at the app's root (create it if there's none)")}, in its \`onClientEntry\` (add the export if there's none, keep the others):${code(
        "js",
        `export const onClientEntry = () => {
  if (process.env.NODE_ENV === "development") import("usepilot/auto");
};`
      )}`;
    case "rsbuild":
      return `${intro} It's Rsbuild: in its entry module, ${at(framework.file, "the one `source.entry` in its config names (`src/index` by default)")}, add:${code("ts", 'if (import.meta.env.DEV) import("usepilot/auto");')}`;
    case "parcel":
      return `${intro} It's Parcel: in the script its HTML page loads, ${at(framework.file, "the `<script src>` of the page Parcel builds")}, add:${code("js", 'if (process.env.NODE_ENV === "development") import("usepilot/auto");')}`;
    case "webpack":
      return `${intro} It's webpack, or a tool built on it (Create React App, Vue CLI, Rspack): in the app's entry file, ${at(framework.file, "the one its bundler config starts from")}, add:${code("js", 'if (process.env.NODE_ENV === "development") import("usepilot/auto");')}`;
    default:
      return `${intro} With no bundler Pilot knows (a server-rendered site: PHP, Rails, Django, plain HTML), add it to the layout every page shares (Pilot works on every page), as one tag pointing at Pilot's file where the dev server serves it: \`<script type="module" src="\u2026/node_modules/usepilot/dist/pilot-auto.js"></script>\`. **It must never be output on a server, whatever a request says.** Print it only when both hold: Pilot's own file is on disk (\`node_modules/usepilot/dist/pilot-auto.js\`: a dev dependency, never on a server, as long as the deploy leaves \`node_modules\` out or installs without dev dependencies: check the project's deploy rules, and ask the user if you can't tell), and the project's own development setting says so (an environment variable like \`APP_ENV=local\`, or the local config file that isn't deployed; ask the user if there's none). Never decide from the request (the Host header, the client's IP): a proxy or a client can make them say anything. For example, in PHP:${code(
        "php",
        `<?php if (is_file(__DIR__ . '/node_modules/usepilot/dist/pilot-auto.js') && getenv('APP_ENV') === 'local') { ?>
  <script type="module" src="/node_modules/usepilot/dist/pilot-auto.js"></script>
<?php } ?>`
      )}
   With a bundler, import \`usepilot/auto\` from the browser code, only in development (\`import.meta.env.DEV\` with Vite, \`process.env.NODE_ENV === "development"\` with webpack). Either way Pilot itself won't run on a public address.`;
  }
}
function loaderCall(name) {
  return `import("usepilot").then((p) => p.mountPilot({ project: ${JSON.stringify(name)} }))`;
}
function loadStep(framework, cwd) {
  const name = projectName(cwd);
  const json = JSON.stringify(name);
  return baseLoadStep(framework, cwd).replaceAll('import("usepilot/auto")', loaderCall(name)).replaceAll(
    '<script type="module" src="/node_modules/usepilot/dist/pilot-auto.js"></script>',
    `<script type="module">import { mountPilot } from "/node_modules/usepilot/dist/pilot.js"; mountPilot({ project: ${json} });</script>`
  ).replaceAll(
    '`<script type="module" src="\u2026/node_modules/usepilot/dist/pilot-auto.js"></script>`',
    `\`<script type="module">import { mountPilot } from "\u2026/node_modules/usepilot/dist/pilot.js"; mountPilot({ project: ${json} });</script>\``
  ).replaceAll("import `usepilot/auto` from the browser code", `call \`${loaderCall(name)}\` from the browser code`) + `

   The \`project\` (${json}, this package's name) tells \`npx usepilot\` which pages are this project's: keep it as it is.`;
}
function namingStep(file, cwd) {
  const name = projectName(cwd);
  const text = readText2(file);
  if (new RegExp(`project:\\s*["'\`]${name.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}["'\`]`).test(text)) return null;
  return `**Name this project in Pilot's loader** (\`${relPath(cwd, file)}\`): \`npx usepilot\` runs only for pages that say which project they are. Replace \`import("usepilot/auto")\` with \`${loaderCall(name)}\` (keep its development-only check), or set \`project: ${JSON.stringify(name)}\` where it calls \`mountPilot\`.`;
}
var TAILNET_BRIDGE = "/api/pilot";
function tailnetStep(framework, cwd) {
  const code = (lang, text) => `

   \`\`\`${lang}
${text.replace(/^(?=.)/gm, "   ")}
   \`\`\``;
  const appDir = framework.kind === "next-app" ? framework.file ? dirname(framework.file) : ["src/app", "app"].map((d) => join2(cwd, d)).find((d) => existsSync2(d)) : void 0;
  const routeDir = appDir && join2(appDir, "api", "pilot", "[...path]");
  const passes = !!framework.loads && readText2(framework.loads).includes(TAILNET_BRIDGE);
  if (passes && (!routeDir || ["route.ts", "route.js"].some((f) => existsSync2(join2(routeDir, f)))))
    return { done: `Pilot works over a tailnet (\`bridge\` in \`${relPath(cwd, framework.loads)}\`).` };
  const bridge = `Where the app calls \`mountPilot\`, add \`bridge\` beside \`project\` (keep the development-only check):${code("ts", `bridge: location.hostname.endsWith(".ts.net") ? "${TAILNET_BRIDGE}" : undefined,`)}`;
  const route = routeDir ? `Add this route, \`${relPath(cwd, join2(routeDir, "route.ts"))}\` (\`route.js\`, without the types, in a JavaScript app):${code("ts", nextRoute())}

   On Next.js 14 or older, \`params\` isn't a promise: \`{ params }: { params: { path: string[] } }\`.` : `In the dev server (its config, a middleware, or a development-only route), serve \`${TAILNET_BRIDGE}/*\` in development only (never in a build or on a server), forwarding to Pilot at \`http://127.0.0.1:${DEFAULT_BRIDGE_PORT}/<the rest of the path>\`:
   - the request's method, query, body and \`content-type\`, with \`Origin\` set to the dev server's local address (\`http://localhost:<its port>\`): Pilot runs the agent for local pages only;
   - a 403 for any request whose \`Sec-Fetch-Site\` isn't \`same-origin\`, so no other site sends jobs through it;
   - the response streamed back as it comes, with its \`content-type\` and \`cache-control\` (\`/events\` is a stream of server-sent events).`;
  return {
    todo: `**Make Pilot work over a Tailscale tailnet** (the app opened from another device at its \`*.ts.net\` address): that device can't reach Pilot on this machine's 127.0.0.1, so the page goes through the dev server.

   a. ${bridge}

   b. ${route}`
  };
}
function nextRoute() {
  return `// Development only: a page opened over a Tailscale tailnet (*.ts.net) can't reach Pilot on this machine's
// 127.0.0.1, so Pilot's loader points it here (its \`bridge\`). Pilot runs the agent for local pages only, so
// requests go on as this dev server's local origin.
const BRIDGE = "http://127.0.0.1:${DEFAULT_BRIDGE_PORT}"; // Pilot's bridge: its port changes with Pilot's bridge version

async function forward(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  // Only this app's own pages: another site mustn't send jobs through here.
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });

  const { path } = await params;
  const headers = new Headers({ origin: \`http://localhost:\${process.env.PORT}\` });
  const type = request.headers.get("content-type");
  if (type) headers.set("content-type", type);
  const upstream = await fetch(\`\${BRIDGE}/\${path.map(encodeURIComponent).join("/")}\${new URL(request.url).search}\`, {
    method: request.method,
    headers,
    body: request.method === "POST" ? await request.arrayBuffer() : undefined,
    signal: request.signal,
  }).catch(() => null);
  if (!upstream) return new Response(null, { status: 502 });

  // The events stream passes through as it comes.
  const out = new Headers();
  for (const name of ["content-type", "cache-control"]) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

export { forward as GET, forward as POST };`;
}
function readJson2(file) {
  try {
    return JSON.parse(readFileSync2(file, "utf8"));
  } catch {
    return null;
  }
}
function runCommand(command2, args, cwd) {
  const result = spawnSync(command2, args, { cwd, stdio: ["ignore", "inherit", "inherit"], shell: process.platform === "win32" });
  return result.status === 0;
}

// src/update.ts
import { spawnSync as spawnSync2 } from "child_process";
import { existsSync as existsSync3, readdirSync as readdirSync2, readFileSync as readFileSync3 } from "fs";
import { homedir as homedir2 } from "os";
import { dirname as dirname2, join as join3 } from "path";
async function update(options = {}) {
  const cwd = options.cwd ?? process.cwd();
  const run2 = options.run ?? runCommand2;
  const home = options.home ?? homedir2();
  const pkg = readJson3(join3(cwd, "package.json"));
  const deps = { ...pkg?.dependencies, ...pkg?.devDependencies };
  if (!pkg || !deps.usepilot) {
    return `# Pilot isn't installed here

Run this in your app's folder, the one where Pilot was set up. To set Pilot up in this one, run \`npx ${PACKAGE_SPEC} init\` instead.
`;
  }
  const root = projectRoot(cwd);
  const before = installedVersion(cwd, root);
  const oldBridge = bridgeOf(cwd, root);
  const pm = packageManager(cwd, root);
  const args = installArgs(pm, PACKAGE_SPEC);
  const installed = run2(pm, args, cwd);
  const after = installed ? installedVersion(cwd, root) ?? VERSION : before;
  const removed = installed ? await removeOldSetup(root, home, options.platform ?? process.platform, run2) : [];
  if (!installed) {
    return `# Pilot: not updated

Installing the latest Pilot didn't work (the output is above). Run this in ${cwd}, then \`npx ${PACKAGE_SPEC} update\` again:

\`\`\`
${pm} ${args.join(" ")}
\`\`\`
`;
  }
  const framework = detectFramework(cwd, deps);
  const loader = framework.loads;
  const unnamed = loader ? !!namingStep(loader, cwd) : oldBridge !== null && oldBridge < 8;
  const devServer = devServerStep(framework, cwd, pkg);
  const bumped = !!before && !!after && olderThan(before, after);
  const changed = bumped || removed.length > 0 || unnamed;
  const initFor = [
    ...unnamed ? ["names this project in Pilot's loader, so Pilot knows the app's pages are this project's"] : [],
    ...devServer.todo ? ["sets Pilot to start with your dev server, so there's no `npx usepilot` to run"] : []
  ];
  const steps = [
    ...initFor.length ? [`Ask your agent to run \`npx ${PACKAGE_SPEC} init\` in the app's folder: it ${initFor.join(", and ")}.`] : [],
    "Restart your app's dev server, so the page loads the new Pilot.",
    ...devServer.done ? [] : ["Restart `npx usepilot` in the app's folder, if you run it (Ctrl+C, then run it again), so Pilot runs the new version."]
  ];
  if (oldBridge !== null && oldBridge !== BRIDGE_VERSION) {
    steps.push(
      `Update Pilot in your other projects too (\`npx ${PACKAGE_SPEC} update\` in each): this version can't share its connection with older ones.`
    );
  }
  const headline = bumped ? `# Pilot updated: ${before} \u2192 ${after}` : `# Pilot is up to date (${after ?? VERSION})`;
  const removedLine = removed.length ? `
Pilot's old chat setup is removed (${removed.map((r) => `\`${r}\``).join(", ")}): Pilot runs your agent itself now. Run \`npx usepilot\` in your app's folder, beside its dev server, instead of \`/pilot\` in a chat.
` : "";
  return `${headline}
${removedLine}
${changed ? `Next:
${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}
` : "Nothing else to do.\n"}
How to use Pilot, this version: \`npx usepilot guide\` (also in \`node_modules/usepilot/GUIDE.md\`).
`;
}
function bridgeOf(cwd, root) {
  for (let dir = cwd; ; dir = dirname2(dir)) {
    const folder = join3(dir, "node_modules", "usepilot", "cli");
    if (existsSync3(join3(folder, "index.js"))) {
      for (const name of readdirSync2(folder).filter((f) => f.endsWith(".js"))) {
        const match = /BRIDGE_VERSION = (\d+)/.exec(readFileSync3(join3(folder, name), "utf8"));
        if (match) return Number(match[1]);
      }
      return null;
    }
    if (dir === root || dirname2(dir) === dir) return null;
  }
}
function readJson3(file) {
  try {
    return JSON.parse(readFileSync3(file, "utf8"));
  } catch {
    return null;
  }
}
function runCommand2(command2, args, cwd) {
  const result = spawnSync2(command2, args, { cwd, stdio: ["ignore", "inherit", "inherit"], shell: process.platform === "win32" });
  return result.status === 0;
}

// src/index.ts
var HELP = `usepilot: design in your running app, your agents write the code

Usage: npx usepilot [command]

  (none)  Run Pilot for this project, in its folder, beside your dev server:
          it runs your coding agent's command-line tool for each job you send
          from the toolbar (Claude Code, Codex or Cursor, installed and signed
          in), and shows the jobs here. Ctrl+C stops it.
          --agent <claude|codex|cursor>: which agent (saved for the project)
          --url <address>: your app's address, when Pilot can't tell
  dev     Start your dev server with Pilot: usepilot dev -- <your dev command>
          (in package.json: "dev": "usepilot dev -- vite"). Pilot starts with it
          and stops with it, so there's no npx usepilot to run. Vite and Next.js
          have their own way (usepilot/vite, usepilot/next): init sets it up.
  init    Set Pilot up in this project: installs it, checks your agent's
          command-line tool, removes Pilot's old chat setup, and prints
          what's left (loading Pilot in the app). Ask your agent to run it.
          --agent <claude|codex|cursor>: the agent Pilot runs here
          --no-install: print the install command instead of running it
  update  Update Pilot in this project to the latest, and remove its old
          chat setup. Prints what's left (restart the app and npx usepilot).
          Run it in the app's folder.
  guide   Print Pilot's guide: how to do each thing in Pilot, for this
          version (also in node_modules/usepilot/GUIDE.md)
  help    Show this message
`;
var MCP_GONE = `Pilot no longer runs inside your agent's chat: it runs your agent itself.
Run \`npx ${PACKAGE_SPEC} update\` in your app's folder (it removes this old setup), then \`npx usepilot\` there, beside the dev server.
`;
var [command = "run"] = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !all[i - 1]?.match(/^--(agent|url)$/));
function flag(name) {
  const args = process.argv.slice(2);
  const i = args.findIndex((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (i < 0) return void 0;
  return args[i]?.includes("=") ? args[i].slice(args[i].indexOf("=") + 1) : args[i + 1];
}
function runAgentArg() {
  const value = flag("agent")?.toLowerCase().replace(/^claude-code$/, "claude");
  if (value === void 0) return void 0;
  if (isAgentKind(value)) return value;
  throw new RunnerError(`--agent takes one of: ${Object.keys(AGENTS).join(", ")}.`);
}
async function choose(question, options) {
  if (!process.stdin.isTTY) return 0;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    process.stdout.write(`${question}
${options.map((o, i) => `  ${i + 1}. ${o}`).join("\n")}
`);
    for (; ; ) {
      const n = Number((await rl.question("Number: ")).trim());
      if (Number.isInteger(n) && n >= 1 && n <= options.length) return n - 1;
    }
  } finally {
    rl.close();
  }
}
async function run() {
  const runner = await startRunner({ cwd: process.cwd(), agent: runAgentArg(), url: flag("url"), choose });
  let closing = false;
  const close = async () => {
    if (closing) process.exit(1);
    closing = true;
    process.stdout.write("Stopping Pilot\u2026\n");
    await runner.close();
    process.exit(0);
  };
  process.on("SIGINT", close);
  process.on("SIGTERM", close);
}
async function dev() {
  const args = process.argv.slice(process.argv.indexOf("dev") + 1);
  const commandLine = args[0] === "--" ? args.slice(1) : args;
  if (!commandLine.length) {
    process.stderr.write('usepilot dev runs your dev server with Pilot: usepilot dev -- <your dev command> (in package.json: "dev": "usepilot dev -- vite").\n');
    process.exitCode = 1;
    return;
  }
  const runner = startWithDevServer({ cwd: process.cwd() });
  const child = commandLine.length === 1 && /\s/.test(commandLine[0]) ? spawn(commandLine[0], { stdio: "inherit", shell: true }) : process.platform === "win32" ? spawn(commandLine.map((a) => /^[\w\-.:\\/=,@]+$/.test(a) ? a : `"${a.replace(/"/g, '""')}"`).join(" "), { stdio: "inherit", shell: true }) : spawn(commandLine[0], commandLine.slice(1), { stdio: "inherit" });
  process.on("SIGINT", () => {
  });
  process.on("SIGTERM", () => child.kill("SIGTERM"));
  child.on("error", (error) => {
    process.stderr.write(`usepilot dev: couldn't start ${commandLine[0]}: ${error.message}
`);
  });
  child.on("close", async (code, signal) => {
    await runner?.close();
    process.exit(code ?? (signal ? 1 : 0));
  });
}
switch (command) {
  case "run":
    try {
      await run();
    } catch (error) {
      process.stderr.write(error instanceof RunnerError ? `${error.message}
` : `usepilot: ${error.message}
`);
      process.exitCode = 1;
    }
    break;
  case "dev":
    await dev();
    break;
  case "help":
  case "--help":
  case "-h":
    process.stdout.write(HELP);
    break;
  case "guide":
    process.stdout.write(GUIDE_default);
    break;
  case "mcp":
    process.stderr.write(MCP_GONE);
    process.exitCode = 1;
    break;
  case "init":
    try {
      process.stdout.write(
        await init({
          install: !process.argv.includes("--no-install"),
          agent: flag("agent")
        })
      );
    } catch (error) {
      process.stderr.write(`usepilot init: ${error.message}
`);
      process.exitCode = 1;
    }
    break;
  case "update":
    try {
      process.stdout.write(await update());
    } catch (error) {
      process.stderr.write(`usepilot update: ${error.message}
`);
      process.exitCode = 1;
    }
    break;
  default:
    process.stderr.write(`Unknown command: ${command}

${HELP}`);
    process.exitCode = 1;
}
