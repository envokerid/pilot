# Benchmark

How long Pilot's jobs take, measured on the bench lab (`../pilot-lab-bench`, [development.md](development.md), *The bench lab*): each job one thing a designer does in Pilot, on a fixed element, with a fixed value, so the times compare across runs, agents and Pilot versions. Run each one 3 times, `npm run reset` in the lab between runs.

**The list lives here, not in the lab** (2026-11-24): in the lab, the agent found it while searching the project and read it for clues about what the designer wanted (two of the first comments read it, one twice), which no real project would make it do. The lab holds only the app, so its times are an app's.

**How to record a run:** the browser console prints `[Pilot] Job done in …s: waiting …, agent …, Pilot's check …` for each finished job; the terminal running Pilot prints the run's seconds and the reply's first line. Note also whether the result was right (the page shows the value, in the project's style) and whether a follow-up was needed.

## Edits (Select, change, Send)

| # | Page | Element | Change | What it exercises |
| --- | --- | --- | --- | --- |
| E1 | `/` | Hero title, "Gear that goes the long way round." | font-size 48px → 60px | One Tailwind class with a step in the scale (`text-5xl` → `text-6xl`) |
| E2 | `/` | Header nav (Shop · Journal · Account) | gap 24px → 32px | A one-off component (`Header`), `gap-6` → `gap-8` |
| E3 | `/` | First feature's icon box (truck icon) | border-radius 12px → 16px | A component used 3 times: the agent should ask "only this or all?" |
| E4 | `/` | First product card's text area ("Ridgeline 45L Pack") | padding 16px → 20px | A shared component (`ProductCard`, 8 on the page): asks too |
| E5 | `/` | Newsletter box ("Trail notes, once a month") | padding-top and padding-bottom 56px → 72px | A CSS module (`Newsletter.module.css`), not Tailwind |
| E6 | `/journal` | First article title | font-size 20px → 24px, color → `--color-brand-900` | A CSS module, two changes, a token |
| E7 | `/account` | First stat value ("12") | font-size 30px → 36px, font-weight 700 → 600 | Two changes on a shared component (`StatCard`, 4 on the page) |
| E8 | `/` | Hero paragraph | text → "Packs, shelters and layers for weeks outside, repaired for life." | A text edit |
| E9 | `/shop` | Product grid | grid-template-columns 3 → 2, width chip below 1024px | A change for some widths only (a media query) |
| E10 | `/` | Hero title, then Hero paragraph, then the primary button, sent once | font-size 60px; color `--color-ink-700`; padding-left/right 24px → 32px | Three elements in one job |

## Comments (Comment, write, Enter)

| # | Page | Element | Comment | What it exercises |
| --- | --- | --- | --- | --- |
| C1 | `/` | Footer's "Help" column | "Make these links a bit lighter and give them more room between each other" | An open ask: the agent picks values |
| C2 | `/` | Newsletter's Subscribe button | "Use the brand green here, with white text" | A CSS module and a token |
| C3 | `/account` | The "Shipped" status pill | "Shipped should look like a warning, not like info" | A component with a lookup of tones (`StatusBadge`) |
| C4 | `/product/ridge-45` | "Add to cart" button | "Can this be the same height as the quantity stepper?" | A question about two elements; may answer without a change |
| C5 | C1's thread | The same footer column | "A little less, it's too faint now" | A follow-up comment: resumes the thread's session |

## Tasks (Comment, `/` action)

| # | Page | Element | Action | What it exercises |
| --- | --- | --- | --- | --- |
| T1 | `/` | Hero section | `/responsive` | An advanced task, and Pilot's width check after it |
| T2 | `/` | First product card | `/props` | Reading a component's props (`ProductCard`: `compact`) |
| T3 | `/account` | Orders table | `/break` | Stress-testing with odd content, then putting it back |

## Structure (Comment: add, duplicate, remove, move)

Changes to the page's elements, which Pilot doesn't make itself: they go through a comment ([page.md](page.md), *DOM tree*). Measured on the sandbox (`../pilot-lab-sandbox`, [development.md](development.md), *The sandbox*), since the bench lab wasn't on disk on 2026-12-02; reset it (`npm run reset`) before a run, on a copy if it holds someone's changes. Every one of these is a list rendered from an array (`.map`), the common case in a React app.

| # | Element | Comment | What it exercises |
| --- | --- | --- | --- |
| S1 | Pricing, Starter's "Basic roadmap" item | "Add 2 more items to this list" | Adding, the content left to the agent |
| S2 | Signup, "Invite your whole team" item | "Add 'Cancel anytime' at the end of this list" | Adding, the content given |
| S3 | Features, the "Fast by default" card | "Duplicate this card" | Duplicating a component instance |
| S4 | Footer, the Product column's "Releases" link | "Remove this link" | Removing |
| S5 | FAQ, "Is my data secure?" | "Move this question to the top" | Reordering |
| S6 | Header nav, "Pricing" | "Add a 'Blog' link after this one" | Adding at a place, the content given |

**The floor:** the agent answering "OK" with no work takes about 4.5s from its command to its answer (Claude Code 2.1.329, 2026-12-02: its own count 2.4–2.6s, 0.8–0.9s of them the model; the rest its process starting). Every job pays it, structural or not.

**Warm starts, measured by the runner** (2026-12-02, [handoff.md](handoff.md), *Agent runs*): S1–S6 run by `runJob()` itself, from a script, with a stand-in for the hub (no page, so no waiting or check): the times are from the job taken to its done reported. Each job comes 6s after the last one ended (the designer writing it), on a reset copy of the sandbox, the same prompt Pilot gives. Before: 0.21.0's runner (each run started with its job, over when its process ended). After: the agent's next run started ahead (Claude Code), or joining the agent's server (Codex), and a run over at the agent's last event (every agent). The six jobs' times are in the Agent column, in order.

## Bursts (several jobs at once)

A designer reviewing a page writes comment after comment without waiting for replies. The runner runs at most 5 jobs at once (`SLOTS` in [run.ts](../packages/cli/src/run.ts); 3 when B1 was first measured, raised after it); a burst shows whether the rest wait for a slot ("waiting for an agent" in each job's console line), and whether jobs at once run slower than alone.

| # | Page | What to send, as fast as you can type it | What it exercises |
| --- | --- | --- | --- |
| B1 | `/` | Six comments on six elements: the hero title "make this a bit bolder"; the hero's "Shop the collection" button "less round corners"; the "Shop by category" tile grid "3 columns below 1024px, 2 below 640px"; the testimonials grid "stack these on small screens"; the newsletter's Subscribe button "brand green, white text"; the footer's "Help" column "lighter links" | Six jobs for three slots, two of them long (responsive): how long the others wait |

Record each job's waiting, agent and total time, and the order they finished in.

## Results

One row per run. Times in seconds, from the console line; "steps" from the agent's output when the runner logs them.

| Date | Pilot | Agent | Job | Run | Waiting | Agent | Check | Total | Right? | Follow-up? | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11-24 | checkout (bridge 8) | Cursor 2026.11.22 | E1 | 1 | 0 | 13.9 | 0 | 13.9 | Yes (`text-5xl` → `text-6xl`) | No | First job of the runner: a new session, the guidelines in full |
| 2026-11-24 | checkout (bridge 8) | Cursor 2025.09.12 | E1 | – | – | – | – | – | Failed | – | This Cursor CLI predates `--trust` and `--sandbox`: the run exits at once, "printed nothing" |
| 2026-11-24 | checkout (bridge 8) | Cursor 2026.11.22, Auto | B1 | 1 | 0 / 0 / 0 / 0 / 10.7 / 9.6 | 13.4 / 26.5 / 17.2 / 28.3 / 15.7 / 48.2 | 0 | 80.7 (last done, from the first send) | 5 done, 1 asked (Button's radius, shared) | No | Six comments sent within 23s (title, button, tile grid, testimonials, Subscribe, footer links). The two sent once 3 ran waited about 10s each for a slot. Rounds per job 2–5, none refused; agent time per round 3–16s with no pattern from running 3 at once (the slowest, 48s in 3 rounds, ran mostly beside one other job) |
| 2026-12-02 | 0.21.0 (5bb1ef5) | Claude Code 2.1.329 | S1 | 1 | 0 | 8.5 | 0 | 8.5 | Yes (2 items in Starter's `features`) | No | Sandbox. The agent picked the items' words |
| 2026-12-02 | 0.21.0 (5bb1ef5) | Claude Code 2.1.329 | S2 | 1 | 0 | 5.9 | 0 | 5.9 | Yes (last in the array) | No | Sandbox |
| 2026-12-02 | 0.21.0 (5bb1ef5) | Claude Code 2.1.329 | S3 | 1 | 0 | 11.6 | 0 | 11.6 | Yes (a copy after the original; the `key` made unique by index) | No | Sandbox. The reply says the grid now has one card alone on its last row |
| 2026-12-02 | 0.21.0 (5bb1ef5) | Claude Code 2.1.329 | S4 | 1 | 0 | 6.8 | 0 | 6.8 | Yes | No | Sandbox |
| 2026-12-02 | 0.21.0 (5bb1ef5) | Claude Code 2.1.329 | S5 | 1 | 0 | 11.1 | 0 | 11.1 | Yes (moved in the array) | No | Sandbox. The reply notes the FAQ opens its first item, now this one |
| 2026-12-02 | 0.21.0 (5bb1ef5) | Claude Code 2.1.329 | S6 | 1 | 0 | 7.9 | 0 | 7.9 | Yes (`#blog`) | No | Sandbox. The reply says there's no Blog section for the link yet |
| 2026-12-02 | 0.21.0 + structural comments | Claude Code 2.1.329 | S1 | 2 | 0 | 6.8 | 0 | 6.8 | Yes | No | Sandbox. The prompt's structural point ([handoff.md](handoff.md), *Structural comments*): the reply says it wrote the items' words itself, as asked |
| 2026-12-02 | 0.21.0 + structural comments | Claude Code 2.1.329 | S2 | 2 | 0 | 7.0 | 0 | 7.0 | Yes | No | Sandbox |
| 2026-12-02 | 0.21.0 + structural comments | Claude Code 2.1.329 | S3 | 2 | 0 | 14.2 | 0 | 14.2 | Yes (the same change as run 1) | No | Sandbox |
| 2026-12-02 | 0.21.0 + structural comments | Claude Code 2.1.329 | S4 | 2 | 0 | 7.1 | 0 | 7.1 | Yes | No | Sandbox |
| 2026-12-02 | 0.21.0 + structural comments | Claude Code 2.1.329 | S5 | 2 | 0 | 9.7 | 0 | 9.7 | Yes | No | Sandbox |
| 2026-12-02 | 0.21.0 + structural comments | Claude Code 2.1.329 | S6 | 2 | 0 | 7.0 | 0 | 7.0 | Yes | No | Sandbox. S1–S6 took 51.8s in all, as without the structural point: on this page they were already at the agent's floor (4.5s) plus reading and editing one file |
| 2026-12-02 | 0.21.0 (5bb1ef5), runner | Claude Code 2.1.329 | S1–S6 | 1 | – | 8.8 / 7.7 / 10.5 / 8.1 / 10.2 / 12.9 | – | 58.2 | Yes, all six | No | Sandbox copy, before warm starts |
| 2026-12-02 | 0.21.0 (5bb1ef5), runner | Claude Code 2.1.329 | S1–S6 | 2 | – | 9.1 / 7.6 / 10.6 / 10.1 / 11.0 / 7.5 | – | 55.9 | Yes, all six | No | Sandbox copy, before |
| 2026-12-02 | 0.21.0 + warm starts, runner | Claude Code 2.1.329 | S1–S6 | 1 | – | 6.6 / 6.0 / 9.5 / 5.7 / 8.7 / 5.5 | – | 42.0 | Yes, all six | No | Sandbox copy. Each run in a process started before its job |
| 2026-12-02 | 0.21.0 + warm starts, runner | Claude Code 2.1.329 | S1–S6 | 2 | – | 7.9 / 5.2 / 9.6 / 5.4 / 8.5 / 5.3 | – | 41.9 | Yes, all six | No | Sandbox copy |
| 2026-12-02 | 0.21.0 + warm starts, runner | Claude Code 2.1.329 | S1–S6 | 3 | – | 6.0 / 5.4 / 8.8 / 5.7 / 7.8 / 6.0 | – | 39.7 | Yes, all six | No | Sandbox copy. 41.2s on average against 57.0s before: about 2.6s less per job. The same thing alone (an "OK" prompt, 6 each): 0.8–1.0s from the prompt to its answer, against 2.6–3.7s to the process's end before |
| 2026-12-02 | 0.21.0 (5bb1ef5), runner | Cursor 2026.12.01 | S1–S6 | 1 | – | 20.2 / 9.8 / 14.3 / 8.5 / 17.8 / 9.1 | – | 79.7 | Yes, all six | No | Sandbox copy, before |
| 2026-12-02 | 0.21.0 + warm starts, runner | Cursor 2026.12.01 | S1–S6 | 1 | – | 9.4 / 8.4 / 18.7 / 9.0 / 9.5 / 7.4 | – | 62.4 | Yes, all six | No | Sandbox copy. Not started ahead (it gains nothing); only over at its `result`, 0.2s sooner: the difference is its runs' spread |
| 2026-12-02 | 0.21.0 (5bb1ef5), runner | Codex 0.173.0 | S1–S6 | 1 | – | 24.0 / 10.1 / 11.9 / 13.6 / 18.6 / 21.0 | – | 99.2 | 5 of 6 (S3 unchanged, with no reply) | No | Sandbox copy, before. S3: no edit and no notes (a question, probably: this run didn't record them) |
| 2026-12-02 | 0.21.0 + warm starts, runner | Codex 0.173.0 | S1–S6 | 1 | – | 16.6 / 7.2 / 16.1 / 11.8 / 14.6 / 21.2 | – | 87.5 | Yes, all six | No | Sandbox copy. Not started ahead; over at `turn.completed`, about 1.1s sooner: the rest is its runs' spread |
| 2026-12-02 | 0.21.0 + warm starts, runner | Codex 0.173.0 | S1–S6 | 2 | – | 19.1 / 7.8 / 28.2 / 14.1 / 16.6 / 23.0 | – | 108.8 | Yes, all six | No | Sandbox copy, cold (`codex exec`), a second round for the app server's comparison |
| 2026-12-02 | 0.21.0 + Codex's app server, script | Codex 0.173.0 | S1–S6 | 1 | – | 11.8 / 8.1 / 9.4 / 13.8 / 16.8 / 23.2 | – | 83.1 | 4 of 6 (S1 asked which items, S3 asked "every card or this one?") | No | Sandbox copy. Runs joining an app server the script started (`exec --remote`), before the runner did |
| 2026-12-02 | 0.21.0 + Codex's app server, script | Codex 0.173.0 | S1–S6 | 2 | – | 28.2 / 6.5 / 9.7 / 13.4 / 15.3 / 18.8 | – | 91.9 | 5 of 6 (S3 asked) | No | Sandbox copy |
| 2026-12-02 | 0.21.0 + Codex's app server, runner | Codex 0.173.0 | S1–S6 | 1 | – | 15.1 / 6.6 / 18.0 / 14.1 / 16.5 / 12.1 | – | 82.4 | Yes, all six | No | Sandbox copy. The runner's own server (WarmServer) |
| 2026-12-02 | 0.21.0 + Codex's app server, runner | Codex 0.173.0 | S1–S6 | 2 | – | 15.1 / 6.6 / 12.4 / 11.9 / 11.9 / 13.4 | – | 71.3 | 5 of 6 (S3 asked) | No | Sandbox copy. Through the server, 82.2s on average (4 rounds) against 98.5s cold (3): about 2.7s less per job, more than its "OK" (2.5–3.3s to `turn.completed`, against 3.9–5.0s cold), with Codex's spread. A question for S3 happens cold too |
