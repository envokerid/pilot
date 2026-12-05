import { createRequire as __pilotRequire } from "node:module"; const require = __pilotRequire(import.meta.url);

// ../protocol/src/bridge.ts
var BRIDGE_VERSION = 10;
var DEFAULT_BRIDGE_PORT = 4747 + BRIDGE_VERSION;
var FORK_REPO = "envokerid/pilot";
var PACKAGE_SPEC = `usepilot@github:${FORK_REPO}#npm`;
var SKILL_NAME = /^[A-Za-z0-9][\w.:-]{0,63}$/;
var MAX_CHOICES = 4;
function conditionResultsOf(value) {
  if (!Array.isArray(value)) return void 0;
  const text = (v, max) => typeof v === "string" && v.trim() && !/[{}<>]/.test(v) ? v.trim().slice(0, max) : void 0;
  const out = [];
  for (const item of value.slice(0, 50)) {
    const c = item;
    const element = Number.isInteger(c?.element) && c?.element >= 1 && c?.element <= 1e3 ? c?.element : void 0;
    const words = text(c?.words, 300);
    if (!element || !words) continue;
    const selector = text(c?.selector, 300);
    const result = {
      element,
      words,
      ...text(c?.label, 40) ? { label: text(c?.label, 40) } : {},
      ...selector?.includes("&") ? { selector } : {},
      ...text(c?.media, 200) ? { media: text(c?.media, 200) } : {},
      ...text(c?.container, 200) ? { container: text(c?.container, 200) } : {}
    };
    if (result.label || result.selector || result.media || result.container) out.push(result);
  }
  return out.length ? out : void 0;
}
function questionOf(value) {
  const q = value;
  if (typeof q?.text !== "string" || !q.text.trim()) return void 0;
  const choices = (Array.isArray(q.choices) ? q.choices : []).filter((c) => typeof c === "string").map((c) => c.trim().slice(0, 60)).filter(Boolean).slice(0, MAX_CHOICES);
  const element = Number.isInteger(q.element) && q.element >= 1 && q.element <= 1e3 ? q.element : void 0;
  return { text: q.text.trim().slice(0, 500), ...choices.length ? { choices } : {}, ...element ? { element } : {} };
}
function sessionOf(value) {
  const s = value;
  if (typeof s?.agent !== "string" || !/^[a-z]{1,20}$/.test(s.agent)) return void 0;
  if (typeof s.id !== "string" || !/^[A-Za-z0-9][A-Za-z0-9-]{7,99}$/.test(s.id)) return void 0;
  return { agent: s.agent, id: s.id };
}
function allowOf(value) {
  if (typeof value !== "string") return void 0;
  const text = value.replace(/\s+/g, " ").trim();
  return text ? text.slice(0, 500) : void 0;
}
function jobErrorOf(value) {
  const e = value;
  if (typeof e?.title !== "string" || !e.title.trim()) return void 0;
  return { title: e.title.trim().slice(0, 200), detail: typeof e.detail === "string" ? e.detail.trim().slice(0, 1e3) : "" };
}
var SETUP_STATES = ["not-installed", "not-signed-in", "signing-in"];
function setupOf(value) {
  const s = value;
  if (!s || !SETUP_STATES.includes(s.state) || typeof s.command !== "string") return void 0;
  const text = (v, max) => typeof v === "string" && v.trim() ? v.trim().slice(0, max) : void 0;
  const agent = text(s.agent, 60);
  const url = text(s.url, 2e3);
  const error = text(s.error, 500);
  return {
    state: s.state,
    command: s.command.trim().slice(0, 500),
    ...agent ? { agent } : {},
    ...s.canSignIn === true ? { canSignIn: true } : {},
    ...url && /^https:\/\/[^\s"'<>]+$/.test(url) ? { url } : {},
    ...error ? { error } : {}
  };
}
var MAX_PROPS = 20;
function propsOf(value) {
  if (!Array.isArray(value)) return void 0;
  const scalar = (v) => typeof v === "string" || typeof v === "number" || typeof v === "boolean";
  const props = value.flatMap((p) => {
    const name = typeof p?.name === "string" ? p.name.trim().slice(0, 60) : "";
    const type = ["options", "boolean", "text", "number"].includes(p?.type) ? p.type : null;
    if (!name || !type) return [];
    const options = Array.isArray(p.options) ? [...new Set(p.options.filter(scalar).map(String))].slice(0, 30) : [];
    if (type === "options" && !options.length) return [];
    return [
      {
        name,
        type,
        ...type === "options" ? { options } : {},
        ...scalar(p.default) ? { default: p.default } : {},
        ...typeof p.description === "string" && p.description.trim() ? { description: p.description.trim().slice(0, 120) } : {}
      }
    ];
  });
  return props.length ? props.slice(0, MAX_PROPS) : void 0;
}
function projectNameOf(value) {
  return typeof value === "string" && /^[\w@./-]{1,120}$/.test(value.trim()) ? value.trim() : void 0;
}
function originOf(url) {
  try {
    const u = new URL(url.includes("://") ? url : `http://${url}`);
    return u.protocol === "http:" || u.protocol === "https:" ? u.origin : null;
  } catch {
    return null;
  }
}
function isLocalHost(hostname) {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (!h) return false;
  if (h === "localhost" || h === "0.0.0.0" || h === "::1" || h === "::") return true;
  if (/\.(localhost|local|test|internal|lan|home\.arpa|ts\.net)$/.test(h)) return true;
  const v4 = /^(\d{1,3})\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/.exec(h);
  if (v4) {
    const [a, b] = [Number(v4[1]), Number(v4[2])];
    return a === 127 || a === 10 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 || a === 169 && b === 254;
  }
  if (h.includes(":")) return /^f[cd][0-9a-f]{2}:/.test(h) || /^fe[89ab][0-9a-f]:/.test(h);
  return !h.includes(".");
}
function originKey(origin) {
  return origin.replace(/^(https?:\/\/)(?:127\.0\.0\.1|\[::1\])(?=[:/]|$)/, "$1localhost").replace(/\/$/, "");
}

// ../protocol/src/types.ts
function mentionText(reference) {
  return reference.kind === "token" ? reference.name : `@${reference.name}`;
}
var ATTACHMENT_TYPES = {
  png: "image/png",
  jpg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  pdf: "application/pdf",
  txt: "text/plain",
  md: "text/markdown",
  csv: "text/csv",
  json: "application/json"
};
var ATTACHMENT_ID = /^[a-f0-9]{64}\.(png|jpg|gif|webp|pdf|txt|md|csv|json)$/;
function attachmentKind(name) {
  const ext = name.split(".").pop()?.toLowerCase();
  return ext === "pdf" ? "pdf" : ext === "png" || ext === "jpg" || ext === "jpeg" || ext === "gif" || ext === "webp" ? "image" : "text";
}
var BY_EXTENSION = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  pdf: "application/pdf",
  txt: "text/plain",
  log: "text/plain",
  text: "text/plain",
  md: "text/markdown",
  markdown: "text/markdown",
  csv: "text/csv",
  json: "application/json"
};
var ATTACHMENT_ACCEPT = [...new Set(Object.values(ATTACHMENT_TYPES))].join(",") + "," + Object.keys(BY_EXTENSION).map((e) => `.${e}`).join(",");
function requestTargets(request) {
  return [request.target, ...request.others ?? []];
}

// ../protocol/src/format.ts
function formatPrompt(changeSet, options = {}) {
  if (changeSet.request?.kind === "responsive") return formatResponsive(changeSet, changeSet.request);
  if (changeSet.request?.kind === "break-and-fix") return formatBreakFix(changeSet, changeSet.request);
  if (changeSet.request?.kind === "accessible") return formatAccessible(changeSet, changeSet.request);
  if (changeSet.request?.kind === "comment") return formatComment(changeSet, changeSet.request);
  if (changeSet.request?.kind === "props") return formatProps(changeSet, changeSet.request);
  const { page, edits, note } = changeSet;
  const lines = [
    "# Pilot design edits",
    "",
    "A designer adjusted the UI below in the browser with Pilot. Apply these changes to the source code.",
    "",
    ...options.guidelinesKnown ? ["Guidelines: the same as for the earlier edits in this session (design intent, the project's own conventions, no builds or browser)."] : ["Guidelines:", ...editGuidelines()],
    "",
    `Page: ${page.url} (${page.title || "untitled"}) at ${page.viewport.width}x${page.viewport.height}`
  ];
  if (note?.trim()) {
    lines.push("", `Designer note: ${note.trim()}`);
  }
  edits.forEach((edit, index) => {
    lines.push("", ...formatEdit(edit, index + 1));
  });
  lines.push(...fileTokenLines(changeSet.fileTokens));
  return `${lines.join("\n")}
`;
}
function fileTokenLines(tokens) {
  if (!tokens?.length) return [];
  return [
    "",
    "## The project's tokens in these values",
    "",
    "Some values use tokens from the project's files, which Pilot previewed as CSS variables of its own: they're not in the code. Write each the way the project uses that token (its utility, its variable, its theme), never the `var(--\u2026)` itself:",
    "",
    ...tokens.map((t) => `- \`var(${t.variable})\` is \`${t.name}\` in \`${t.file}${t.line ? `:${t.line}` : ""}\` (\`${t.value}\`)`)
  ];
}
function advancedTask() {
  return "**An advanced task: it needs judgment more than speed.** If you can hand work to a more capable model than the one you run on (a subagent, or another model your agent offers), do: give it this whole prompt, have it make the changes, and report back with what it did.";
}
var DESIGN_INTENT = "**These are design instructions, not code**: the designer's intent, shown as plain CSS values. Use your judgment and write production code the way this project already styles things, whatever it uses (Tailwind, CSS or Sass modules, StyleX, vanilla-extract, Panda, styled-components, Emotion, a component library's props\u2026). First look at how each element's component is styled, and follow that: its tokens and scale, its variants and props, and the rule that already styles it rather than a new override.";
var PRODUCTION_CODE = "No inline styles, no new `!important` (keep the ones the project has), no hard-coded values where a token or utility fits.";
var SHARED_CHOICES = {
  all: {
    label: "All of them",
    means: "every one gets it: change the component (or the shared code) itself, taking out what you added for this one alone. Copies with no component (plain HTML, repeated by hand): every look-alike on this page, not other pages."
  },
  one: {
    label: "Only this",
    means: "only this one keeps it, changed where this instance is used, with what the component already accepts: classes passed through its `className` (merged the way the project does, `cn`, `twMerge`), or one of its props. If it accepts neither, add the smallest pass-through (accept a `className`), not a variant. Never inline styles. If it's so already, there's nothing more to change."
  },
  variant: {
    label: "New variant",
    means: "add a named option to the component, the way it defines its variants (a `cva` variant, a `variant` or `size` prop, a modifier class), named for its purpose, and use it here in place of the one-off change. Say its name in your notes."
  }
};
function sharedChoiceMeaning(answer) {
  const said = answer.trim().toLowerCase();
  const choice = Object.values(SHARED_CHOICES).find((c) => c.label.toLowerCase() === said);
  return choice ? `**${choice.label}**: ${choice.means}` : null;
}
function sharedCode() {
  return [
    `**Look-alikes left out:** an element's "Look-alikes" line counts the elements like it that this job leaves out (other instances of its component, or the same part of other copies). The designer changed only some copies: change only those, then ask whether the others get it too. Only those: in a component, where this instance is used (what "${SHARED_CHOICES.one.label}" below says); copies written out one by one (plain HTML), this copy's own markup and classes, not a class or rule the others share; in a loop over data, this item alone. Then ask in one short sentence, the component's name (or what the copies are: the tags, the cards) in **bold**, with three choices, your suggestion first: "${SHARED_CHOICES.all.label}", "${SHARED_CHOICES.one.label}", "${SHARED_CHOICES.variant.label}" (as the question in your reply's \`pilot\` block), saying what you did: "only this one" for a comment or a task, "only the ones you changed" for their edits ("Changed only this one: every **FeatureCard** too?"). Ask it in both cases: copies that share code, and copies repeated by hand. Their answer comes back to you as this job. You can ask once per job: when it changes some copies of several components (or several parts that repeat), ask one question naming each in **bold** ("Changed only the ones you changed: every **PlanCard** and **FeatureCard** too?"), and apply the answer to each.`,
    ...Object.values(SHARED_CHOICES).map((c) => `**${c.label}**: ${c.means}`),
    `Don't ask when the designer already said (in the comment or note: "only here", "every card", "as a variant"): do what they said.`,
    `**Every copy in the job:** an element's "Every instance" line means the designer picked every instance of its component on the page together (with Pilot's Select similar, or one by one): they mean the component. Change the component itself, in its own file, so the change reaches wherever it's used, other pages included: not each instance where it's used, not a new variant, and don't ask. An "Every copy" line (no component: copies Pilot matched by the page's structure, plain HTML) means every one on this page only: change them here; if the only way is code other pages share too (a class in a global stylesheet, a partial or include), ask first, with the three choices above, before changing it there.`
  ].join(" ");
}
var UNCLEAR_ASK = '**Unclear, or already done:** if the comment could mean more than one thing ("make this square": square corners, or a 1:1 shape?), or the element already seems to be what it asks, don\'t search for what the designer meant and don\'t guess: leave that part, and ask them in your notes, in one short sentence naming the options ("Square corners, or a 1:1 shape?"). Their answer comes back as their next comment in this thread. (Your notes, not the `pilot` block: that one is for the shared-code question below.) What they meant is in the comment, the elements above and the code, nowhere else: not in git history, other agent sessions or the web.';
var COMMENT_WINS = `**The comment was written after these edits, so it wins:** where it asks for something else for the same property (an edit sets a margin, the comment says "10\xD7 the spacing"), do what the comment asks for that property and say so in your notes. Pilot's check may then find the edit's value missing and send it back once: keep what the comment asked.`;
function editGuidelines() {
  return [
    `- ${DESIGN_INTENT}`,
    `- ${PRODUCTION_CODE} Prefer an existing token or utility when it matches the value (or is within a pixel or two): utility classes take the closest one in the project's scale or theme (\`padding-top: 24px\` \u2192 \`pt-6\`), arbitrary values only when nothing fits. Mention any value you had to approximate.`,
    "- Find each element by its selector, DOM path and text, then the component that renders it. Change only the listed elements.",
    `- ${sharedCode()}`,
    "- A removed property means the element shouldn't declare it at all: not `0` or `none`, the declaration gone.",
    "- No screenshots, builds or tests for these edits: hot reload shows them, and Pilot checks the page itself.",
    `- Widths are viewport widths in CSS px, both ends included. Use this project's breakpoints when one matches (or is within a few pixels), else a custom media query, and say which. "Base" is the element's base value: change it where it's declared without a media query or a state (its From and source above), and keep the project's media queries, states and conditions for that property as they are: they still win where they apply, as they did before. A change for some widths or a state builds on them too: change the project's own rule for that breakpoint or state where it has one, else add one in its usual form (its breakpoints' order: a larger "from" width still wins above it), and keep the others. Build on what's there; don't flatten it.`,
    "- A Text change is the element's copy (all of its text, or the part between its child elements): replace the old text with the new one where it comes from (the markup, a prop, a translation file, a CMS fixture), the rest of the element as it is. If the same text is used elsewhere, change only this element's, unless the designer's note says otherwise.",
    "- A State is the element state the change is for, all of them together (\"hover, active\": hovered and pressed). Use the project's own form: Tailwind's variants (`hover:`, `focus-visible:`, `hover:active:`), `:hover` and the like in CSS. Without a state, the change is for the element as it is (any state).",
    "- `dark` and `light` in States: the change is only for that color scheme, the rest of the time as it is. Use the project's own dark mode, whichever it is (Tailwind's `dark:`, `@media (prefers-color-scheme: dark)`, a `.dark` class or a `data-theme` attribute on the root): change its rule for that mode where it has one, else add one in that form. Light-only styles take the project's `light:` variant if it has one, else the same mechanism for light (`@media (prefers-color-scheme: light)`, or what isn't dark: `:not(.dark)`); say which.",
    "- `before`, `after` and `placeholder` in States: the change is for that pseudo-element, not the element itself (`::before`, Tailwind's `before:`), together with any other state (\"hover, before\": its `::before` while hovered). A `::before` or `::after` only shows with a `content`: keep the one it has, and add `content: ''` (Tailwind's `before:content-['']`) if it has none."
  ];
}
var PROJECT_CODE = `**Write production code in the project's own styling system**, whatever it uses (Tailwind, CSS or Sass modules, StyleX, styled-components\u2026), following how this element's component is styled: its tokens and scale, the rule that already styles it. ${PRODUCTION_CODE}`;
var ACTION_ASKED = {
  responsive: "asked you to make it responsive",
  "break-and-fix": "asked you to break and fix it",
  accessible: "asked you to make it accessible",
  props: "asked for the component's props"
};
function propValue(value) {
  return value === void 0 ? "*not set*" : `\`${typeof value === "string" ? JSON.stringify(value) : String(value)}\``;
}
function formatProps(changeSet, request) {
  const { page, note } = changeSet;
  const current = Object.entries(request.current);
  const lines = [
    "# Pilot: props",
    "",
    `A designer selected an instance of the \`${request.component}\` component in the browser with Pilot, to change it through its props from a list. Read the component's code and list its props for them. **Don't change any code.**`,
    "",
    `Page: ${page.url} (${page.title || "untitled"}), seen at ${page.viewport.width}x${page.viewport.height}`,
    "",
    ...elementsSection(request),
    ...request.usedIn ? [`- This instance is written in: \`${request.usedIn}\``] : [],
    "",
    "## Its props now (read from the page)",
    "",
    ...current.length ? current.map(([name, value]) => `- \`${name}\`: ${propValue(value)}`) : ["None that Pilot could read (it reads strings, numbers and on-off values)."],
    ...note?.trim() ? ["", `Designer note: ${note.trim()}`] : [],
    ...request.attachments?.length ? ["", ...attachmentLines(request.attachments, `The designer attached ${countFiles(request.attachments.length)}:`)] : [],
    ...request.references?.length ? ["", ...referenceLines(request.references)] : [],
    "",
    "## What to list",
    "",
    "- **The props that change how it looks or what it shows:** variants, sizes, tones, on-off flags (`disabled`, `loading`), short texts (a label, a title), numbers (a count). Not event handlers, refs, children, class names or styles.",
    "- **For each:** `name`; `type`: `options` (one of a set of values), `boolean`, `text` or `number`; for `options`, every value it accepts, from its types (a union like `\"primary\" | \"ghost\"`), its variants config (cva, tailwind-variants, a variants object), its prop validation (a Vue `validator`, `PropTypes.oneOf`), or how the component uses it; `default` when it has one; `description` in a few words when the name doesn't say, with what it takes when its type doesn't say (a number's range, `how full the bar is, 0\u2013100`; a text's form, `the fill, a Tailwind bg class`).",
    "- The most useful first (the main variant, then the size, then the rest); 12 at most.",
    "",
    'Reply with one short sentence for the designer, like a chat message ("Button has 3 props you can change"), without describing them (Pilot lists them right under it), and the list as `props` in your reply\'s `pilot` block. Pilot lists the props under your sentence, each with its value on this instance and what it takes; the designer changes one by replying with a `name: value` line (`tone: dark`), which comes back to you as their comment, to set where this instance is written. If none is worth listing, say so and leave the block out.'
  ];
  return `${lines.join("\n")}
`;
}
function formatBreakFix(changeSet, request) {
  const { page, note } = changeSet;
  const { breakpoints } = request;
  const several = requestTargets(request).length;
  const widths = breakpoints.length ? breakpoints.map((b) => `${b}px`).join(", ") : "none found (it may use container queries, or none yet)";
  const lines = [
    "# Pilot: break and fix",
    "",
    several > 1 ? `A designer selected the ${several} elements below together in the browser with Pilot and asked you to stress-test each of them: make sure they hold up with real-world content, not only the placeholder values they were built with, and fix what breaks. Content should never break the layout.` : "A designer selected the element below in the browser with Pilot and asked you to stress-test it: make sure it holds up with real-world content, not only the placeholder values it was built with, and fix what breaks. Content should never break the layout.",
    "",
    `Page: ${page.url} (${page.title || "untitled"}), seen at ${page.viewport.width}x${page.viewport.height}`,
    `The page's breakpoints (the widths its media queries test): ${widths}`,
    "",
    advancedTask()
  ];
  if (note?.trim()) lines.push("", `Designer note: ${note.trim()}`);
  if (request.attachments?.length)
    lines.push("", ...attachmentLines(request.attachments, `The designer attached ${countFiles(request.attachments.length)}:`));
  if (request.references?.length) lines.push("", ...referenceLines(request.references));
  lines.push(
    "",
    ...elementsSection(request),
    "",
    ...stressSection(request),
    "",
    "## How to do it",
    "",
    "1. **Find the element's component and where its content comes from**: props, data, a CMS or an API, translations. List what can vary: each text, how many repeated items there are, optional parts (an image, a subtitle, a badge), numbers, names, URLs.",
    "2. **Start from what Pilot found**, then think of the odd but realistic content Pilot can't put in for you: text far longer than the placeholder (a 120-character title, a long person or product name) and much shorter or empty; long words with no spaces (URLs, emails, IDs, compound words); optional parts missing (no image, no subtitle, an empty list) and many repeated items instead of a few; big numbers and prices; the longer strings of other languages; images (and background images) in odd shapes, very wide, very tall, tiny or low-resolution, and images that fail to load.",
    "3. **Find where it breaks**: each problem Pilot found, and for the content it can't try, read the layout code and work out what it would do: content sticking out of the viewport, spilling out of its parent, clipped, or overlapping; items that shrink when they shouldn't (an icon or avatar squeezed by flex), buttons that stretch, rows that misalign, text wrapping under an icon, images stretched or squashed. If trying it helps, put the content in temporarily and take it out again; no browser or screenshots.",
    "4. **Fix what breaks, without changing how it looks with its usual content**, the way this project does it (its utilities, its components):",
    "   - **Long text:** truncate it with an ellipsis (`truncate`, `text-overflow: ellipsis`) where one line matters, or clamp it to a few lines (`line-clamp-*`) where it can wrap; when the full text is lost, show it on hover (`title`, or the project's tooltip).",
    "   - **Flex and grid:** `min-width: 0` (`min-w-0`) on items holding text so they can shrink; `flex-shrink: 0` (`shrink-0`) on icons, avatars and buttons that mustn't; `minmax(0, 1fr)` columns; wrapping rows (`flex-wrap`) instead of overflowing ones.",
    "   - **Long words:** `overflow-wrap: anywhere` (`break-words`) where text must wrap.",
    "   - **Images:** `object-fit: cover` for photos that should fill their frame, `contain` where cropping would lose something (logos, product shots); for background images, `background-size: cover` (or `contain`) with a sensible `background-position`. A fixed `aspect-ratio` (or size) on the frame, so the layout doesn't jump while an image loads or when its shape is odd, and a fallback when it fails or is missing (a plain background, initials, an icon), never a broken-image box.",
    "   - **Missing parts:** no gap or empty box left behind; a simple empty state only where one is clearly needed.",
    "   In the check, an ellipsis on your deliberately long text is the fix working, not a problem.",
    "5. **Put the real content back.** Remove every temporary value you added: nothing of the test may stay in the code. With its usual content, the element must look as it did at the designer's width.",
    `6. **Report** in your notes, in a line or two, what broke and how you fixed it, and anything for the designer to decide (a content limit to agree on, an empty state to design). When you report it done, Pilot runs the same stress test again, and the width check with the usual content (its look at the designer's width must be unchanged): what's left comes back to you once, as a follow-up.`,
    "",
    several > 1 ? `Change only these elements and what they need (their children, their containers). If they come from a shared component, fix it there, so every instance gets sturdier, as long as its usual look doesn't change; ask before anything that would. ${firstChecked()}` : "Change only this element and what it needs (its children, its container). If it's a shared component, fix it there, so every instance gets sturdier, as long as its usual look doesn't change; ask before anything that would.",
    "",
    PROJECT_CODE
  );
  return `${lines.join("\n")}
`;
}
function stressSection(request) {
  const tested = request.tested ? ` (${request.tested})` : "";
  if (!request.found) return [];
  if (!request.found.length)
    return [
      "## What Pilot's stress test found",
      "",
      `Pilot put odd content into a copy of the page${tested} and measured the element: nothing broke. Check from the code what it can't put in (below), and fix only what would break; if nothing would, change nothing and say so.`
    ];
  return [
    "## What Pilot's stress test found",
    "",
    `Pilot put odd content into a copy of the page${tested}, measured the element at each width, and found what breaks (problems it already has with its usual content are left out). Fix each of these:`,
    "",
    ...request.found.map((f) => `- ${f}`)
  ];
}
function formatAccessible(changeSet, request) {
  const { page, note } = changeSet;
  const several = requestTargets(request).length;
  const tested = request.tested ? ` (${request.tested})` : "";
  const lines = [
    "# Pilot: make accessible",
    "",
    several > 1 ? `A designer selected the ${several} elements below together in the browser with Pilot and asked you to make them accessible: usable with a keyboard and a screen reader, readable, and easy to tap, **without changing their layout**.` : "A designer selected the element below in the browser with Pilot and asked you to make it accessible: usable with a keyboard and a screen reader, readable, and easy to tap, **without changing its layout**.",
    "",
    `Page: ${page.url} (${page.title || "untitled"}), seen at ${page.viewport.width}x${page.viewport.height}`,
    "",
    advancedTask()
  ];
  if (note?.trim()) lines.push("", `Designer note: ${note.trim()}`);
  if (request.attachments?.length)
    lines.push("", ...attachmentLines(request.attachments, `The designer attached ${countFiles(request.attachments.length)}:`));
  if (request.references?.length) lines.push("", ...referenceLines(request.references));
  lines.push("", ...elementsSection(request), "", "## What Pilot's audit found", "");
  if (!request.found)
    lines.push("Pilot couldn't audit a copy of the page this time. Check contrast, names, images without `alt`, focus, tap targets and motion from the code, then review it (step 2).");
  else if (!request.found.length)
    lines.push(`Pilot audited a copy of the page${tested}: nothing it measures needs fixing. Review the code (step 2) and fix only what it finds.`);
  else lines.push(`Pilot audited a copy of the page${tested}. Fix each of these:`, "", ...request.found.map((f) => `- ${f}`));
  lines.push(
    "",
    "## How to do it",
    "",
    "1. **Fix what Pilot found**, the way this project does it (its utilities, its components, its tokens):",
    "   - **Contrast:** change the text color (or, when the text color is the brand's, the background) to the nearest shade that passes, in the project's palette or tokens, keeping the hue. Check it in both color schemes when the project has a dark mode. Say each color you changed, old \u2192 new, in your reply: the designer decides brand colors.",
    "   - **Names:** an `aria-label` for controls with only an icon (and `aria-hidden=\"true\"` on the icon); a `<label>` for each field (visually hidden with the project's `sr-only` utility when there's no visible one; a placeholder isn't a label). Never add visible text without asking.",
    "   - **Images without `alt`:** give every one an `alt`. A meaningful image gets a short phrase saying what it shows, from the image itself (open its file to look at it if you can), its file name and what's around it (a caption, a heading, the product or person it's for); an image in a link or a button says where it goes or what it does instead. A decorative one (an ornament, or one that repeats the text beside it) gets `alt=\"\"`. Where the images come from data (a list, a CMS, props), write the `alt` from the same data (the product's name), not one fixed text for all. List each `alt` you wrote in your reply, so the designer can check the wording.",
    "   - **Focus:** a visible `:focus-visible` style (`focus-visible:` in Tailwind) for everything that can be tabbed to, in the project's style (its ring or outline utilities); don't remove the browser's outline without a replacement.",
    "   - **Tap targets:** make the hit area at least 24\xD724px on phones **without changing how it looks or moving anything**: a transparent pseudo-element over it (`after:absolute after:-inset-2`, with `relative` on the control), never a bigger visible control or new spacing.",
    "   - **Motion:** keep animations for people who haven't asked for reduced motion (`motion-safe:`, or a `prefers-reduced-motion` media query) and stop or shorten them for those who have.",
    '2. **Review the code for what Pilot can\'t measure**, in these elements only: clickable `div`s or `span`s that should be a `button` or a link (with the keyboard working); ARIA that\'s wrong or redundant (a `role` without its required states, `aria-hidden` on something focusable, ARIA where a native element would do); headings out of order; link text that says nothing out of context ("click here", "read more" without a visible or hidden label); state shown by color alone; form errors not tied to their field. Fix what\'s clearly wrong; ask about anything that would change how it looks.',
    "3. **Don't change the layout.** Every element must keep its size and position at every width: no new padding, margins, borders, font sizes or line heights, no wrapping or reordering, nothing added that takes space. Colors, focus styles, and attributes are fine. When you report it done, Pilot audits it again and compares every element's box at a phone width, each breakpoint and a wide desktop with before: anything moved or resized comes back to you, with what's left of the audit, once.",
    "4. **Your reply is the designer's comment**: tell them what you changed, a short line per fix, grouped (contrast, names, alt text, focus, tap targets, motion, code), with each color change old \u2192 new; then anything they should decide or check. No preamble.",
    "",
    several > 1 ? `Change only these elements and what they need. If they come from a shared component, fix it there, so every instance gets the fix, as long as its look doesn't change; ask before anything that would. ${firstChecked()}` : "Change only this element and what it needs. If it's a shared component, fix it there, so every instance gets the fix, as long as its look doesn't change; ask before anything that would.",
    "",
    PROJECT_CODE
  );
  return `${lines.join("\n")}
`;
}
function formatResponsive(changeSet, request) {
  const { page, note } = changeSet;
  const { breakpoints } = request;
  const several = requestTargets(request).length;
  const widths = breakpoints.length ? breakpoints.map((b) => `${b}px`).join(", ") : "none found (it may use container queries, or none yet)";
  const lines = [
    "# Pilot: make responsive",
    "",
    several > 1 ? `A designer selected the ${several} elements below together in the browser with Pilot and asked you to make each of them work well at every viewport width, from a narrow phone to a wide desktop. Decide the changes yourself and apply them to the source code.` : "A designer selected the element below in the browser with Pilot and asked you to make it work well at every viewport width, from a narrow phone to a wide desktop. Decide the changes yourself and apply them to the source code.",
    "",
    `Page: ${page.url} (${page.title || "untitled"}), seen at ${page.viewport.width}x${page.viewport.height}`,
    `The page's breakpoints (the widths its media queries test): ${widths}`,
    "",
    advancedTask()
  ];
  if (note?.trim()) lines.push("", `Designer note: ${note.trim()}`);
  if (request.attachments?.length)
    lines.push("", ...attachmentLines(request.attachments, `The designer attached ${countFiles(request.attachments.length)}:`));
  if (request.references?.length) lines.push("", ...referenceLines(request.references));
  lines.push(
    "",
    ...elementsSection(request),
    "",
    "## How to do it",
    "",
    "1. **Find the element's component** and the layout around it (its parent and siblings): a fix often belongs to the container, not the element.",
    "2. **Learn how this project does responsive**: its breakpoints and their names (Tailwind config or theme, CSS variables, existing media queries), whether components respond to their container instead (container queries, `@container`), and whether it writes mobile-first (min-width) or desktop-first (max-width). Use its breakpoints; don't invent new ones.",
    "3. **Find similar components** that already have responsive rules (other cards, lists, headers, forms in this project) and follow the same patterns, so this one behaves like its siblings.",
    "4. **Make the smallest changes that work**, in the project's conventions (Tailwind variants like `md:`, the media queries it already uses, its tokens): layout first (stacking, wrapping, columns, flex direction), then spacing and type size. Hide content only as a last resort, and say so. Don't change how it looks at the width the designer is working at unless that width has a problem too. Never leave inline styles.",
    "5. **Check every width from the code**: work out how the element lays out at a phone width (375px), each breakpoint and 1px below it, and a wide desktop (1440px), and fix what wouldn't fit. No browser or screenshots: when you're done, Pilot loads the page at those widths, measures the element (sticking out of the viewport, spilling out of its parent, clipped content, overlaps, anything changed at the designer's width) and sends back what it finds, once.",
    `6. **Report** in your notes what changed at which widths, in a line or two, and anything you left for the designer to decide. When you report it done, Pilot runs the width check once more: problems come back to you once, as a follow-up.`,
    "",
    several > 1 ? `Change only these elements and what their layout needs (their containers, their children). ${firstChecked()}` : "Change only this element and what its layout needs (its container, its children).",
    "",
    sharedCode(),
    "",
    PROJECT_CODE
  );
  return `${lines.join("\n")}
`;
}
function formatComment(changeSet, request) {
  const { page, edits } = changeSet;
  const { thread, breakpoints } = request;
  const several = requestTargets(request).length;
  const latest = thread.at(-1);
  const earlier = thread.slice(0, -1);
  const widths = breakpoints.length ? breakpoints.map((b) => `${b}px`).join(", ") : "none found (it may use container queries, or none yet)";
  const lines = [
    "# Pilot: comment",
    "",
    several > 1 ? `A designer left a comment on the ${several} elements below, selected together in the browser with Pilot: it's about each of them. Do what it asks in the source code (or, if it's a question, answer it).` : "A designer left a comment on the element below, in the browser with Pilot. Do what it asks in the source code (or, if it's a question, answer it).",
    "",
    `Page: ${page.url} (${page.title || "untitled"}), seen at ${page.viewport.width}x${page.viewport.height}`,
    `The page's breakpoints (the widths its media queries test): ${widths}`,
    "",
    ...elementsSection(request),
    "",
    "## The comment",
    "",
    // Props set from the thread, with no words: the props are the comment.
    ...latest?.props && !latest.text.trim() && !latest.attachments?.length ? ["The designer set props on this instance (below), with no words."] : latest?.skill && !latest.text.trim() && !latest.attachments?.length ? [`The designer picked the skill \`${latest.skill}\` (below), with no words: use it on ${several > 1 ? "these elements" : "this element"}.`] : commentLines(latest)
  ];
  if (latest?.skill) {
    lines.push(
      "",
      "## The skill to use",
      "",
      `The designer asked you to use their skill \`${latest.skill}\` for this comment: load it the way you load skills, and follow it for ${several > 1 ? "these elements" : "this element"}. Where it and the guidelines below differ, the skill wins; what it doesn't say, they cover. If a step needs something you can't do in this run (a permission you don't have, a tool that isn't there), skip it and say so in your reply. If there's no skill by that name, say so and don't guess what it does.`
    );
  }
  if (latest?.props?.set.length) {
    const { component, usedIn, set } = latest.props;
    lines.push(
      "",
      "## Props to set",
      "",
      `The designer picked new values for this \`${component}\` instance's props from the list you gave (the \`name: value\` lines in their comment):`,
      "",
      ...set.map((c) => `- \`${c.name}\`: ${propValue(c.from)} \u2192 ${propValue(c.to)}`),
      "",
      `Set them where this instance is written${usedIn ? ` (\`${usedIn}\`, its \`<${component} \u2026>\`)` : ` (its \`<${component} \u2026>\`)`}, not in the component itself: only this instance changes. If that line renders several instances (a loop over data) or the value comes from data or a variable, ask (the question in your reply's \`pilot\` block) before changing it for all of them. Pilot reads the instance's props on the page when you're done.`
    );
  }
  if (edits.length) {
    lines.push(
      "",
      "## The designer's edits, sent with the comment",
      "",
      `Before writing it, the designer changed these in Pilot's editor: apply them too, exactly, as design edits. The comment may be about them ("like this, on mobile too"). Pilot checks them on the page when you're done.`,
      "",
      COMMENT_WINS,
      "",
      "Guidelines:",
      ...editGuidelines()
    );
    edits.forEach((edit, index) => lines.push("", ...formatEdit(edit, index + 1).map((l) => l.startsWith("## ") ? `#${l}` : l)));
    lines.push(...fileTokenLines(changeSet.fileTokens));
  }
  if (earlier.length) {
    lines.push("", "## The thread so far (you already did what it asked)", "");
    for (const m of earlier) {
      const files = m.attachments?.length ? ` (${countFiles(m.attachments.length)})` : "";
      const action = m.action ? ` (${ACTION_ASKED[m.action]})` : m.skill ? ` (with the skill \`${m.skill}\`)` : "";
      lines.push(`- **${m.from === "designer" ? "Designer" : "You"}:**${action}${files} ${m.text.replace(/\s*\n\s*/g, " ")}`.trimEnd());
    }
  }
  lines.push(
    "",
    "## How to do it",
    "",
    "- **A specific, small ask** (a color, a size, a spacing, a text): make it right away, in the project's conventions (its tokens, utilities, components). Speed matters: no screenshots or builds.",
    "- **An open-ended ask that needs design judgment** (make it calmer, rework this layout): it's an advanced task. If you can hand work to a more capable model than the one you run on (a subagent, or another model your agent offers), do: give it this prompt (with the job id), and report back with its notes.",
    `- ${UNCLEAR_ASK}`,
    `- The designer was looking at the page ${page.viewport.width}px wide. If the comment is about how it looks at that width only, scope the change with the project's breakpoints; otherwise change the base value, keeping the project's breakpoints as they are.`,
    `- ${PROJECT_CODE}`,
    several > 1 ? "- Change only what the comment is about, on each of these elements." : "- Change only what the comment is about.",
    `- ${sharedCode()}`,
    "- **A question, not a change:** answer it, and change nothing.",
    "- **Elements you add that won't show on the page as it is now** (empty, or shown only in a state: a closed menu's items, a tooltip on hover, a closed dialog): say in your reply what makes them show. Pilot offers the designer a button that selects what you added.",
    latest?.skill ? "- **Your notes are your reply in the designer's thread:** reply as the skill says (findings, a report, options to pick from), as long as it needs to be. Markdown shows (lists, bold, inline `code`, code blocks); headings show as bold lines." : "- **Your notes are your reply in the designer's thread, a small chat box for quick design back-and-forth:** keep it concise, like a chat message: what you changed, or your answer, or what you need from them, in a few short sentences at most. No headings, and not a report: the designer sees the result on the page."
  );
  return `${lines.join("\n")}
`;
}
function commentLines(message) {
  const text = message?.text.trim() ?? "";
  const files = message?.attachments ?? [];
  const out = text ? [quote(text)] : [];
  if (message?.condition) out.push("", whenLine(message.condition));
  const references = message?.references ?? [];
  if (references.length) out.push("", ...referenceLines(references));
  if (!files.length) return out.length ? out : ["> (empty)"];
  const one = files.length === 1;
  if (out.length) out.push("");
  out.push(
    text ? `The designer attached ${countFiles(files.length)} to it:` : `The comment is ${countFiles(files.length)}, with no words. ${one ? "It" : "They"} may hold the instructions: a screenshot, a sketch, notes, a spec. If it's unclear what to do, ask in your reply instead of guessing.`,
    "",
    ...attachmentLines(files)
  );
  return out;
}
function whenLine(when) {
  const css = [when.media && `@media ${when.media}`, when.container && `@container ${when.container}`, when.selector && `\`${when.selector}\``].filter(Boolean).join(" and ");
  const how = when.project ? `a condition the project already has (\`${when.words}\`, ${css}${when.selector ? ", `&` being this element" : ""}): change its rule, don't add another` : css ? `${css}${when.selector ? ", `&` being this element" : ""}: write it the project's way` : `the designer's words: work out what on the page marks that, write it the project's way, and ask if you can't tell`;
  return `It's about this element only when ${JSON.stringify(when.label ?? when.words)} holds (${how}); the rest of the time it stays as it is.`;
}
function referenceLines(references) {
  const picked = references.some((r) => r.kind !== "unlisted");
  return [
    picked ? "What it mentions with `@`, each as it reads in the comment (the ones picked from Pilot's list are exact: use them, don't look for others):" : "What it mentions with `@`, as it reads in the comment:",
    "",
    ...references.map(referenceLine)
  ];
}
function referenceLine(reference) {
  const as = `- \`${mentionText(reference)}\`:`;
  if (reference.kind === "token" && reference.source)
    return `${as} a design token from the project's files (\`${reference.source.file}${reference.source.line ? `:${reference.source.line}` : ""}\`), now \`${reference.value}\`. Use this token the way the project does (its utility, its variable, its theme); it isn't a CSS variable on the page.`;
  if (reference.kind === "token")
    return `${as} a design token (a CSS variable on the page), now \`${reference.value}\`. Use this token (\`var(${reference.name})\`, or the project's form of it).`;
  if (reference.kind === "breakpoint")
    return `${as} one of the page's breakpoints: its media queries change the layout at ${reference.width}px. Use the project's own name for it (\`md\`, a \`$breakpoint\` variable\u2026), from its config, or that width if it has none.`;
  if (reference.kind === "unlisted")
    return `${as} a name the designer typed that Pilot didn't find on the page or among the project's components: probably a component or a part of the page. Search the project for \`${reference.name}\`, and ask in your reply if it's unclear what it is.`;
  if (reference.kind === "component") {
    const t = reference.target;
    const source = reference.source ?? (t?.source?.file ? { file: t.source.file, line: t.source.line } : void 0);
    const where = source ? `, declared in \`${source.file}${source.line ? `:${source.line}` : ""}\`` : `; find its declaration (\`function ${reference.name}\`, \`const ${reference.name} =\`, \`class ${reference.name}\`, or a \`${reference.name}.vue\` or \`.svelte\` file)`;
    return t ? `${as} the \`${reference.name}\` component${where}; one of its instances on the page: \`${t.selector}\`.` : `${as} the \`${reference.name}\` component${where}. It isn't on this page.`;
  }
  const el = reference.target;
  const component = el.source?.component ? `, inside the \`${el.source.component}\` component` : "";
  return `${as} an element on the page: \`${el.path}\`, selector \`${el.selector}\`${el.text ? `, text "${el.text}"` : ""}${component}.`;
}
function attachmentLines(files, intro) {
  const lines = files.map((file) => {
    const kind = attachmentKind(file.id);
    const how = kind === "pdf" ? "a PDF: open it at this path" : kind === "image" ? "an image, shown with this job" : "a text file, its contents shown with this job";
    return `- ${file.name ? `${file.name} ` : ""}(${how}): \`${file.path ?? file.id}\``;
  });
  return intro ? [intro, "", ...lines] : lines;
}
function countFiles(n) {
  return n === 1 ? "a file" : `${n} files`;
}
function quote(text) {
  return text.trim().split("\n").map((l) => `> ${l}`).join("\n");
}
function firstChecked() {
  return "Pilot's width check after you're done measures the first of them; read the code for the others.";
}
function elementsSection(request) {
  const targets = requestTargets(request);
  if (targets.length === 1) return [`## \`${request.target.path}\``, "", ...targetLines(request.target)];
  const out = [`## The elements (${targets.length})`];
  targets.forEach((target, i) => out.push("", `### ${i + 1}. \`${target.path}\``, "", ...targetLines(target)));
  return out;
}
function targetLines(target) {
  const out = [`- Selector: \`${target.selector}\``];
  if (target.tag === "body")
    out.push(
      "- It's the page itself, its `<body>`: build what goes on it in the page's own code (the route's page, or the app's root component, what renders into `#root`, `#app` or the root layout), not in the `index.html` a framework app mounts into; only a site without one has its HTML file for that. Its style goes where the project styles the whole page."
    );
  if (target.text) out.push(`- Text: "${target.text}"`);
  if (target.source?.component || target.source?.file) {
    const { component, file, line } = target.source;
    const where = [component && `\`${component}\``, file && `\`${file}${line ? `:${line}` : ""}\``].filter(Boolean).join(", in ");
    out.push(`- Component: ${where}`);
  }
  if (target.lookAlikes) {
    const of = target.lookAlikesOf ? `other instances of \`${target.lookAlikesOf}\`, the same part of each` : "the same part of other copies";
    out.push(
      `- Look-alikes: ${target.lookAlikes} more on the page (${of}), not in this job: change only this one, then ask whether they get it too (*Look-alikes left out*, above)`
    );
  }
  if (target.everyCopy) {
    out.push(
      target.everyCopy.of ? `- Every instance of \`${target.everyCopy.of}\` on the page is in this job (the same part of each): change the component itself, wherever it's used` : "- Every copy on the page is in this job (the same part of each, matched by the page's structure; no component): keep the change to this page"
    );
  }
  if (target.style?.length) out.push("- Its style now, as the page has it (no need to look it up; what each comes to after `=`):", ...target.style.map((st) => `  - ${styleLine(st)}`));
  return out;
}
function styleLine(st) {
  const value = `\`${st.property}: ${st.value}\`${st.computed ? ` = \`${st.computed}\`` : ""}`;
  const source = st.source;
  if (!source) return value;
  if (source.kind === "inherited") return `${value}, inherited`;
  if (source.kind === "inline") return `${value}, in its \`style\` attribute`;
  const shared = source.elements && source.elements > 1 ? `, which matches ${source.elements} elements` : "";
  return `${value}, from \`${source.selector}\`${source.media ? ` in \`@media ${source.media}\`` : ""}${shared}`;
}
function formatEdit(edit, n) {
  const { target, changes, texts, attributes } = edit;
  const out = [`## ${n}. \`${target.path}\``, "", ...targetLines(target)];
  if (texts?.length) out.push("", "Text (from \u2192 to):", "", ...texts.map((t) => `- ${JSON.stringify(t.from)} \u2192 ${JSON.stringify(t.to)}`));
  if (attributes?.length) out.push("", ...attributeLines(attributes));
  if (!changes.length) return out;
  const withStates = changes.some((c) => c.states?.length);
  const withWhen = changes.some((c) => c.condition);
  const head = ["Property", "From", "To", "Widths", ...withStates ? ["State"] : [], ...withWhen ? ["When"] : []];
  out.push("", `| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`);
  for (const c of changes) {
    const to = c.removed ? "*removed*" : `\`${c.to}\``;
    const from = c.from ? `\`${c.from}\`` : "*not set*";
    const widths = c.widths ? describeWidths(c.widths) : "base";
    const cells = [`\`${c.property}\``, from, to, widths, ...withStates ? [describeStates(c.states)] : [], ...withWhen ? [c.condition ? c.condition.words.replace(/\|/g, "\\|") : "\u2014"] : []];
    out.push(`| ${cells.join(" | ")} |`);
  }
  const notes = changes.flatMap(
    (c) => [c.removed && removalNote(c), mediaNote(c), conditionNote(c), importantNote(c), equivalentsNote(c)].filter((n2) => !!n2)
  );
  if (notes.length) out.push("", ...notes.map((n2) => `- ${n2}`));
  return out;
}
function attributeLines(attributes) {
  const out = [
    "Image (from \u2192 to), for every width and state:",
    "",
    ...attributes.map((a) => `- \`${a.name}\`: ${a.from === void 0 ? "*not set*" : JSON.stringify(a.from)} \u2192 ${JSON.stringify(a.to)}`),
    ""
  ];
  if (attributes.some((a) => a.name === "src"))
    out.push(
      "- `src` is the image the designer picked, by its address on the site as the page loads it: a file in the folder the dev server serves at the root (`/images/hero.jpg` is `public/images/hero.jpg`, or `static/` in SvelteKit), or a built asset (`/assets/hero-a1b2c3.jpg`) whose name gives its source file away, imported the project's way. Change it where the image's address comes from (the markup, a prop, data, a CMS fixture), through the project's image component if it uses one (Next.js's `<Image>`), and keep `srcset`, `sizes`, `width` and `height` in line with the new image."
    );
  if (attributes.some((a) => a.name === "alt"))
    out.push("- `alt` is what a screen reader says for the image: set it as written, where the image's markup or props come from.");
  if (attributes.some((a) => a.name === "alt" && a.to === ""))
    out.push('- `alt` \u2192 `""` marks the image decorative, so screen readers skip it: write `alt=""`, the attribute kept and empty, never left out.');
  out.push("- If the same image element is rendered elsewhere, change only this one's, unless the designer's note says otherwise.");
  return out;
}
function describeStates(states) {
  return states?.length ? states.join(", ") : "\u2014";
}
function describeWidths({ min, max }) {
  if (min !== void 0 && min === max) return `${min}px only`;
  if (min !== void 0 && max !== void 0) return `${min}\u2013${max}px`;
  if (min !== void 0) return `from ${min}px`;
  if (max !== void 0) return `to ${max}px`;
  return "every width";
}
function mediaNote(c) {
  const media = c.source?.kind === "rule" ? c.source.media : void 0;
  if (!media) return null;
  const today = `\`${c.property}\` is set inside \`@media ${media}\` today.`;
  return c.widths ? `${today} The change is for ${describeWidths(c.widths)}.` : `${today} The change has no width: set it without a media query, and keep that one as it is.`;
}
function conditionNote(c) {
  const when = c.condition;
  if (!when) return null;
  const css = [when.media && `@media ${when.media}`, when.container && `@container ${when.container}`, when.selector && `\`${when.selector}\``].filter(Boolean).join(" and ");
  const container = when.container ? " A container query is about the element's nearest container (an ancestor with `container-type`): make the one meant a container if it isn't one yet." : "";
  if (!css)
    return `\`${c.property}\` is only for when ${JSON.stringify(when.words)} (the designer's words): work out what on the page marks that (a class, an attribute, a parent's or a sibling's state, what it contains, a media or container query), and write the change for it the project's way, the element's other styles as they are. If you can't tell what the words mean, ask the designer (a question, your best readings as its choices) rather than guess.`;
  const read4 = when.selector ? `${css}, \`&\` being this element` : `\`${css}\``;
  if (when.project)
    return `\`${c.property}\` is only for when ${read4}: a condition the project already has (${JSON.stringify(when.words)}). Change that rule's value (its source above, when there's one), or add the property to it, the project's way; don't add another rule for it.`;
  return `\`${c.property}\` is only for when ${read4} (the designer wrote it as CSS): write it the project's way, the element's other styles as they are.${container}`;
}
function importantNote(c) {
  if (!c.important || c.removed) return null;
  return `\`${c.property}\` is \`!important\` in the project today (Tailwind's \`!\` prefix, or \`!important\` in its rule): change that declaration and keep it important, so the new value still wins where the old one did.`;
}
function equivalentsNote(c) {
  const e = c.equivalents;
  if (!e || !e.tokens.length && !e.classes.length) return null;
  const code = (list2) => list2.map((x) => `\`${x}\``).join(", ");
  const parts = [
    e.tokens.length ? `the page's ${e.tokens.length > 1 ? "tokens" : "token"} ${code(e.tokens)}${e.fluid ? " (fluid: equal at the page's current width only, so check it's the one meant)" : ""}` : "",
    e.classes.length ? `${e.classes.length > 1 ? "the classes" : "the class"} ${code(e.classes)}, which set${e.classes.length > 1 ? "" : "s"} just \`${c.property}\`` : ""
  ].filter(Boolean);
  return `\`${c.property}: ${c.to}\` is ${parts.join(", and ")}: use one where it fits, as this project writes it.`;
}
function removalNote(c) {
  const note = `\`${c.property}\` is removed: this element shouldn't set it (not \`0\` or \`none\`), so it gets what the cascade gives without it (another rule, the inherited value, or the default).`;
  const source = c.source;
  if (!source) return note;
  if (source.kind === "inline") return `${note} It's set in the element's own \`style\` attribute.`;
  const shared = source.elements && source.elements > 1 ? `, which matches ${source.elements} elements on the page: remove it for this element only, unless the designer's note says otherwise` : "";
  const also = source.also?.length ? `, and from ${source.also.map((s) => `\`${s}\``).join(", ")}, which declare${source.also.length > 1 ? "" : "s"} the same value: remove it from ${source.also.length > 1 ? "them" : "it"} too` : "";
  return `${note} It comes from \`${source.selector}\`${shared}${also}.`;
}

// src/agents.ts
import { spawn, spawnSync } from "child_process";
import { statSync } from "fs";
import { homedir } from "os";
import { delimiter, join } from "path";
var AGENT_KINDS = ["claude", "codex", "cursor"];
var NOTHING_PRINTED = "The agent printed nothing.";
function refusedOf(value) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((v) => {
    const r = v;
    const text = (k) => typeof r?.[k] === "string" && r[k].trim() ? r[k].trim().slice(0, 200) : null;
    const mcp = text("mcp");
    const command = text("command");
    const web = text("web");
    const tool = text("tool");
    return mcp ? [{ mcp }] : command ? [{ command }] : web ? [{ web }] : tool ? [{ tool }] : [];
  });
}
function denialOf(d) {
  if (typeof d?.tool_name !== "string") return [];
  const input = d.tool_input && typeof d.tool_input === "object" ? d.tool_input : {};
  const mcp = /^mcp__(.+?)__/.exec(d.tool_name);
  if (mcp?.[1]) return [{ mcp: mcp[1] }];
  if (d.tool_name === "Bash" && typeof input.command === "string" && input.command.trim()) return [{ command: input.command.trim() }];
  const host = typeof input.url === "string" ? /^https?:\/\/([^/:]+)/.exec(input.url)?.[1] : void 0;
  if (d.tool_name === "WebFetch" && host) return [{ web: host }];
  return [{ tool: d.tool_name }];
}
function parseStream(stdout) {
  let session;
  let reply;
  let error;
  let refused;
  for (const line of stdout.split("\n")) {
    const event = jsonLine(line);
    if (!event) continue;
    if (typeof event.session_id === "string") session = event.session_id;
    if (event.type === "assistant") {
      const text = textOf(event.message);
      if (text.trim()) reply = text.trim();
    }
    if (event.type === "result") {
      if (event.is_error) error = String(event.result ?? event.error ?? "The agent stopped with an error.");
      else if (!reply && typeof event.result === "string" && event.result.trim()) reply = event.result.trim();
      if (Array.isArray(event.permission_denials)) refused = event.permission_denials.flatMap(denialOf);
    }
  }
  if (!session && !reply && !error) error = lastLines(stdout) || NOTHING_PRINTED;
  return { session, reply, error, ...refused?.length ? { refused } : {} };
}
function parseCodex(stdout) {
  let session;
  let reply;
  let error;
  for (const line of stdout.split("\n")) {
    const event = jsonLine(line);
    if (!event) continue;
    if (event.type === "thread.started" && typeof event.thread_id === "string") session = event.thread_id;
    const item = event.item;
    if (event.type === "item.completed" && item?.type === "agent_message" && item.text?.trim()) reply = item.text.trim();
    if (event.type === "error" || event.type === "turn.failed") {
      const e = event.error;
      error = String(event.message ?? e?.message ?? "The agent stopped with an error.");
    }
  }
  if (!session && !reply && !error) error = lastLines(stdout) || NOTHING_PRINTED;
  return { session, reply, error };
}
function refusedNote(cli, refused) {
  const servers = /* @__PURE__ */ new Set();
  const sites = /* @__PURE__ */ new Set();
  const programs = /* @__PURE__ */ new Set();
  const files = /* @__PURE__ */ new Set();
  for (const r of refused ?? []) {
    if ("mcp" in r) servers.add(r.mcp);
    else if ("web" in r) sites.add(r.web);
    else if ("command" in r) programs.add(program(r.command));
    else files.add(FILE_TOOLS[r.tool] ?? `using ${r.tool}`);
  }
  const allowable = [
    ...[...servers].map((m) => ({ ask: `the ${m} MCP server`, said: `the \`${m}\` MCP server` })),
    ...[...sites].map((w) => ({ ask: `fetching ${w}`, said: `fetching \`${w}\`` }))
  ];
  const said = [...allowable.map((a) => a.said), ...programs.size ? [`running ${list([...programs].map((p) => `\`${p}\``))}`] : [], ...files];
  if (!said.length) return null;
  const head = `**Not allowed in this run** (${cli.label} can't ask you here, as in its chat): ${list(said)}.`;
  if (!allowable.length) return { note: head };
  const them = allowable.length > 1 ? "them" : "it";
  return {
    note: `${head} To allow ${allowable.length > 1 ? "the MCP servers and sites" : servers.size ? "the MCP server" : "the site"}, copy the instructions for ${cli.label}.`,
    allow: `Allow ${list(allowable.map((a) => a.ask))} in this project's ${cli.label} settings (${cli.projectSettings}), so Pilot's runs here can use ${them}.`
  };
}
var FILE_TOOLS = {
  Write: "writing files outside the project",
  Edit: "editing files outside the project",
  MultiEdit: "editing files outside the project",
  NotebookEdit: "editing files outside the project",
  Read: "reading files outside the project"
};
function list(items) {
  return items.length < 2 ? items[0] ?? "" : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}
function program(command) {
  const words = command.trim().split(/\s+/);
  const first = words.find((w) => !/^[A-Za-z_]\w*=/.test(w)) ?? words[0] ?? command;
  return (first.split("/").pop() || first).replace(/^["']|["']$/g, "").slice(0, 40);
}
var AGENTS = {
  claude: {
    kind: "claude",
    label: "Claude Code",
    bins: ["claude"],
    install: "curl -fsSL https://claude.ai/install.sh | bash",
    installWindows: "irm https://claude.ai/install.ps1 | iex",
    signIn: "claude auth login",
    login: ["auth", "login"],
    update: "claude update",
    help: ["--help"],
    status: { args: ["auth", "status"], ok: (out) => /"loggedIn"\s*:\s*true/.test(out) },
    // The designer's own settings (allow rules, MCP servers, skills), edits in the project accepted.
    // A run can't prompt: `-p` refuses what would ask (checked; `--permission-prompts none` says the
    // same, but older versions don't know it). Reading the user's skills is allowed, read-only: its
    // chat would ask before a skill reads its other files there, and a run can't answer.
    // Partial messages: its output comes while it thinks too, so Pilot sees a long think isn't a stalled run (Job.activeAt).
    args: ({ resume, readDirs = [] }) => [
      "-p",
      "--output-format",
      "stream-json",
      "--verbose",
      "--include-partial-messages",
      "--permission-mode",
      "acceptEdits",
      "--allowedTools",
      "Read(~/.claude/skills/**)",
      ...readDirs.flatMap((d) => ["--add-dir", d]),
      ...resume ? ["--resume", resume] : []
    ],
    parse: parseStream,
    skills: { project: [".claude/skills"], home: [".claude/skills"] },
    invokeSkill: (name) => `/${name}`,
    projectSettings: ".claude/settings.local.json"
  },
  codex: {
    kind: "codex",
    label: "Codex",
    bins: ["codex"],
    install: "npm install -g @openai/codex",
    signIn: "codex login",
    login: ["login"],
    update: "npm install -g @openai/codex@latest",
    help: ["exec", "--help"],
    status: { args: ["login", "status"], ok: (_out, code) => code === 0 },
    // Its sandbox in the mode its chat uses for a project (writes in the project), with the designer's
    // own settings for the rest (network, web search, rules). `exec` never asks: what would is refused.
    // On Windows the sandbox needs a mode, or a run is read-only; "unelevated" needs no admin rights.
    args: ({ resume, images = [], platform = process.platform }) => [
      "exec",
      "--json",
      "-s",
      "workspace-write",
      ...platform === "win32" ? ["-c", 'windows.sandbox="unelevated"'] : [],
      "--skip-git-repo-check",
      ...images.flatMap((i) => ["-i", i]),
      ...resume ? ["resume", resume] : [],
      "-"
    ],
    parse: parseCodex,
    skills: { project: [".agents/skills"], home: [".agents/skills", ".codex/skills"] },
    invokeSkill: (name) => "$" + name,
    projectSettings: ".codex/config.toml"
  },
  cursor: {
    kind: "cursor",
    label: "Cursor",
    bins: ["cursor-agent", "agent"],
    install: "curl https://cursor.com/install -fsS | bash",
    installWindows: "irm 'https://cursor.com/install?win32=true' | iex",
    signIn: "cursor-agent login",
    login: ["login"],
    update: "cursor-agent update",
    help: ["--help"],
    status: { args: ["status"], ok: (out) => /logged in/i.test(out) && !/not logged in/i.test(out) },
    keyEnv: "CURSOR_API_KEY",
    // Its allowlist mode, not its sandbox: the sandbox doesn't exist on Windows and fails on Ubuntu's
    // default AppArmor settings. Without `--force`, a run is refused what the user's allowlist doesn't
    // allow (it can't ask): writes outside the project, web fetches, shell commands. Checked on all three.
    args: ({ resume }) => ["-p", "--output-format", "stream-json", "--trust", "--sandbox", "disabled", ...resume ? ["--resume", resume] : []],
    parse: parseStream,
    skills: { project: [".agents/skills", ".cursor/skills"], home: [".cursor/skills"] },
    invokeSkill: (name) => `/${name}`,
    projectSettings: ".cursor/cli.json"
  }
};
function installCommand(cli, platform = process.platform) {
  return platform === "win32" && cli.installWindows ? cli.installWindows : cli.install;
}
function isAgentKind(value) {
  return typeof value === "string" && AGENT_KINDS.includes(value);
}
function findBin(names, env = process.env, platform = process.platform, home = homedir()) {
  const win = platform === "win32";
  const exts = win ? (env.PATHEXT ?? ".EXE;.CMD;.BAT").split(";").filter(Boolean).map((e) => e.toLowerCase()) : [""];
  const dirs = [...(env.PATH ?? env.Path ?? "").split(win ? ";" : delimiter), join(home, ".local", "bin")].filter(Boolean);
  for (const name of names) {
    for (const dir of dirs) {
      for (const ext of exts) {
        const file = join(dir, name + ext);
        try {
          if (statSync(file).isFile()) return file;
        } catch {
        }
      }
    }
  }
  return null;
}
function agentFromEnv(env = process.env) {
  if (env.CLAUDECODE || env.CLAUDE_CODE_ENTRYPOINT) return "claude";
  if (env.CURSOR_AGENT || env.CURSOR_TRACE_ID) return "cursor";
  if (env.CODEX_SANDBOX || env.CODEX_SANDBOX_NETWORK_DISABLED || env.CODEX_MANAGED_BY_NPM || env.CODEX_THREAD_ID) return "codex";
  return null;
}
async function missingFlags(cli, bin, run = exec) {
  const flags = [...new Set(cli.args({ resume: "session", readDirs: ["dir"], images: ["image.png"] }).filter((a) => a.startsWith("--")))];
  let help;
  try {
    help = await run(bin, cli.help, { timeoutMs: 15e3 });
  } catch {
    return null;
  }
  const text = `${help.stdout}
${help.stderr}`;
  if (help.killed || !text.trim() || !flags.some((f) => listed(text, f))) return null;
  return flags.filter((f) => !listed(text, f));
}
function listed(text, flag) {
  return new RegExp(`(^|[^\\w-])${flag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`).test(text);
}
async function detectAgents(kinds = AGENT_KINDS) {
  const found = await Promise.all(
    kinds.map(async (kind) => {
      const cli = AGENTS[kind];
      const bin = findBin(cli.bins);
      if (!bin) return null;
      if (cli.keyEnv && process.env[cli.keyEnv]) return { kind, bin, signedIn: true };
      const { stdout, stderr, code } = await exec(bin, cli.status.args, { timeoutMs: 15e3 });
      return { kind, bin, signedIn: cli.status.ok(stdout + stderr, code) };
    })
  );
  return found.filter((a) => !!a);
}
function exec(bin, args, options = {}) {
  return new Promise((resolve5) => {
    const shell = process.platform === "win32" && /\.(cmd|bat)$/i.test(bin);
    const child = shell ? spawn([bin, ...args].map(quoteForCmd).join(" "), { cwd: options.cwd, shell: true, windowsHide: true, env: options.env ?? childEnv() }) : spawn(bin, args, { cwd: options.cwd, windowsHide: true, env: options.env ?? childEnv() });
    let stdout = "";
    let stderr = "";
    let killed = false;
    const kill = () => {
      killed = true;
      if (process.platform === "win32" && child.pid) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true, stdio: "ignore" });
      else child.kill();
    };
    child.stdout?.on("data", (d) => {
      const text = d.toString();
      stdout += text;
      options.onStdout?.(text);
    });
    child.stderr?.on("data", (d) => {
      const text = d.toString();
      stderr += text;
      options.onStderr?.(text);
    });
    const timer = options.timeoutMs ? setTimeout(kill, options.timeoutMs) : null;
    options.signal?.addEventListener("abort", kill, { once: true });
    const finish = (code) => {
      if (timer) clearTimeout(timer);
      options.signal?.removeEventListener("abort", kill);
      resolve5({ stdout, stderr, code, killed });
    };
    child.on("error", (e) => {
      stderr += String(e);
      finish(-1);
    });
    child.on("close", finish);
    child.stdin?.on("error", () => {
    });
    child.stdin?.end(options.input ?? "");
  });
}
function quoteForCmd(arg) {
  return /^[\w\-.:\\/=,]+$/.test(arg) ? arg : `"${arg.replace(/"/g, '""')}"`;
}
function childEnv(env = process.env) {
  const { CLAUDECODE: _a, CLAUDE_CODE_ENTRYPOINT: _b, ...rest } = env;
  return rest;
}
function jsonLine(line) {
  const text = line.trim();
  if (!text.startsWith("{")) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
function textOf(message) {
  const content = message?.content;
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.filter((c) => c?.type === "text" && typeof c.text === "string").map((c) => c.text).join("");
}
function lastLines(text) {
  return text.trim().split("\n").slice(-3).join("\n").slice(0, 500);
}

// src/run.ts
import { randomUUID as randomUUID2 } from "crypto";
import { existsSync as existsSync8 } from "fs";
import { basename as basename7 } from "path";

// src/server.ts
import { createServer } from "http";

// src/attachments.ts
import { createHash } from "crypto";
import { existsSync } from "fs";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { basename, dirname, join as join2 } from "path";
var FOLDER = "pilot-attachments";
var MAX_ATTACHMENT_BYTES = 1e7;
var MAX_INLINE_IMAGE = 35e5;
var MAX_INLINE_TEXT = 1e5;
var KEEP_MS = 7 * 24 * 60 * 60 * 1e3;
function attachmentsDir(base = tmpdir()) {
  return join2(base, FOLDER);
}
function extensionOf(type) {
  const given = type.split(";")[0]?.trim().toLowerCase();
  const found = Object.entries(ATTACHMENT_TYPES).find(([, t]) => t === given);
  return found ? found[0] : null;
}
function looksLike(bytes, ext) {
  const starts = (...sig) => sig.every((b, i) => bytes[i] === b);
  switch (ext) {
    case "png":
      return starts(137, 80, 78, 71);
    case "jpg":
      return starts(255, 216, 255);
    case "gif":
      return starts(71, 73, 70, 56);
    case "webp":
      return starts(82, 73, 70, 70) && bytes.subarray(8, 12).toString("latin1") === "WEBP";
    case "pdf":
      return bytes.subarray(0, 5).toString("latin1") === "%PDF-";
    default:
      if (bytes.includes(0)) return false;
      try {
        new TextDecoder("utf-8", { fatal: true }).decode(bytes);
        return true;
      } catch {
        return false;
      }
  }
}
async function saveAttachment(bytes, type, dir = attachmentsDir()) {
  const ext = extensionOf(type);
  if (!ext || bytes.length === 0 || bytes.length > MAX_ATTACHMENT_BYTES || !looksLike(bytes, ext)) return null;
  const id = `${createHash("sha256").update(bytes).digest("hex")}.${ext}`;
  await mkdir(dir, { recursive: true });
  const path = join2(dir, id);
  if (!existsSync(path)) await writeFile(path, bytes);
  return id;
}
function withAttachmentPaths(job, dir = attachmentsDir()) {
  const request = job.changeSet.request;
  const kept = (files) => {
    if (!Array.isArray(files)) return void 0;
    const valid = files.filter((file) => typeof file?.id === "string" && ATTACHMENT_ID.test(file.id) && existsSync(join2(dir, file.id))).slice(0, 20).map((file) => ({
      id: file.id,
      name: typeof file.name === "string" ? file.name.slice(0, 200) : void 0,
      path: join2(dir, file.id)
    }));
    return valid.length ? valid : void 0;
  };
  if (request && request.kind !== "comment")
    return { ...job, changeSet: { ...job.changeSet, request: { ...request, attachments: kept(request.attachments) } } };
  if (request?.kind !== "comment") return job;
  const thread = request.thread.map((message) => message.attachments ? { ...message, attachments: kept(message.attachments) } : message);
  return { ...job, changeSet: { ...job.changeSet, request: { ...request, thread } } };
}
function newAttachments(job) {
  const request = job.changeSet.request;
  let files;
  if (request && request.kind !== "comment") files = request.attachments ?? [];
  else if (request?.kind === "comment") {
    const lastReply = request.thread.map((m) => m.from).lastIndexOf("agent");
    files = request.thread.slice(lastReply + 1).flatMap((m) => m.attachments ?? []);
  } else return [];
  return files.filter((f) => !!f.path && basename(dirname(f.path)) === FOLDER && ATTACHMENT_ID.test(basename(f.path)));
}
async function attachmentBlocks(job) {
  const blocks = [];
  for (const file of newAttachments(job)) {
    const path = file.path;
    const kind = attachmentKind(path);
    if (kind === "pdf") continue;
    try {
      const size = (await stat(path)).size;
      if (kind === "image") {
        if (size > MAX_INLINE_IMAGE) continue;
        const ext = basename(path).split(".").pop();
        blocks.push({ type: "image", data: (await readFile(path)).toString("base64"), mimeType: ATTACHMENT_TYPES[ext] });
      } else {
        if (size > MAX_INLINE_TEXT) continue;
        const name = file.name ?? basename(path);
        blocks.push({
          type: "text",
          text: `Attached file ${name}, as the designer sent it:

${await readFile(path, "utf8")}

(end of ${name})`
        });
      }
    } catch {
    }
  }
  return blocks;
}
async function sweepAttachments(dir = attachmentsDir(), now = Date.now()) {
  try {
    for (const name of await readdir(dir)) {
      if (!ATTACHMENT_ID.test(name)) continue;
      const path = join2(dir, name);
      if (now - (await stat(path)).mtimeMs > KEEP_MS) await rm(path, { force: true });
    }
  } catch {
  }
}

// src/components.ts
import { existsSync as existsSync2, readdirSync, readFileSync, statSync as statSync2 } from "fs";
import { basename as basename2, dirname as dirname2, extname, join as join3 } from "path";

// src/paths.ts
import { relative, sep } from "path";
function shownPath(path) {
  return sep === "\\" ? path.replaceAll("\\", "/") : path;
}
function relPath(from, to) {
  return shownPath(relative(from, to));
}

// src/components.ts
var SKIP = /* @__PURE__ */ new Set([
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "vendor",
  ".git",
  ".next",
  ".nuxt",
  ".svelte-kit",
  ".output",
  ".vercel",
  ".turbo",
  ".cache",
  "storybook-static",
  "__tests__",
  "__mocks__"
]);
var EXTENSIONS = /* @__PURE__ */ new Set([".jsx", ".tsx", ".js", ".vue", ".svelte"]);
var NOT_COMPONENTS = /\.(test|spec|stories|story|d)\.[jt]sx?$/;
var ROUTE_FILES = /^(page|layout|template|loading|error|not-found|default|route|_app|_document)\.[jt]sx?$/;
var MAX_FILES = 8e3;
var MAX_FILE_BYTES = 512e3;
var BUDGET_MS = 1500;
var cache = /* @__PURE__ */ new Map();
function projectComponents(folders) {
  const roots = [...new Set(folders.map(workspaceRoot))];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const deadline = Date.now() + BUDGET_MS;
  for (const root of roots) {
    for (const c of scan(root, deadline)) {
      const key = `${c.name} ${c.file}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push(c);
      }
    }
  }
  return out;
}
function workspaceRoot(folder) {
  let dir = folder;
  for (; ; ) {
    if (isWorkspace(dir)) return dir;
    const parent = dirname2(dir);
    if (existsSync2(join3(dir, ".git")) || parent === dir) return folder;
    dir = parent;
  }
}
function isWorkspace(dir) {
  if (["pnpm-workspace.yaml", "lerna.json", "nx.json", "turbo.json"].some((f) => existsSync2(join3(dir, f)))) return true;
  try {
    return "workspaces" in JSON.parse(readFileSync(join3(dir, "package.json"), "utf8"));
  } catch {
    return false;
  }
}
function scan(root, deadline) {
  const known = cache.get(root) ?? /* @__PURE__ */ new Map();
  const now = /* @__PURE__ */ new Map();
  const out = [];
  const walk = (dir) => {
    let entries2;
    try {
      entries2 = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries2) {
      if (now.size >= MAX_FILES || Date.now() > deadline) return;
      const name = entry.name;
      if (SKIP.has(name) || name.startsWith(".")) continue;
      const path = join3(dir, name);
      if (entry.isDirectory()) {
        walk(path);
        continue;
      }
      if (!entry.isFile() || !EXTENSIONS.has(extname(name)) || NOT_COMPONENTS.test(name) || ROUTE_FILES.test(name)) continue;
      let stat2;
      try {
        stat2 = statSync2(path);
      } catch {
        continue;
      }
      if (stat2.size > MAX_FILE_BYTES) continue;
      const before = known.get(path);
      const cached = before && before.mtime === stat2.mtimeMs ? before : { mtime: stat2.mtimeMs, components: read(path) };
      now.set(path, cached);
      const file = relPath(root, path);
      for (const c of cached.components) out.push({ name: c.name, file, line: c.line });
    }
  };
  walk(root);
  cache.set(root, now);
  return out;
}
function fileComponentName(path) {
  return basename2(path, extname(path)).split(/[-_.\s]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
}
var NAME = "[A-Z][A-Za-z0-9]*[a-z][A-Za-z0-9]*";
var FUNCTION = new RegExp(`^\\s*(export\\s+)?(?:default\\s+)?(?:async\\s+)?function\\s+(${NAME})\\b`);
var CONSTANT = new RegExp(`^\\s*(export\\s+)?(?:const|let|var)\\s+(${NAME})\\s*(?::[^=]+)?=\\s*(.*)$`);
var COMPONENT_VALUE = /^(?:\(|async\s*\(|function\b|[A-Za-z_$][\w$]*\s*=>|(?:React\.)?(?:forwardRef|memo|lazy)\b|styled[.(]|defineComponent\b|component\$)/;
function read(path) {
  const ext = extname(path);
  if (ext === ".vue" || ext === ".svelte") return [{ name: fileComponentName(path), line: 1 }];
  let source;
  try {
    source = readFileSync(path, "utf8");
  } catch {
    return [];
  }
  if (!/<[A-Za-z]|styled[.(]/.test(source)) return [];
  const found = [];
  const lines = source.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fn = FUNCTION.exec(line);
    const constant = fn ? null : CONSTANT.exec(line);
    const m = fn ?? constant;
    if (!m) continue;
    const name = m[2];
    if (constant && !COMPONENT_VALUE.test((constant[3] ?? "").trim())) continue;
    const exported = !!m[1] || new RegExp(`export\\s+default\\s+${name}\\b|export\\s*\\{[^}]*\\b${name}\\b[^}]*\\}`).test(source);
    if (exported && !found.some((f) => f.name === name)) found.push({ name, line: i + 1 });
  }
  return found;
}

// src/images.ts
import { existsSync as existsSync3, readdirSync as readdirSync2, statSync as statSync3 } from "fs";
import { extname as extname2, join as join4 } from "path";
var SERVED = ["public", "static"];
var EXTENSIONS2 = /* @__PURE__ */ new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg", ".bmp", ".ico"]);
var MAX_IMAGES = 500;
var MAX_FILES2 = 8e3;
var APP_DEPTH = 2;
function projectImages(folders) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const budget = { files: 0 };
  for (const folder of folders) {
    const root = workspaceRoot(folder);
    for (const served of servedFolders(folder, root)) {
      for (const image of imagesIn(served, root, budget)) {
        if (out.length >= MAX_IMAGES) return out;
        if (seen.has(image.url)) continue;
        seen.add(image.url);
        out.push(image);
      }
    }
  }
  return out;
}
function servedFolders(folder, root = folder) {
  const own = SERVED.map((name) => join4(folder, name)).filter(isDir);
  if (own.length) return own;
  if (folder === root) {
    const apps = appsServed(folder, APP_DEPTH);
    if (apps.length) return apps;
  }
  return existsSync3(join4(folder, "index.html")) ? [folder] : [];
}
function appsServed(dir, depth) {
  if (depth === 0) return [];
  return entries(dir).filter((e) => e.isDirectory() && !SKIP.has(e.name) && !e.name.startsWith(".")).flatMap((e) => {
    const sub = join4(dir, e.name);
    const own = SERVED.map((name) => join4(sub, name)).filter(isDir);
    return own.length ? own : appsServed(sub, depth - 1);
  });
}
function imagesIn(served, root, budget) {
  const out = [];
  const walk = (dir) => {
    for (const entry of entries(dir)) {
      if (budget.files >= MAX_FILES2 || out.length >= MAX_IMAGES) return;
      const name = entry.name;
      if (name.startsWith(".") || SKIP.has(name)) continue;
      const path = join4(dir, name);
      if (entry.isDirectory()) {
        walk(path);
        continue;
      }
      budget.files++;
      if (!entry.isFile() || !EXTENSIONS2.has(extname2(name).toLowerCase())) continue;
      out.push({ url: `/${relPath(served, path)}`, file: relPath(root, path) });
    }
  };
  walk(served);
  return out.sort((a, b) => a.url.localeCompare(b.url));
}
function entries(dir) {
  try {
    return readdirSync2(dir, { withFileTypes: true });
  } catch {
    return [];
  }
}
function isDir(path) {
  try {
    return statSync3(path).isDirectory();
  } catch {
    return false;
  }
}

// src/skills.ts
import { existsSync as existsSync4, readdirSync as readdirSync3, readFileSync as readFileSync2, statSync as statSync4 } from "fs";
import { homedir as homedir2 } from "os";
import { dirname as dirname3, join as join5 } from "path";
function skillFolders(cli, project, home = homedir2()) {
  const folders = [...projectRoots(project).flatMap((dir) => cli.skills.project.map((rel) => join5(dir, rel))), ...cli.skills.home.map((rel) => join5(home, rel))];
  return [...new Set(folders)];
}
function projectRoots(project) {
  const roots = [project];
  let dir = project;
  while (!existsSync4(join5(dir, ".git"))) {
    const up = dirname3(dir);
    if (up === dir) return [project];
    dir = up;
    roots.push(dir);
  }
  return roots;
}
function findSkills(folders) {
  const found = /* @__PURE__ */ new Map();
  for (const folder of folders) {
    let entries2;
    try {
      entries2 = readdirSync3(folder);
    } catch {
      continue;
    }
    for (const entry of entries2.sort()) {
      if (entry.startsWith(".")) continue;
      const meta = readSkill(join5(folder, entry, "SKILL.md"));
      if (!meta) continue;
      const name = meta.name || entry;
      if (!SKILL_NAME.test(name) || found.has(name)) continue;
      found.set(name, { name, ...meta.description ? { description: meta.description } : {}, ...meta.author ? { author: meta.author } : {} });
    }
  }
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
}
var MAX_SKILL_BYTES = 256e3;
var MAX_DESCRIPTION = 300;
var MAX_AUTHOR = 60;
function readSkill(file) {
  try {
    if (statSync4(file).size > MAX_SKILL_BYTES) return null;
    const text = readFileSync2(file, "utf8");
    const meta = frontmatter(text);
    const description = meta.description?.replace(/\s+/g, " ").trim();
    const author = (meta.author ?? metadataValue(text, "author"))?.replace(/\s+/g, " ").trim().slice(0, MAX_AUTHOR);
    return {
      name: meta.name?.trim(),
      description: description && description.length > MAX_DESCRIPTION ? `${description.slice(0, MAX_DESCRIPTION - 1).trimEnd()}\u2026` : description,
      ...author ? { author } : {}
    };
  } catch {
    return null;
  }
}
function frontmatter(text) {
  const block = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text)?.[1];
  if (block === void 0) return {};
  const lines = block.split(/\r?\n/);
  const out = {};
  for (let i = 0; i < lines.length; i++) {
    const pair = /^([A-Za-z][\w-]*):[ \t]*(.*)$/.exec(lines[i]);
    if (!pair) continue;
    const key = pair[1];
    let value = pair[2].trim();
    const more = [];
    while (i + 1 < lines.length && (/^[ \t]+\S/.test(lines[i + 1]) || !lines[i + 1].trim())) more.push(lines[++i].trim());
    if (/^[>|][+-]?$/.test(value)) value = more.filter(Boolean).join(value.startsWith("|") ? "\n" : " ");
    else if (more.some(Boolean)) value = [value, ...more].filter(Boolean).join(" ");
    out[key] = unquote(value);
  }
  return out;
}
function metadataValue(text, key) {
  const block = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text)?.[1];
  if (block === void 0) return void 0;
  const lines = block.split(/\r?\n/);
  const start = lines.findIndex((l) => /^metadata:[ \t]*$/.test(l));
  if (start < 0) return void 0;
  for (const line of lines.slice(start + 1)) {
    if (!/^[ \t]+\S/.test(line)) break;
    const pair = new RegExp(`^[ \\t]+${key}:[ \\t]*(.+)$`).exec(line);
    if (pair) return unquote(pair[1].trim());
  }
  return void 0;
}
function unquote(value) {
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replace(/''/g, "'");
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) return value.slice(1, -1).replace(/\\(["\\])/g, "$1").replace(/\\n/g, "\n");
  return value;
}

// src/tokenFiles.ts
import { readdirSync as readdirSync4, readFileSync as readFileSync3, statSync as statSync5 } from "fs";
import { basename as basename3, dirname as dirname4, join as join6 } from "path";
var MAX_FILES3 = 8e3;
var MAX_FILE_BYTES2 = 512e3;
var MAX_TOKENS = 1e3;
var BUDGET_MS2 = 1500;
function isTokenJson(path) {
  const name = basename3(path).toLowerCase();
  if (!name.endsWith(".json") || name === "package.json" || name.startsWith("tsconfig")) return false;
  return /(^|[.-])(design-)?tokens?\.json$/.test(name) || /(^|[\\/])(design-)?tokens?$/.test(dirname4(path).toLowerCase());
}
function isTokenSass(path) {
  const name = basename3(path).toLowerCase();
  return /\.s[ac]ss$/.test(name) && /(token|variable|vars?\b|theme|colou?r|spacing|typograph|radius|radii|shadow|breakpoint)/.test(name);
}
var cache2 = /* @__PURE__ */ new Map();
function fileTokens(folders) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const deadline = Date.now() + BUDGET_MS2;
  for (const root of new Set(folders.map(workspaceRoot))) {
    for (const t of scan2(root, deadline)) {
      if (out.length >= MAX_TOKENS) return out;
      if (!seen.has(t.name)) {
        seen.add(t.name);
        out.push(t);
      }
    }
  }
  return out;
}
function scan2(root, deadline) {
  const known = cache2.get(root) ?? /* @__PURE__ */ new Map();
  const now = /* @__PURE__ */ new Map();
  const out = [];
  let files = 0;
  const walk = (dir) => {
    let entries2;
    try {
      entries2 = readdirSync4(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries2) {
      if (files >= MAX_FILES3 || Date.now() > deadline) return;
      const name = entry.name;
      if (SKIP.has(name) || name.startsWith(".")) continue;
      const path = join6(dir, name);
      if (entry.isDirectory()) {
        walk(path);
        continue;
      }
      files++;
      const json2 = isTokenJson(path);
      if (!entry.isFile() || !(json2 || isTokenSass(path))) continue;
      let stat2;
      try {
        stat2 = statSync5(path);
      } catch {
        continue;
      }
      if (stat2.size > MAX_FILE_BYTES2) continue;
      const before = known.get(path);
      const file = relPath(root, path);
      const cached = before && before.mtime === stat2.mtimeMs ? before : { mtime: stat2.mtimeMs, tokens: read2(path, file, json2) };
      now.set(path, cached);
      out.push(...cached.tokens);
    }
  };
  walk(root);
  cache2.set(root, now);
  return out;
}
function read2(path, file, json2) {
  let text;
  try {
    text = readFileSync3(path, "utf8");
  } catch {
    return [];
  }
  return json2 ? jsonTokens(text, file) : sassTokens(text, file);
}
function jsonTokens(text, file) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return [];
  }
  const raw = /* @__PURE__ */ new Map();
  const walk = (node, path) => {
    if (!node || typeof node !== "object" || Array.isArray(node)) return;
    const n = node;
    const value = "$value" in n ? n.$value : "value" in n && typeof n.value !== "object" ? n.value : void 0;
    if (value !== void 0) {
      if ((typeof value === "string" || typeof value === "number") && path.length) raw.set(path.join("."), String(value));
      return;
    }
    for (const [key, child] of Object.entries(n)) if (!key.startsWith("$")) walk(child, [...path, key]);
  };
  walk(data, []);
  const lines = text.split("\n");
  const out = [];
  for (const [name, value] of raw) {
    const resolved = resolve(value, (ref) => raw.get(ref), /\{([^{}]+)\}/g);
    if (resolved === null) continue;
    const last = name.split(".").at(-1);
    const at = lines.findIndex((l) => l.includes(`"${last}"`));
    out.push({ name, value: resolved, file, ...at >= 0 ? { line: at + 1 } : {} });
  }
  return out;
}
function sassTokens(text, file) {
  const raw = /* @__PURE__ */ new Map();
  text.split("\n").forEach((line, i) => {
    const m = /^\s*\$([\w-]+)\s*:\s*([^;]+?)\s*(?:!default|!global)*\s*;/.exec(line);
    if (m && !raw.has(m[1])) raw.set(m[1], { value: m[2], line: i + 1 });
  });
  const out = [];
  for (const [name, { value, line }] of raw) {
    if (/[\w-]\([^)]*\$|map-get|\bif\(|^\(/.test(value)) continue;
    const resolved = resolve(value, (ref) => raw.get(ref)?.value, /\$([\w-]+)/g);
    if (resolved === null || resolved.includes("$")) continue;
    out.push({ name: `$${name}`, value: resolved, file, line });
  }
  return out;
}
function resolve(value, get, pattern) {
  let v = value;
  for (let depth = 0; depth < 8; depth++) {
    let missing = false;
    const next = v.replace(pattern, (_, ref) => {
      const found = get(ref);
      if (found === void 0) missing = true;
      return found ?? "";
    });
    if (missing) return null;
    if (next === v) return v.trim();
    v = next;
  }
  return null;
}

// src/hub.ts
import { randomUUID } from "crypto";
var AGENT_TTL = 3e4;
var Hub = class {
  constructor(now = Date.now) {
    this.now = now;
  }
  now;
  agents = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Set();
  jobs = /* @__PURE__ */ new Map();
  waiters = [];
  checks = /* @__PURE__ */ new Map();
  // Agents
  /** An agent works on pages of `origin` (again: also how a remote one says it's alive). */
  register(info, origin) {
    const key = originKey(origin);
    const known = this.agents.get(info.id);
    const { folder, kind, setup: rawSetup, ...rest } = info;
    const setup = setupOf(rawSetup);
    const shown = { ...rest, ...setup ? { setup } : {} };
    this.agents.set(info.id, {
      info: shown,
      origin: key,
      seen: this.now(),
      folder: folder ?? known?.folder,
      kind: isAgentKind(kind) ? kind : known?.kind,
      // A sign-in asked for stays asked until the runner takes it, or the agent no longer needs one.
      ...known?.signIn && setup?.canSignIn ? { signIn: true } : {}
    });
    if (!known || known.origin !== key) {
      if (known) this.notifyAgents(known.origin);
      this.notifyAgents(key);
    } else if (JSON.stringify(known.info) !== JSON.stringify(shown)) {
      this.notifyAgents(key);
    }
  }
  /**
   * The designer asked to sign in from the page of `origin`: each agent there
   * that can start its sign-in (AgentSetup.canSignIn) gets the request, which
   * its runner takes (takeSignIn). How many got it: 0 when none can.
   */
  requestSignIn(origin) {
    const key = originKey(origin);
    let n = 0;
    for (const agent of this.agents.values()) {
      if (agent.origin !== key || !agent.info.setup?.canSignIn) continue;
      agent.signIn = true;
      n++;
    }
    return n;
  }
  /** Whether the designer asked agent `agentId` to sign in (requestSignIn) since it last asked: the request is taken. */
  takeSignIn(agentId) {
    const agent = this.agents.get(agentId);
    if (!agent?.signIn) return false;
    agent.signIn = false;
    return true;
  }
  /**
   * The agent is gone (its process ended or it stopped pinging): its waits
   * end, and the jobs it was working on go back to the queue, for another
   * chat (or this one, back), instead of staying "working" for nobody.
   */
  unregister(agentId) {
    const agent = this.agents.get(agentId);
    if (!agent) return;
    this.agents.delete(agentId);
    for (const w of this.waiters.filter((w2) => w2.agentId === agentId)) this.endWait(w, null);
    for (const job of this.jobs.values()) {
      if (job.status === "working" && job.agent?.id === agentId) this.update(job, { status: "queued", takenAt: void 0, activeAt: void 0 });
    }
    this.notifyAgents(agent.origin);
    this.dispatch(agent.origin);
  }
  /** An agent's info as pages see it (no folder). */
  shown(info) {
    return this.agents.get(info.id)?.info ?? { id: info.id, label: info.label };
  }
  /** The project folders of the agents working on pages of `origin`: where its components are read from. */
  folders(origin) {
    const key = originKey(origin);
    return [...new Set([...this.agents.values()].filter((a) => a.origin === key && a.folder).map((a) => a.folder))];
  }
  /** Where the agents working on pages of `origin` read their skills from (each agent's own folders, skills.ts): for the `/` list. */
  skillFolders(origin) {
    const key = originKey(origin);
    const agents = [...this.agents.values()].filter((a) => a.origin === key && a.folder && a.kind);
    return [...new Set(agents.flatMap((a) => skillFolders(AGENTS[a.kind], a.folder)))];
  }
  /** Drops agents not heard from in AGENT_TTL (`keep`: the ones in this process, always alive). */
  sweep(keep = /* @__PURE__ */ new Set()) {
    const cutoff = this.now() - AGENT_TTL;
    for (const [id, agent] of this.agents) {
      if (!keep.has(id) && agent.seen < cutoff && !this.waiters.some((w) => w.agentId === id)) this.unregister(id);
    }
  }
  /**
   * The designer closed Pilot on `origin` (the whole site): its open pages
   * close it too. Nothing else: jobs aren't touched (a run on one finishes),
   * and Pilot keeps running for the site, so the shortcut opens it again.
   */
  quit(origin) {
    this.sendTo(originKey(origin), { type: "quit" });
  }
  /**
   * The pages with Pilot open in a browser now, each site and project once,
   * leaving out the sites Pilot already runs for: where `npx usepilot` looks
   * for its own project's pages (by their project's name), without a URL.
   */
  openPages() {
    const seen = /* @__PURE__ */ new Map();
    for (const page of this.pages) {
      if (this.hasAgents(page.origin)) continue;
      seen.set(`${page.origin} ${page.project ?? ""}`, { origin: page.origin, ...page.project ? { project: page.project } : {} });
    }
    return [...seen.values()];
  }
  /** Pilot started for a site (`npx usepilot`): registers it and tells the open pages of `origin` to launch Pilot. Returns how many pages got it. */
  launch(info, origin) {
    this.register(info, origin);
    return this.sendTo(originKey(origin), { type: "launch", agent: this.shown(info) });
  }
  /**
   * The agent's next job for its origin: the oldest queued one right away, or
   * the next one posted within `timeoutMs` (null after that, or when `signal`
   * aborts). Taking a job marks it working, by this agent.
   */
  wait(info, origin, timeoutMs, signal) {
    this.register(info, origin);
    const key = originKey(origin);
    const queued = this.oldestQueued(key);
    if (queued) return Promise.resolve({ job: this.take(queued, this.shown(info)) });
    return new Promise((resolve5) => {
      const waiter = {
        agentId: info.id,
        origin: key,
        resolve: (job) => {
          clearTimeout(timer);
          signal?.removeEventListener("abort", onAbort);
          resolve5({ job });
        }
      };
      const timer = setTimeout(() => this.endWait(waiter, null), timeoutMs);
      const onAbort = () => this.endWait(waiter, null);
      signal?.addEventListener("abort", onAbort, { once: true });
      this.waiters.push(waiter);
      this.notifyAgents(key);
    });
  }
  /**
   * The agent applied a job: done, with its notes, and its `question` for
   * the designer if it asked one (the page shows it and holds the job until
   * the answer, see answer). A job asks once: a question on an answered job
   * is dropped. Null for a job the hub doesn't know.
   */
  done(agentId, jobId, notes, question, props, extra = {}) {
    const job = this.jobs.get(jobId);
    if (!job || job.status === "cancelled") return null;
    const agent = this.agents.get(agentId)?.info ?? job.agent;
    const asks = question && !job.answer ? { question } : {};
    const listed2 = props?.length && job.changeSet.request?.kind === "props" ? { props } : {};
    this.update(job, {
      status: "done",
      agent,
      notes: notes?.trim() || void 0,
      doneAt: new Date(this.now()).toISOString(),
      ...asks,
      ...listed2,
      // The session to resume for its follow-up (kept from the first run when a later one has none), and the run's error or none.
      session: extra.session ?? job.session,
      error: extra.error,
      allow: extra.allow,
      // The conditions it wrote (an edit's, not a question's: what it left for the answer isn't written yet).
      ...extra.conditions?.length && !asks.question ? { conditions: extra.conditions } : {}
    });
    return job;
  }
  /**
   * The designer answered a done job's question: the job goes back to the
   * queue with the answer, preferably to the agent that asked. Null when it
   * can't (not done, no question, or answered already).
   */
  answer(origin, jobId, answer) {
    const job = this.jobs.get(jobId);
    if (!job || job.origin !== originKey(origin) || job.status !== "done" || !job.question || job.answer) return null;
    this.update(job, { status: "queued", answer, notes: void 0 });
    this.dispatch(job.origin);
    return job;
  }
  /**
   * An agent asks for Pilot's width check of a task's element: the open
   * pages of the job's origin get a `check` event, and the one that has the
   * job measures it and posts the answer (checkResult). Null when no page
   * is open, the hub doesn't know the job, or no answer comes in `timeoutMs`.
   */
  check(jobId, timeoutMs) {
    const job = this.jobs.get(jobId);
    if (!job) return Promise.resolve(null);
    const requestId = randomUUID();
    return new Promise((resolve5) => {
      const timer = setTimeout(() => finish(null), timeoutMs);
      const finish = (check) => {
        clearTimeout(timer);
        this.checks.delete(requestId);
        resolve5(check);
      };
      this.checks.set(requestId, { origin: job.origin, resolve: finish });
      if (!this.sendTo(job.origin, { type: "check", requestId, jobId })) finish(null);
    });
  }
  /** A page's answer to a width check: false when nothing waits for it from that origin. */
  checkResult(origin, requestId, check) {
    const pending = this.checks.get(requestId);
    if (!pending || pending.origin !== originKey(origin)) return false;
    pending.resolve(check);
    return true;
  }
  // Pages
  addPage(page) {
    const conn = { ...page, origin: originKey(page.origin) };
    this.pages.add(conn);
    conn.send(this.agentsEvent(conn.origin));
    for (const job of this.jobs.values()) {
      if (job.origin === conn.origin) conn.send({ type: "job", job: structuredClone(job) });
    }
    return () => this.pages.delete(conn);
  }
  /** Whether any agent works on pages of `origin`: only then does the hub take jobs from it. */
  hasAgents(origin) {
    const key = originKey(origin);
    return [...this.agents.values()].some((a) => a.origin === key);
  }
  /**
   * A job from a page: new ones are queued (and go to a waiting agent);
   * posting one the hub already has changes nothing, so a page can post its
   * unfinished jobs again whenever it connects. One the page knows as working,
   * by an agent still here, stays that agent's.
   */
  postJob(origin, post) {
    const key = originKey(origin);
    const known = this.jobs.get(post.id);
    if (known) return known;
    const at = new Date(this.now()).toISOString();
    const stillWorking = post.status === "working" && post.agent && this.agents.has(post.agent.id);
    const job = {
      id: post.id,
      origin: key,
      changeSet: post.changeSet,
      status: stillWorking ? "working" : "queued",
      // A follow-up (or an answered question) keeps its agent as the one to prefer (see dispatch).
      agent: stillWorking || post.attempt === 2 || post.answer ? post.agent : void 0,
      attempt: post.attempt ?? 1,
      differences: post.differences,
      issues: post.issues,
      question: post.question,
      answer: post.answer,
      session: post.session,
      createdAt: at,
      updatedAt: at
    };
    this.jobs.set(job.id, job);
    this.sendTo(key, { type: "job", job });
    if (job.status === "queued") this.dispatch(key);
    return job;
  }
  /** The designer took a job back before it was done. */
  cancel(origin, jobId) {
    const job = this.jobs.get(jobId);
    if (!job || job.origin !== originKey(origin) || job.status === "done") return null;
    this.update(job, { status: "cancelled" });
    return job;
  }
  /**
   * Some changes of a done job didn't come out as the designer set them (or
   * a task's width check found problems, `issues`): the job goes back to
   * the queue once, as a follow-up with the `differences`,
   * preferably to the agent that did it. Null when it can't (not done, or
   * already a follow-up: then the page takes what the code gives).
   */
  retry(origin, jobId, differences, issues, unnamed) {
    const job = this.jobs.get(jobId);
    if (!job || job.origin !== originKey(origin) || job.status !== "done" || (job.attempt ?? 1) >= 2) return null;
    this.update(job, { status: "queued", attempt: 2, differences, issues, notes: void 0, ...unnamed?.length ? { unnamed } : {} });
    this.dispatch(job.origin);
    return job;
  }
  job(id) {
    return this.jobs.get(id);
  }
  // Internals
  oldestQueued(origin) {
    return [...this.jobs.values()].filter((j) => j.origin === origin && j.status === "queued").sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
  }
  take(job, agent) {
    this.update(job, { status: "working", agent, takenAt: new Date(this.now()).toISOString(), activeAt: void 0 });
    return job;
  }
  /** The agent running `jobId` is at work (its output came): the page sees the run isn't quiet. Ignored for another agent's job, or one not running. */
  activity(agentId, jobId) {
    const job = this.jobs.get(jobId);
    if (!job || job.status !== "working" || job.agent?.id !== agentId) return;
    this.update(job, { activeAt: new Date(this.now()).toISOString() });
  }
  /**
   * Gives the oldest queued job of `origin` to the agent waiting longest
   * there; a follow-up to the agent that did the job, if it's waiting.
   */
  dispatch(origin) {
    const job = this.oldestQueued(origin);
    const waiters = this.waiters.filter((w) => w.origin === origin);
    const waiter = waiters.find((w) => w.agentId === job?.agent?.id) ?? waiters[0];
    const agent = waiter && this.agents.get(waiter.agentId);
    if (!waiter || !job || !agent) return;
    this.endWait(waiter, this.take(job, agent.info));
  }
  endWait(waiter, job) {
    const i = this.waiters.indexOf(waiter);
    if (i < 0) return;
    this.waiters.splice(i, 1);
    waiter.resolve(job);
    this.notifyAgents(waiter.origin);
  }
  update(job, patch) {
    Object.assign(job, patch, { updatedAt: new Date(this.now()).toISOString() });
    this.sendTo(job.origin, { type: "job", job });
  }
  agentsEvent(origin) {
    const agents = [...this.agents.values()].filter((a) => a.origin === origin).map((a) => a.info);
    const waiting = new Set(this.waiters.filter((w) => w.origin === origin).map((w) => w.agentId)).size;
    return { type: "agents", agents, waiting };
  }
  notifyAgents(origin) {
    this.sendTo(origin, this.agentsEvent(origin));
  }
  sendTo(origin, event) {
    let n = 0;
    for (const page of this.pages) {
      if (page.origin !== origin) continue;
      page.send(structuredClone(event));
      n++;
    }
    return n;
  }
};

// src/server.ts
function startHub(port, hub = new Hub(), options = {}) {
  const attachments = options.attachments ?? attachmentsDir();
  void sweepAttachments(attachments);
  const server = createServer((req, res) => {
    handle(hub, req, res, attachments).catch((error) => {
      if (!res.headersSent) json(res, 500, { error: String(error) });
    });
  });
  const sweep = setInterval(() => hub.sweep(localAgents), 5e3);
  sweep.unref();
  return new Promise((resolve5, reject) => {
    server.once("error", (error) => {
      clearInterval(sweep);
      reject(error);
    });
    server.listen(port, "127.0.0.1", () => {
      const address = server.address();
      resolve5({
        hub,
        server,
        port: typeof address === "object" && address ? address.port : port,
        close: () => new Promise((done) => {
          clearInterval(sweep);
          server.closeAllConnections?.();
          server.close(() => done());
        })
      });
    });
  });
}
var localAgents = /* @__PURE__ */ new Set();
async function handle(hub, req, res, attachments) {
  const url = new URL(req.url ?? "/", "http://127.0.0.1");
  const origin = req.headers.origin;
  const path = url.pathname;
  if (path === "/health") return json(res, 200, { pilot: true, version: BRIDGE_VERSION });
  if (path.startsWith("/agents/")) {
    if (origin) return json(res, 403, { error: "agents only" });
    if (req.method !== "POST") return json(res, 405, { error: "POST only" });
    return handleAgent(hub, path.slice("/agents/".length), await body(req), req, res);
  }
  if (!origin || originKey(origin) === "null") return json(res, 400, { error: "no origin" });
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, GET");
    res.setHeader("Access-Control-Allow-Headers", "content-type");
    res.setHeader("Access-Control-Allow-Private-Network", "true");
    res.writeHead(204).end();
    return;
  }
  if (path === "/events" && req.method === "GET") return events(hub, origin, req, res, projectNameOf(url.searchParams.get("project")));
  if (path === "/quit" && req.method === "POST") {
    hub.quit(origin);
    return json(res, 200, { ok: true });
  }
  if (req.method !== "POST") return json(res, 405, { error: "POST only" });
  if (!hub.hasAgents(origin)) return json(res, 403, { error: "Pilot isn't running for this site: run npx usepilot in your project" });
  if (path === "/components") return json(res, 200, { components: projectComponents(hub.folders(origin)) });
  if (path === "/tokens") return json(res, 200, { tokens: fileTokens(hub.folders(origin)) });
  if (path === "/images") return json(res, 200, { images: projectImages(hub.folders(origin)) });
  if (path === "/skills") return json(res, 200, { skills: findSkills(hub.skillFolders(origin)) });
  if (path === "/attachments") {
    const type = req.headers["content-type"] ?? "";
    if (!extensionOf(type)) return json(res, 415, { error: "images (png, jpeg, gif, webp), text files (txt, md, csv, json) and PDFs only" });
    const bytes = await rawBody(req, MAX_ATTACHMENT_BYTES);
    if (!bytes) return json(res, 413, { error: `files up to ${MAX_ATTACHMENT_BYTES / 1e6} MB` });
    const id = await saveAttachment(bytes, type, attachments);
    return id ? json(res, 201, { id }) : json(res, 400, { error: "not a file of that type" });
  }
  if (path === "/setup/sign-in") {
    const agents = hub.requestSignIn(origin);
    return agents ? json(res, 202, { agents }) : json(res, 409, { error: "no agent here can sign in from the page" });
  }
  const data = await body(req);
  if (path === "/jobs") {
    const post = data;
    if (typeof post?.id !== "string" || !post.changeSet) return json(res, 400, { error: "job needs id and changeSet" });
    return json(res, 202, { job: hub.postJob(origin, withAttachmentPaths({ ...post, session: sessionOf(post.session) }, attachments)) });
  }
  const jobRoute = path.match(/^\/jobs\/([^/]+)\/(cancel|retry|answer)$/);
  if (jobRoute) {
    const [, id, action] = jobRoute;
    const answer = data.answer;
    if (action === "answer" && (typeof answer !== "string" || !answer.trim())) return json(res, 400, { error: "answer needed" });
    const job = action === "cancel" ? hub.cancel(origin, decodeURIComponent(id)) : action === "answer" ? hub.answer(origin, decodeURIComponent(id), answer.trim().slice(0, 2e3)) : hub.retry(
      origin,
      decodeURIComponent(id),
      (data.differences ?? []).slice(0, 200),
      stringsOf(data.issues),
      unnamedOf(data.unnamed)
    );
    return job ? json(res, 200, { job }) : json(res, 409, { error: `can't ${action} this job` });
  }
  const checkRoute = path.match(/^\/checks\/([^/]+)$/);
  if (checkRoute) {
    const check = data.check;
    if (!check || !Array.isArray(check.widths)) return json(res, 400, { error: "check needed" });
    return hub.checkResult(origin, decodeURIComponent(checkRoute[1]), check) ? json(res, 200, { ok: true }) : json(res, 409, { error: "no check waits for this" });
  }
  return json(res, 404, { error: "not found" });
}
function events(hub, origin, req, res, project) {
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive"
  });
  res.write("retry: 2000\n\n");
  const send = (event) => res.write(`data: ${JSON.stringify(event)}

`);
  const remove = hub.addPage({ origin, project, send });
  const ping = setInterval(() => res.write(": ping\n\n"), 15e3);
  req.on("close", () => {
    clearInterval(ping);
    remove();
  });
}
async function handleAgent(hub, action, data, req, res) {
  const d = data;
  if (!d?.agent?.id) return json(res, 400, { error: "agent needed" });
  switch (action) {
    case "register":
      if (!d.origin) return json(res, 400, { error: "origin needed" });
      hub.register(d.agent, d.origin);
      return json(res, 200, { ok: true });
    case "pages":
      return json(res, 200, { pages: hub.openPages() });
    case "launch":
      if (!d.origin) return json(res, 400, { error: "origin needed" });
      return json(res, 200, { pages: hub.launch(d.agent, d.origin) });
    case "wait": {
      if (!d.origin) return json(res, 400, { error: "origin needed" });
      const aborted = new AbortController();
      res.on("close", () => aborted.abort());
      const result = await hub.wait(d.agent, d.origin, Math.min(d.timeoutMs ?? 6e4, 15 * 6e4), aborted.signal);
      if (!res.writableEnded && !res.destroyed) json(res, 200, result);
      return;
    }
    case "done":
      if (!d.jobId) return json(res, 400, { error: "jobId needed" });
      return json(res, 200, {
        job: hub.done(d.agent.id, d.jobId, d.notes, questionOf(d.question), propsOf(d.props), {
          session: sessionOf(d.session),
          error: jobErrorOf(d.error),
          allow: allowOf(d.allow),
          conditions: conditionResultsOf(d.conditions)
        })
      });
    case "activity":
      if (!d.jobId) return json(res, 400, { error: "jobId needed" });
      hub.activity(d.agent.id, d.jobId);
      return json(res, 200, {});
    case "job":
      if (!d.jobId) return json(res, 400, { error: "jobId needed" });
      return json(res, 200, { job: hub.job(d.jobId) ?? null });
    case "check": {
      if (!d.jobId) return json(res, 400, { error: "jobId needed" });
      const check = await hub.check(d.jobId, Math.min(d.timeoutMs ?? CHECK_TIMEOUT, 2 * 6e4));
      return json(res, 200, { check });
    }
    case "setup":
      return json(res, 200, { signIn: hub.takeSignIn(d.agent.id) });
    case "leave":
      hub.unregister(d.agent.id);
      return json(res, 200, { ok: true });
    default:
      return json(res, 404, { error: "not found" });
  }
}
var CHECK_TIMEOUT = 6e4;
function unnamedOf(value) {
  if (!Array.isArray(value)) return void 0;
  const out = value.slice(0, 50).map((v) => v).filter((v) => Number.isInteger(v?.element) && v.element >= 1 && typeof v.words === "string" && v.words.trim()).map((v) => ({ element: v.element, words: v.words.trim().slice(0, 300) }));
  return out.length ? out : void 0;
}
function stringsOf(value) {
  if (!Array.isArray(value)) return void 0;
  return value.filter((v) => typeof v === "string").slice(0, 100).map((v) => v.slice(0, 2e3));
}
function json(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}
function rawBody(req, max) {
  return new Promise((resolve5, reject) => {
    const chunks = [];
    let size = 0;
    let over = false;
    req.on("data", (chunk) => {
      if (over) return;
      size += chunk.length;
      if (size > max) {
        over = true;
        resolve5(null);
        req.resume();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!over) resolve5(Buffer.concat(chunks));
    });
    req.on("error", reject);
  });
}
function body(req) {
  return new Promise((resolve5, reject) => {
    let text = "";
    req.setEncoding("utf8");
    req.on("data", (chunk) => {
      text += chunk;
      if (text.length > 5e6) reject(new Error("body too large"));
    });
    req.on("end", () => {
      try {
        resolve5(text ? JSON.parse(text) : {});
      } catch {
        resolve5({});
      }
    });
    req.on("error", reject);
  });
}

// src/agent.ts
var LocalApi = class {
  constructor(hub) {
    this.hub = hub;
  }
  hub;
  async register(agent, origin) {
    localAgents.add(agent.id);
    this.hub.register(agent, origin);
  }
  async launch(agent, origin) {
    localAgents.add(agent.id);
    return this.hub.launch(agent, origin);
  }
  async pages() {
    return this.hub.openPages();
  }
  wait(agent, origin, timeoutMs, signal) {
    localAgents.add(agent.id);
    return this.hub.wait(agent, origin, timeoutMs, signal);
  }
  async done(agent, jobId, notes, question, props, extra) {
    return this.hub.done(agent.id, jobId, notes, question, props, extra);
  }
  async job(_agent, jobId) {
    return this.hub.job(jobId) ?? null;
  }
  async activity(agent, jobId) {
    this.hub.activity(agent.id, jobId);
  }
  check(_agent, jobId, timeoutMs) {
    return this.hub.check(jobId, timeoutMs);
  }
  async setup(agent) {
    return { signIn: this.hub.takeSignIn(agent.id) };
  }
  async leave(agent) {
    localAgents.delete(agent.id);
    this.hub.unregister(agent.id);
  }
};
var RemoteApi = class {
  constructor(port) {
    this.port = port;
  }
  port;
  async post(action, data, signal) {
    const res = await fetch(`http://127.0.0.1:${this.port}/agents/${action}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
      signal
    });
    if (!res.ok) throw new Error(`Pilot bridge: ${action} failed (${res.status})`);
    return await res.json();
  }
  async register(agent, origin) {
    await this.post("register", { agent, origin });
  }
  async launch(agent, origin) {
    return (await this.post("launch", { agent, origin })).pages;
  }
  async pages() {
    try {
      return (await this.post("pages", {})).pages ?? [];
    } catch (error) {
      if (isConnectionError(error)) throw error;
      return [];
    }
  }
  wait(agent, origin, timeoutMs, signal) {
    return this.post("wait", { agent, origin, timeoutMs }, signal);
  }
  async done(agent, jobId, notes, question, props, extra) {
    return (await this.post("done", { agent, jobId, notes, question, props, ...extra })).job;
  }
  async job(agent, jobId) {
    return (await this.post("job", { agent, jobId })).job;
  }
  async activity(agent, jobId) {
    try {
      await this.post("activity", { agent, jobId });
    } catch (error) {
      if (isConnectionError(error)) throw error;
    }
  }
  async check(agent, jobId, timeoutMs) {
    return (await this.post("check", { agent, jobId, timeoutMs })).check;
  }
  async setup(agent) {
    return { signIn: !!(await this.post("setup", { agent })).signIn };
  }
  async leave(agent) {
    await this.post("leave", { agent });
  }
};
var HEARTBEAT = 1e4;
var Bridge = class {
  constructor(agent, port) {
    this.agent = agent;
    this.port = port;
  }
  agent;
  port;
  api = null;
  server = null;
  connecting = null;
  heartbeat = null;
  /** The origin this agent works on, once it launched: re-registered after a takeover. */
  origin = null;
  /** Whether this process runs the hub. */
  get isHub() {
    return !!this.server;
  }
  async launch(origin) {
    this.origin = origin;
    const pages = await this.call((api) => api.launch(this.agent, origin));
    this.startHeartbeat();
    return pages;
  }
  /** The sites with Pilot open in a browser (their origins). */
  pages() {
    return this.call((api) => api.pages());
  }
  /** Tells the hub how the agent stands now (its `setup` changed): the pages show it at once. */
  async register() {
    if (!this.origin) return;
    const origin = this.origin;
    await this.call((api) => api.register(this.agent, origin));
  }
  /** Whether the designer asked, from the page, to sign the agent in (see Hub.requestSignIn). */
  async signInAsked() {
    return (await this.call((api) => api.setup(this.agent))).signIn;
  }
  /** Waits up to `timeoutMs` for a job; survives the hub moving to another process mid-wait. */
  async wait(origin, timeoutMs, signal) {
    this.origin = origin;
    const until = Date.now() + timeoutMs;
    for (; ; ) {
      try {
        const api = await this.connect();
        return await api.wait(this.agent, origin, Math.max(0, until - Date.now()), signal);
      } catch (error) {
        if (signal?.aborted) return { job: null };
        if (!isConnectionError(error) || Date.now() >= until) throw error;
        this.reset();
      }
    }
  }
  done(jobId, notes, question, props, extra) {
    return this.call((api) => api.done(this.agent, jobId, notes, question, props, extra));
  }
  /** A job as the hub has it now (null: it doesn't know it). */
  job(jobId) {
    return this.call((api) => api.job(this.agent, jobId));
  }
  /** The agent is at work on `jobId`: its output came (see Job.activeAt). */
  activity(jobId) {
    return this.call((api) => api.activity(this.agent, jobId));
  }
  /** Pilot's width check of a task's element, measured by the page (null: no page answered). */
  check(jobId, timeoutMs = CHECK_TIMEOUT) {
    return this.call((api) => api.check(this.agent, jobId, timeoutMs));
  }
  async close() {
    if (this.heartbeat) clearInterval(this.heartbeat);
    try {
      await this.api?.leave(this.agent);
    } catch {
    }
    await this.server?.close();
    this.server = null;
    this.api = null;
  }
  /** Runs `fn` against the hub, reconnecting (or taking over) once if it went away. */
  async call(fn) {
    try {
      return await fn(await this.connect());
    } catch (error) {
      if (!isConnectionError(error)) throw error;
      this.reset();
      return fn(await this.connect());
    }
  }
  connect() {
    if (this.api) return Promise.resolve(this.api);
    this.connecting ??= this.elect().finally(() => {
      this.connecting = null;
    });
    return this.connecting;
  }
  /** Runs the hub here, or joins the one already on the port. */
  async elect() {
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        this.server = await startHub(this.port);
        this.api = new LocalApi(this.server.hub);
      } catch (error) {
        if (error.code !== "EADDRINUSE") throw error;
        const health = await checkHealth(this.port);
        if (!health) {
          await new Promise((r) => setTimeout(r, 200));
          continue;
        }
        if (!health.pilot) throw new Error(`Port ${this.port} is used by another program. Set PILOT_PORT to use another port.`);
        if (health.version !== BRIDGE_VERSION) {
          throw new Error(
            `Another Pilot version (bridge ${health.version}) runs on port ${this.port}. Each version has its own port, so this one was set by hand (PILOT_PORT): unset it, or use the same Pilot version everywhere.`
          );
        }
        this.api = new RemoteApi(this.port);
      }
      if (this.origin) await this.api.register(this.agent, this.origin);
      return this.api;
    }
    throw new Error(`Pilot bridge: couldn't start or reach the hub on port ${this.port}.`);
  }
  reset() {
    this.api = null;
  }
  startHeartbeat() {
    if (this.heartbeat) return;
    this.heartbeat = setInterval(() => {
      if (!this.origin || this.server) return;
      this.call((api) => api.register(this.agent, this.origin)).catch(() => {
      });
    }, HEARTBEAT);
    this.heartbeat.unref();
  }
};
async function checkHealth(port) {
  let res;
  try {
    res = await fetch(`http://127.0.0.1:${port}/health`);
  } catch {
    return null;
  }
  try {
    return await res.json();
  } catch {
    return {};
  }
}
function isConnectionError(error) {
  const e = error;
  const code = e?.code ?? e?.cause?.code;
  return code === "ECONNREFUSED" || code === "ECONNRESET" || code === "UND_ERR_SOCKET" || /fetch failed|socket hang up|other side closed/i.test(e?.message ?? "");
}

// src/config.ts
import { mkdirSync, readFileSync as readFileSync4, realpathSync, writeFileSync } from "fs";
import { homedir as homedir3 } from "os";
import { basename as basename4, dirname as dirname5, join as join7, resolve as resolve2 } from "path";
function configFile(env = process.env, platform = process.platform, home = homedir3()) {
  const base = platform === "win32" ? env.APPDATA || join7(home, "AppData", "Roaming") : env.XDG_CONFIG_HOME || join7(home, ".config");
  return join7(base, "usepilot", "projects.json");
}
function read3(file) {
  try {
    const data = JSON.parse(readFileSync4(file, "utf8"));
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}
function savedAgent(folder, file = configFile()) {
  const agent = read3(file)[resolve2(folder)]?.agent;
  return isAgentKind(agent) ? agent : void 0;
}
function saveAgent(folder, agent, file = configFile()) {
  const projects = read3(file);
  projects[resolve2(folder)] = { ...projects[resolve2(folder)], agent };
  mkdirSync(dirname5(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(projects, null, 2)}
`);
}
function isSetUp(folder, file = configFile()) {
  const here = canonical(folder);
  return Object.entries(read3(file)).some(
    ([key, project]) => !!project && (project.setUp === true || isAgentKind(project.agent)) && canonical(key) === here
  );
}
function canonical(folder, platform = process.platform) {
  let path = resolve2(folder);
  try {
    path = realpathSync.native(path);
  } catch {
  }
  return platform === "win32" ? path.toLowerCase() : path;
}
function markSetUp(folder, file = configFile()) {
  const projects = read3(file);
  if (projects[resolve2(folder)]?.setUp) return;
  projects[resolve2(folder)] = { ...projects[resolve2(folder)], setUp: true };
  mkdirSync(dirname5(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(projects, null, 2)}
`);
}
function savedSessions(folder, file = configFile()) {
  const list2 = read3(file)[resolve2(folder)]?.editor;
  return Array.isArray(list2) ? list2.filter((s) => s && isAgentKind(s.agent) && typeof s.id === "string") : [];
}
function saveSessions(folder, sessions, file = configFile()) {
  const projects = read3(file);
  projects[resolve2(folder)] = { ...projects[resolve2(folder)], editor: sessions };
  mkdirSync(dirname5(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(projects, null, 2)}
`);
}
function projectName(folder) {
  try {
    const name = projectNameOf(JSON.parse(readFileSync4(join7(folder, "package.json"), "utf8")).name);
    if (name) return name;
  } catch {
  }
  return projectNameOf(basename4(resolve2(folder))) ?? "project";
}

// src/facts.ts
import { existsSync as existsSync6, readFileSync as readFileSync7 } from "fs";
import { dirname as dirname6, join as join10, relative as relative2, resolve as resolve4, sep as sep2 } from "path";

// src/sources.ts
import { readdirSync as readdirSync5, readFileSync as readFileSync5, statSync as statSync6 } from "fs";
import { extname as extname4, join as join8 } from "path";
var SKIP2 = /* @__PURE__ */ new Set([
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "vendor",
  "bower_components",
  ".git",
  ".next",
  ".nuxt",
  ".svelte-kit",
  ".output",
  ".vercel",
  ".turbo",
  ".cache"
]);
var EXTENSIONS3 = /* @__PURE__ */ new Set([
  ".html",
  ".htm",
  ".jsx",
  ".tsx",
  ".js",
  ".ts",
  ".mjs",
  ".vue",
  ".svelte",
  ".astro",
  ".mdx",
  ".php",
  ".erb",
  ".hbs",
  ".njk",
  ".liquid",
  ".twig"
]);
var STYLESHEETS = /* @__PURE__ */ new Set([".css", ".scss", ".sass", ".less", ".styl"]);
var MAX_FILES4 = 5e4;
var MAX_FILE_BYTES3 = 512e3;
var FRESH_MS = 2e3;
var Index = class {
  constructor(root) {
    this.root = root;
  }
  root;
  entries = /* @__PURE__ */ new Map();
  /** Every walked file, markup or not (componentFile looks at all scripts). */
  paths = [];
  /** Every stylesheet walked (not read): CSS, Sass, Less, Stylus. */
  styles = [];
  /** How many lines of the markup files hold each word, and how many lines they have. */
  counts = /* @__PURE__ */ new Map();
  lines = 0;
  walkedAt = 0;
  get sources() {
    const out = [];
    for (const e of this.entries.values()) if (e.source) out.push(e.source);
    return out;
  }
  refresh() {
    if (Date.now() - this.walkedAt < FRESH_MS) return;
    const seen = /* @__PURE__ */ new Set();
    const paths = [];
    const styles = [];
    const walk = (dir) => {
      let names;
      try {
        names = readdirSync5(dir);
      } catch {
        return;
      }
      for (const name of names) {
        if (paths.length >= MAX_FILES4) return;
        if (SKIP2.has(name) || name.startsWith(".")) continue;
        const path = join8(dir, name);
        let stat2;
        try {
          stat2 = statSync6(path);
        } catch {
          continue;
        }
        if (stat2.isDirectory()) {
          walk(path);
          continue;
        }
        if (STYLESHEETS.has(extname4(name)) && stat2.size <= MAX_FILE_BYTES3) styles.push(path);
        if (!EXTENSIONS3.has(extname4(name)) || stat2.size > MAX_FILE_BYTES3) continue;
        paths.push(path);
        seen.add(path);
        const known = this.entries.get(path);
        if (known && known.mtime === stat2.mtimeMs && known.size === stat2.size) continue;
        if (known?.source) this.count(known.source, -1);
        const source = this.read(path);
        if (source) this.count(source, 1);
        this.entries.set(path, { mtime: stat2.mtimeMs, size: stat2.size, source });
      }
    };
    walk(this.root);
    for (const [path, e] of this.entries) {
      if (seen.has(path)) continue;
      if (e.source) this.count(e.source, -1);
      this.entries.delete(path);
    }
    this.paths = paths;
    this.styles = styles;
    this.walkedAt = Date.now();
  }
  read(path) {
    let content;
    try {
      content = readFileSync5(path, "utf8");
    } catch {
      return null;
    }
    if (!/<[A-Za-z][\w.:-]*[\s>/]/.test(content)) return null;
    const lines = content.split("\n");
    const lineCounts = /* @__PURE__ */ new Map();
    for (const line of lines) for (const w of new Set(wordsOf(line))) lineCounts.set(w, (lineCounts.get(w) ?? 0) + 1);
    return { path, rel: relPath(this.root, path), content, lines, words: new Set(lineCounts.keys()), lineCounts };
  }
  count(source, by) {
    this.lines += by * source.lines.length;
    for (const [w, lines] of source.lineCounts) {
      const n = (this.counts.get(w) ?? 0) + by * lines;
      if (n > 0) this.counts.set(w, n);
      else this.counts.delete(w);
    }
  }
};
function wordsOf(text) {
  return text.split(/[\s"'`<>{}=]+/).filter((w) => w.length > 0);
}
var indexes = /* @__PURE__ */ new Map();
function indexOf(root) {
  let index = indexes.get(root);
  if (!index) {
    index = new Index(root);
    indexes.set(root, index);
  }
  index.refresh();
  return index;
}
function markupSources(root) {
  const index = indexOf(root);
  const scale2 = 6 / Math.log2(index.lines + 2);
  return {
    sources: index.sources,
    rarity: (word) => Math.max(0, Math.min(6, Math.log2((index.lines + 2) / ((index.counts.get(word) ?? 0) + 1)) * scale2))
  };
}
function styleFiles(root) {
  return indexOf(root).styles;
}
function sourceFiles(root) {
  return indexOf(root).paths;
}
function warmSources(root) {
  indexOf(root);
}

// src/styles.ts
import { existsSync as existsSync5, readFileSync as readFileSync6, statSync as statSync7 } from "fs";
import { basename as basename5, extname as extname5, join as join9 } from "path";
var STYLE_EXTENSIONS = /* @__PURE__ */ new Set([".css", ".scss", ".sass", ".less", ".styl"]);
var PREPROCESSED = /* @__PURE__ */ new Set([".scss", ".sass", ".less", ".styl"]);
var TEMPLATES = /^@(mixin|function|each|for|while|if|else|keyframes|-webkit-keyframes|font-face|property|page|counter-style|theme|utility|variant|custom-variant)\b/;
var parsed = /* @__PURE__ */ new Map();
function rulesOf(path, root) {
  let stat2;
  try {
    stat2 = statSync7(path);
  } catch {
    return [];
  }
  const known = parsed.get(path);
  if (known && known.mtime === stat2.mtimeMs && known.size === stat2.size) return known.rules;
  let rules = [];
  try {
    const text = readFileSync6(path, "utf8");
    if (!text.split("\n", 50).some((l) => l.length > 3e3)) rules = parseStylesheet(text, relPath(root, path));
  } catch {
  }
  parsed.set(path, { mtime: stat2.mtimeMs, size: stat2.size, rules });
  return rules;
}
function withoutComments(text, lineComments) {
  let out = "";
  let quote2 = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote2) {
      out += ch;
      if (ch === "\\") out += text[++i] ?? "";
      else if (ch === quote2) quote2 = "";
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote2 = ch;
      out += ch;
      continue;
    }
    if (ch === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      const stop = end < 0 ? text.length : end + 2;
      out += text.slice(i, stop).replace(/[^\n]/g, " ");
      i = stop - 1;
      continue;
    }
    if (lineComments && ch === "/" && text[i + 1] === "/" && text[i - 1] !== ":") {
      const end = text.indexOf("\n", i);
      const stop = end < 0 ? text.length : end;
      out += " ".repeat(stop - i);
      i = stop - 1;
      continue;
    }
    out += ch;
  }
  return out;
}
function splitTopLevel(text, sep3) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth--;
    else if (ch === sep3 && depth === 0) {
      out.push(text.slice(start, i));
      start = i + 1;
    }
  }
  out.push(text.slice(start));
  return out.map((s) => s.trim()).filter(Boolean);
}
function normalSelector(selector) {
  return selector.replace(/\s+/g, " ").replace(/\s*([>+~])\s*/g, "$1").replace(/\[\s*([\w-]+)\s*([~|^$*]?=)\s*(["'])([\w-]+)\3\s*\]/g, "[$1$2$4]").replace(/\[\s*([\w-]+)\s*\]/g, "[$1]").trim();
}
function resolve3(parents, own) {
  if (!parents.length) return own;
  const out = [];
  for (const p of parents) for (const s of own) out.push(s.includes("&") ? s.replaceAll("&", p) : `${p} ${s}`);
  return out;
}
function parseStylesheet(text, file) {
  const ext = extname5(file);
  const css = withoutComments(text, ext !== ".css");
  const rules = [];
  const stack = [];
  let start = 0;
  let line = 1;
  let startLine = 1;
  const top = () => stack[stack.length - 1];
  const inTemplate = () => stack.some((b) => b.template);
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === "\n") line++;
    if (ch === "{" && css[i - 1] === "#") {
      const close = css.indexOf("}", i);
      if (close > 0) {
        line += (css.slice(i, close).match(/\n/g) ?? []).length;
        i = close;
      }
      continue;
    }
    if (ch === "{") {
      const prelude = css.slice(start, i).trim();
      const preludeLine = startLine + (css.slice(start, i).match(/^\s*/)?.[0].match(/\n/g) ?? []).length;
      const parent = top();
      if (prelude.startsWith("@")) {
        const own = /^@media\s+(.+)$/.exec(prelude)?.[1]?.trim();
        const media = own && parent?.media ? `${parent.media} and ${own}` : own ?? parent?.media;
        const template = TEMPLATES.test(prelude);
        const rule = parent?.rule && own ? { file, line: preludeLine, selectors: parent.selectors, declarations: [], ...media ? { media } : {} } : parent?.rule;
        if (rule && rule !== parent?.rule && !template && !inTemplate()) rules.push(rule);
        stack.push({ selectors: parent?.selectors ?? [], ...rule ? { rule } : {}, ...media ? { media } : {}, template });
      } else {
        const selectors = resolve3(parent?.selectors ?? [], splitTopLevel(prelude, ",")).map(normalSelector);
        const rule = { file, line: preludeLine, selectors, declarations: [], ...parent?.media ? { media: parent.media } : {} };
        if (!inTemplate() && !/^(from|to|\d+%)$/.test(prelude)) rules.push(rule);
        stack.push({ selectors, rule, ...parent?.media ? { media: parent.media } : {} });
      }
      start = i + 1;
      startLine = line;
      continue;
    }
    if (ch === ";" || ch === "}") {
      const statement = css.slice(start, i);
      const m = /^\s*(-?[A-Za-z][\w-]*|--[\w-]+)\s*:(?!:)\s*([\s\S]+?)\s*$/.exec(statement);
      const block = top();
      if (m && block?.rule && !inTemplate()) {
        const at = startLine + (statement.match(/^\s*/)?.[0].match(/\n/g) ?? []).length;
        block.rule.declarations.push({ property: m[1].toLowerCase(), value: m[2].replace(/\s+/g, " "), line: at });
      }
      if (ch === "}") stack.pop();
      start = i + 1;
      startLine = line;
    }
  }
  return rules;
}
function componentStyles(path, root) {
  let text;
  try {
    text = readFileSync6(path, "utf8");
  } catch {
    return [];
  }
  const out = [];
  for (const m of text.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/g)) {
    const before = text.slice(0, m.index + m[0].indexOf(">") + 1);
    const offset = (before.match(/\n/g) ?? []).length;
    const lang = /lang=["'](\w+)["']/.exec(m[1])?.[1] ?? "css";
    const file = relPath(root, path);
    for (const r of parseStylesheet(m[2], `${file}.${lang}`))
      out.push({ ...r, file, line: r.line + offset, declarations: r.declarations.map((d) => ({ ...d, line: d.line + offset })) });
  }
  return out;
}
function moduleClass(hashed) {
  let m = /^([A-Za-z][\w-]*?)_([\w-]+?)__[\w-]{5,}$/.exec(hashed);
  if (m) return { file: m[1], local: m[2] };
  m = /^_([\w-]+?)_[a-z0-9]{5,}(_\d+)?$/.exec(hashed);
  if (m) return { local: m[1] };
  return null;
}
function asWritten(selector) {
  let module;
  let hashed = false;
  const out = selector.replace(/\.(-?[_A-Za-z][\w-]*)/g, (whole, cls) => {
    const m = moduleClass(cls);
    if (!m) return whole;
    hashed = true;
    module = module ?? m.file;
    return `.${m.local}`;
  });
  return { selector: normalSelector(out), ...module ? { module } : {}, hashed };
}
function warmStyles(root) {
  for (const path of styleFiles(root)) if (STYLE_EXTENSIONS.has(extname5(path))) rulesOf(path, root);
}
function ruleSource(selector, property, root, near = [], media) {
  const wanted = asWritten(selector);
  const files = styleFiles(root);
  const found = [];
  const consider = (rules) => {
    for (const rule of rules) {
      if (!rule.selectors.includes(wanted.selector)) continue;
      const declaration = [...rule.declarations].reverse().find((d) => d.property === property || shorthandOf(property).includes(d.property));
      found.push({ rule, ...declaration ? { declaration } : {} });
    }
  };
  const sources = new Set(files.filter((f) => PREPROCESSED.has(extname5(f))).map((f) => basename5(f).replace(/^_/, "").replace(/\.\w+$/, "")));
  for (const path of files) {
    const ext = extname5(path);
    if (!STYLE_EXTENSIONS.has(ext)) continue;
    if (ext === ".css" && compiled(path, sources)) continue;
    if (wanted.hashed && !/\.module\.\w+$/.test(path)) continue;
    if (wanted.module && !basename5(path).startsWith(`${wanted.module}.`)) continue;
    consider(rulesOf(path, root));
  }
  if (!found.length && !wanted.hashed) {
    for (const path of sourceFiles(root)) if (/\.(vue|svelte|astro)$/.test(path)) consider(componentStyles(path, root));
  }
  const sites = new Set(near.map((f) => siteOf(f, root)));
  const kept = sites.size ? found.filter((s) => sites.has(siteOf(s.rule.file, root))) : found;
  if (!kept.length) return null;
  if (!sites.size && new Set(kept.map((s) => siteOf(s.rule.file, root))).size > 1) return null;
  const score = (s) => {
    const ext = extname5(s.rule.file);
    const dir = s.rule.file.split(/[\\/]/).slice(0, -1);
    const shared = Math.max(
      0,
      ...near.map((f) => {
        const parts = f.split(/[\\/]/);
        let n = 0;
        while (n < dir.length && dir[n] === parts[n]) n++;
        return n;
      })
    );
    return (PREPROCESSED.has(ext) || !STYLE_EXTENSIONS.has(ext) ? 100 : 0) + (s.declaration ? 50 : 0) + ((s.rule.media ?? "") === (media ?? "") ? 20 : 0) + shared;
  };
  return kept.sort((a, b) => score(b) - score(a))[0];
}
var SITE_FILES = ["index.html", "index.htm", "index.php", "package.json"];
var siteCache = /* @__PURE__ */ new Map();
function siteOf(file, root) {
  const parts = file.split(/[\\/]/).slice(0, -1);
  for (let n = parts.length; n > 0; n--) {
    const dir = parts.slice(0, n).join("/");
    const key = `${root}\0${dir}`;
    let site = siteCache.get(key);
    if (site === void 0) {
      site = SITE_FILES.some((f) => existsSync5(join9(root, dir, f))) ? dir : "";
      siteCache.set(key, site);
    }
    if (site) return site;
  }
  return "";
}
function compiled(path, sources) {
  if (existsSync5(`${path}.map`)) return true;
  if (sources.has(basename5(path, ".css"))) return true;
  try {
    const text = readFileSync6(path, "utf8");
    return /\/\*#\s*sourceMappingURL=/.test(text.slice(-500));
  } catch {
    return false;
  }
}
function shorthandOf(property) {
  const out = [];
  const m = /^(padding|margin|inset|border|border-radius|gap|flex|grid|font|background|outline|transition|animation)/.exec(property);
  if (m && m[1] !== property) out.push(m[1]);
  if (/^(row|column)-gap$/.test(property)) out.push("gap");
  if (/^(padding|margin)-(inline|block)/.test(property)) out.push(property.replace(/-(start|end)$/, ""));
  if (property === "background-color") out.push("background");
  return out;
}

// src/facts.ts
var REM = 16;
var DEFAULTS = new Map(
  Object.entries({
    spacing: "0.25rem",
    ...prefixed("breakpoint", { sm: "40rem", md: "48rem", lg: "64rem", xl: "80rem", "2xl": "96rem" }),
    ...prefixed("container", {
      "3xs": "16rem",
      "2xs": "18rem",
      xs: "20rem",
      sm: "24rem",
      md: "28rem",
      lg: "32rem",
      xl: "36rem",
      "2xl": "42rem",
      "3xl": "48rem",
      "4xl": "56rem",
      "5xl": "64rem",
      "6xl": "72rem",
      "7xl": "80rem"
    }),
    ...prefixed("text", {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
      "6xl": "3.75rem",
      "7xl": "4.5rem",
      "8xl": "6rem",
      "9xl": "8rem"
    }),
    ...prefixed("font-weight", {
      thin: "100",
      extralight: "200",
      light: "300",
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
      extrabold: "800",
      black: "900"
    }),
    ...prefixed("tracking", { tighter: "-0.05em", tight: "-0.025em", normal: "0em", wide: "0.025em", wider: "0.05em", widest: "0.1em" }),
    ...prefixed("leading", { tight: "1.25", snug: "1.375", normal: "1.5", relaxed: "1.625", loose: "2" }),
    ...prefixed("radius", { xs: "0.125rem", sm: "0.25rem", md: "0.375rem", lg: "0.5rem", xl: "0.75rem", "2xl": "1rem", "3xl": "1.5rem", "4xl": "2rem" })
  })
);
function prefixed(namespace, values) {
  return Object.fromEntries(Object.entries(values).map(([k, v]) => [`${namespace}-${k}`, v]));
}
function tailwindOf(root, near = [], url) {
  const entries2 = styleFiles(root).filter((f) => importsTailwind(f));
  if (!entries2.length) return null;
  const route = routeParts(url);
  const closeness = (entry2) => {
    const dir = relative2(root, dirname6(entry2)).split(sep2).filter(Boolean);
    const shared = (file) => {
      const parts = file.split(/[\\/]/);
      let n = 0;
      while (n < dir.length && dir[n] === parts[n]) n++;
      return n;
    };
    return Math.max(0, ...near.map(shared)) * 10 + (route.includes(dir[0] ?? "") ? 1 : 0);
  };
  const entry = [...entries2].sort((a, b) => closeness(b) - closeness(a))[0];
  const pkg = nearestPackage(dirname6(entry), root);
  const version = installedVersion(dirname6(entry), root) ?? declaredVersion(pkg);
  if (version && !version.replace(/^[^\d]*/, "").startsWith("4")) return null;
  const theme = /* @__PURE__ */ new Map();
  const defaults = findUp(dirname6(entry), root, join10("node_modules", "tailwindcss", "theme.css"));
  if (defaults) readTheme(defaults, theme, 0);
  else for (const [k, v] of DEFAULTS) theme.set(k, v);
  const own = /* @__PURE__ */ new Set();
  readTheme(entry, theme, 0, own);
  return { entry: relPath(root, entry), ...version ? { version } : {}, theme, own };
}
function importsTailwind(file) {
  try {
    return /@import\s+(url\()?["']tailwindcss["']/.test(readFileSync7(file, "utf8"));
  } catch {
    return false;
  }
}
function routeParts(url) {
  try {
    return url ? new URL(url).pathname.split("/").filter(Boolean) : [];
  } catch {
    return [];
  }
}
function findUp(dir, root, name) {
  for (let d = resolve4(dir); ; d = dirname6(d)) {
    const path = join10(d, name);
    if (existsSync6(path)) return path;
    if (d === resolve4(root) || d === dirname6(d)) return null;
  }
}
function nearestPackage(dir, root) {
  return findUp(dir, root, "package.json");
}
function installedVersion(dir, root) {
  const pkg = findUp(dir, root, join10("node_modules", "tailwindcss", "package.json"));
  try {
    return pkg ? JSON.parse(readFileSync7(pkg, "utf8")).version : void 0;
  } catch {
    return void 0;
  }
}
function declaredVersion(pkg) {
  try {
    if (!pkg) return void 0;
    const p = JSON.parse(readFileSync7(pkg, "utf8"));
    return p.dependencies?.tailwindcss ?? p.devDependencies?.tailwindcss;
  } catch {
    return void 0;
  }
}
function readTheme(file, theme, depth, own) {
  let css;
  try {
    css = readFileSync7(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  } catch {
    return;
  }
  if (depth < 3)
    for (const m of css.matchAll(/@import\s+(?:url\()?["'](\.{1,2}\/[^"']+\.css)["']/g)) readTheme(resolve4(dirname6(file), m[1]), theme, depth + 1, own);
  for (const block of themeBlocks(css)) {
    for (const m of block.matchAll(/--([\w-]+|\*)(-\*)?\s*:\s*([^;]+);/g)) {
      const name = m[1];
      const value = m[3].replace(/\s+/g, " ").trim();
      if (value === "initial" && (m[2] || name === "*")) {
        for (const key of [...theme.keys()]) if (name === "*" || key.startsWith(`${name}-`)) theme.delete(key);
        own?.add(`${name}-*`);
        continue;
      }
      theme.set(name, value);
      own?.add(name);
    }
  }
}
function themeBlocks(css) {
  const blocks = [];
  for (const m of css.matchAll(/@theme\b[^{]*\{/g)) {
    let depth = 1;
    let i = m.index + m[0].length;
    const start = i;
    for (; i < css.length && depth; i++) {
      if (css[i] === "{") depth++;
      else if (css[i] === "}") depth--;
    }
    blocks.push(css.slice(start, i - 1));
  }
  return blocks;
}
function rebuildOf(pkg, root) {
  const read4 = (file) => {
    try {
      return file ? JSON.parse(readFileSync7(file, "utf8")) : {};
    } catch {
      return {};
    }
  };
  const escape2 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const file of [.../* @__PURE__ */ new Set([pkg, join10(root, "package.json")])]) {
    const p = read4(file);
    const scripts = p.scripts ?? {};
    const where = file && file !== join10(root, "package.json") ? ` in \`${relPath(root, dirname6(file))}\`` : "";
    const runner = (name) => Object.entries(scripts).find(([other, cmd]) => other !== name && new RegExp(`(npm run|pnpm( run)?|yarn|bun run|npm:)\\s*${escape2(name)}\\b`).test(cmd))?.[0];
    const said = (name) => {
      const by = runner(name);
      return by ? `\`npm run ${by}\`${where} (its \`${name}\`)` : `\`npm run ${name}\`${where}`;
    };
    const gulpWatches = (() => {
      try {
        return /\bwatch\s*\(/.test(readFileSync7(join10(file ? dirname6(file) : root, "gulpfile.js"), "utf8"));
      } catch {
        return false;
      }
    })();
    const watch = Object.entries(scripts).find(
      ([, cmd]) => /\b(tailwindcss|sass|node-sass|postcss|lessc|stylus)\b/.test(cmd) && /(--watch|\s-w)\b/.test(cmd) || /\bgulp\b/.test(cmd) && (/\bwatch\b/.test(cmd) || gulpWatches)
    );
    if (watch) return { by: said(watch[0]), css: true };
    const server = Object.entries(scripts).find(([, cmd]) => /\b(vite|next dev|nuxt|astro dev|svelte-kit|remix|react-router dev|webpack serve|webpack-dev-server|parcel|eleventy --serve|ng serve|vue-cli-service serve)\b/.test(cmd));
    if (server) return { by: `its dev server (${said(server[0])})`, css: false };
    const deps = { ...p.dependencies, ...p.devDependencies };
    if (deps["@tailwindcss/vite"] || deps["@tailwindcss/postcss"]) return { by: "its dev server", css: false };
  }
  return void 0;
}
function toPx(value, theme, depth = 0) {
  const v = value.trim();
  if (depth > 5) return null;
  let m = /^(-?[\d.]+)(px|rem)?$/.exec(v);
  if (m) return m[2] === "rem" ? Number(m[1]) * REM : m[2] === "px" || Number(m[1]) === 0 ? Number(m[1]) : null;
  m = /^var\(--([\w-]+)(?:\s*,\s*(.+))?\)$/.exec(v);
  if (m) {
    const own = theme.get(m[1]);
    return own !== void 0 ? toPx(own, theme, depth + 1) : m[2] ? toPx(m[2], theme, depth + 1) : null;
  }
  m = /^calc\((.+)\)$/.exec(v);
  if (m) {
    const parts = m[1].split(/\s*([*/])\s*/);
    let px2 = null;
    let factor = 1;
    for (let i = 0; i < parts.length; i += 2) {
      const part = parts[i].trim();
      const op = i ? parts[i - 1] : "*";
      const resolved = /^var\(/.test(part) ? theme.get(/^var\(--([\w-]+)/.exec(part)?.[1] ?? "") ?? /,\s*(.+)\)$/.exec(part)?.[1] ?? "" : part;
      const n = /^-?[\d.]+$/.test(resolved.trim()) ? Number(resolved) : null;
      const len = n === null ? toPx(resolved, theme, depth + 1) : null;
      if (n !== null) factor = op === "/" ? factor / n : factor * n;
      else if (len !== null && px2 === null && op === "*") px2 = len;
      else return null;
    }
    return px2 === null ? null : px2 * factor;
  }
  return null;
}
function rgbOf(value) {
  const v = value.trim().toLowerCase();
  let m = /^#([0-9a-f]{3,8})$/.exec(v);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    return { hex: `#${h.slice(0, 6)}`, alpha: h.length === 8 ? Number.parseInt(h.slice(6), 16) / 255 : 1 };
  }
  m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(v);
  if (m) {
    const hex = `#${[m[1], m[2], m[3]].map((c) => Math.round(Number(c)).toString(16).padStart(2, "0")).join("")}`;
    const a = m[4] ? m[4].endsWith("%") ? Number(m[4].slice(0, -1)) / 100 : Number(m[4]) : 1;
    return { hex, alpha: a };
  }
  return null;
}
var normal = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
var SPACING = {
  padding: "p",
  "padding-top": "pt",
  "padding-right": "pr",
  "padding-bottom": "pb",
  "padding-left": "pl",
  "padding-inline": "px",
  "padding-block": "py",
  "padding-inline-start": "ps",
  "padding-inline-end": "pe",
  margin: "m",
  "margin-top": "mt",
  "margin-right": "mr",
  "margin-bottom": "mb",
  "margin-left": "ml",
  "margin-inline": "mx",
  "margin-block": "my",
  "margin-inline-start": "ms",
  "margin-inline-end": "me",
  gap: "gap",
  "row-gap": "gap-y",
  "column-gap": "gap-x",
  width: "w",
  height: "h",
  "min-width": "min-w",
  "max-width": "max-w",
  "min-height": "min-h",
  "max-height": "max-h",
  inset: "inset",
  "inset-inline": "inset-x",
  "inset-block": "inset-y",
  top: "top",
  right: "right",
  bottom: "bottom",
  left: "left",
  "text-indent": "indent"
};
var COLORS = {
  color: "text",
  "background-color": "bg",
  "border-color": "border",
  "border-top-color": "border-t",
  "border-right-color": "border-r",
  "border-bottom-color": "border-b",
  "border-left-color": "border-l",
  "outline-color": "outline",
  fill: "fill",
  stroke: "stroke",
  "text-decoration-color": "decoration",
  "accent-color": "accent",
  "caret-color": "caret"
};
var NAMED = {
  "border-radius": ["rounded", "radius"],
  "border-top-left-radius": ["rounded-tl", "radius"],
  "border-top-right-radius": ["rounded-tr", "radius"],
  "border-bottom-right-radius": ["rounded-br", "radius"],
  "border-bottom-left-radius": ["rounded-bl", "radius"],
  "font-size": ["text", "text"],
  "font-weight": ["font", "font-weight"],
  "letter-spacing": ["tracking", "tracking"],
  "line-height": ["leading", "leading"],
  "box-shadow": ["shadow", "shadow"]
};
function scale(theme, namespace) {
  const out = [];
  for (const [key, value] of theme) {
    if (!key.startsWith(`${namespace}-`) || key.includes("--")) continue;
    const name = key.slice(namespace.length + 1);
    if (namespace === "text" && /^shadow/.test(name)) continue;
    out.push([name, value]);
  }
  return out;
}
var px = (n) => `${Math.round(n * 100) / 100}px`;
function classFor(property, value, theme) {
  const v = value.trim();
  if (!v) return null;
  const variable = /^var\(--([\w-]+)\)$/.exec(v)?.[1];
  const spacingUtility = SPACING[property];
  if (spacingUtility) {
    if (v === "auto") return { exact: `${spacingUtility}-auto` };
    if (v === "100%" && /^(w|h|min-w|max-w|min-h|max-h|inset|top|right|bottom|left)/.test(spacingUtility)) return { exact: `${spacingUtility}-full` };
    const frac = /^([\d.]+)%$/.exec(v);
    if (frac && /^[wh]$/.test(spacingUtility)) {
      const f = Number(frac[1]) / 100;
      for (let q = 2; q <= 12; q++) for (let p = 1; p < q; p++) if (Math.abs(p / q - f) < 5e-4) return { exact: `${spacingUtility}-${p}/${q}` };
    }
    if (spacingUtility === "max-w") {
      const named2 = scale(theme, "container").find(([, size]) => toPx(size, theme) === toPx(v, theme));
      if (named2) return { exact: `max-w-${named2[0]}` };
    }
    const n2 = toPx(v, theme);
    const step = toPx(theme.get("spacing") ?? "0.25rem", theme);
    if (n2 === null || !step) return null;
    const negative = n2 < 0 && /^(m|inset|top|right|bottom|left)/.test(spacingUtility) ? "-" : "";
    const steps = Math.abs(n2) / step;
    if (Math.abs(n2) === 1 && step !== 1) return { exact: `${negative}${spacingUtility}-px` };
    if (Math.abs(steps * 4 - Math.round(steps * 4)) < 1e-6) return { exact: `${negative}${spacingUtility}-${Math.round(steps * 100) / 100}` };
    return { exact: `${negative}${spacingUtility}-[${px(Math.abs(n2))}]` };
  }
  const colorUtility = COLORS[property];
  if (colorUtility) {
    if (variable?.startsWith("color-")) return { exact: `${colorUtility}-${variable.slice(6)}` };
    if (/^(transparent|currentcolor|inherit)$/i.test(v)) return { exact: `${colorUtility}-${v.toLowerCase() === "currentcolor" ? "current" : v.toLowerCase()}` };
    const rgb = rgbOf(v);
    for (const [name, color] of scale(theme, "color")) {
      const own = rgbOf(color);
      if (rgb && own && own.hex === rgb.hex) {
        const alpha = Math.round(rgb.alpha * 100);
        return { exact: `${colorUtility}-${name}${alpha < 100 ? `/${alpha}` : ""}` };
      }
      if (!rgb && normal(color) === normal(v)) return { exact: `${colorUtility}-${name}` };
    }
    return { exact: `${colorUtility}-[${v.replace(/\s+/g, "_")}]`, note: "no color of the theme" };
  }
  if (property === "opacity") {
    const n2 = /^([\d.]+)(%)?$/.exec(v);
    if (n2) return { exact: `opacity-${Math.round(Number(n2[1]) * (n2[2] ? 1 : 100))}` };
    return null;
  }
  if (property === "z-index" && /^-?\d+$/.test(v)) return { exact: `${v.startsWith("-") ? "-" : ""}z-${v.replace("-", "")}` };
  if (property === "font-family") {
    const first = normal(v.split(",")[0]).replace(/["']/g, "");
    const named2 = scale(theme, "font").find(([name, family]) => !name.startsWith("weight") && normal(family.split(",")[0]).replace(/["']/g, "") === first);
    return named2 ? { exact: `font-${named2[0]}` } : null;
  }
  const named = NAMED[property];
  if (!named) return null;
  const [utility, namespace] = named;
  if (variable?.startsWith(`${namespace}-`)) return { exact: `${utility}-${variable.slice(namespace.length + 1)}` };
  const values = scale(theme, namespace);
  if (namespace === "shadow") {
    const same = values.find(([, s]) => normal(s) === normal(v));
    return same ? { exact: `shadow-${same[0]}` } : null;
  }
  if (namespace === "radius") {
    if (/^(0|0px)$/.test(v)) return { exact: `${utility}-none` };
    if (/^(9999px|calc\(infinity \* 1px\)|50%)$/.test(v)) return { exact: `${utility}-full` };
  }
  if (namespace === "tracking") {
    const same = values.find(([, s]) => s.trim() === v || /^-?0(em)?$/.test(s.trim()) && /^-?0(em|px)?$/.test(v));
    return same ? { exact: `tracking-${same[0]}` } : { exact: `tracking-[${v}]` };
  }
  if (namespace === "font-weight" || namespace === "leading") {
    const same = values.find(([, s]) => s.trim() === v);
    if (same) return { exact: `${utility}-${same[0]}` };
    if (namespace === "font-weight") return /^\d+$/.test(v) ? { exact: `font-[${v}]` } : null;
    const n2 = toPx(v, theme);
    const step = toPx(theme.get("spacing") ?? "0.25rem", theme);
    if (n2 !== null && step && Math.abs(n2 / step * 4 - Math.round(n2 / step * 4)) < 1e-6) return { exact: `leading-${Math.round(n2 / step * 100) / 100}` };
    return { exact: `leading-[${v}]` };
  }
  const n = toPx(v, theme);
  if (n === null) return null;
  let best = null;
  for (const [name, size] of values) {
    const p = toPx(size, theme);
    if (p === null) continue;
    if (Math.abs(p - n) < 0.01) return { exact: `${utility}-${name}` };
    if (!best || Math.abs(p - n) < Math.abs(best.px - n)) best = { name, px: p };
  }
  const arbitrary = `${utility}-[${px(n)}]`;
  return best ? { exact: arbitrary, closest: { cls: `${utility}-${best.name}`, px: best.px } } : { exact: arbitrary };
}
function prefixFor(change, theme) {
  const widths = change.widths;
  const points = scale(theme, "breakpoint").map(([name, size]) => ({ name, px: toPx(size, theme) })).filter((b) => b.px !== null);
  let prefix = "";
  if (widths?.min !== void 0) prefix += `${points.find((b) => b.px === widths.min)?.name ?? `min-[${widths.min}px]`}:`;
  if (widths?.max !== void 0) {
    const at = points.find((b) => b.px === widths.max + 1);
    prefix += `max-${at ? at.name : `[${widths.max + 1}px]`}:`;
  }
  for (const s of change.states ?? []) prefix += `${s}:`;
  return prefix;
}
function factsSection(job, root, near = []) {
  const lines = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (line) => {
    if (!seen.has(line)) lines.push(line);
    seen.add(line);
  };
  let tw = null;
  try {
    tw = tailwindOf(root, near, job.changeSet.page?.url);
  } catch {
  }
  if (tw) {
    const step = toPx(tw.theme.get("spacing") ?? "0.25rem", tw.theme);
    add(`- Tailwind CSS ${tw.version?.replace(/^[^\d]*/, "") ?? "4"}, its theme in \`${tw.entry}\` (\`@theme\`) and Tailwind's defaults; spacing steps of ${step ? px(step) : "0.25rem"} (\`--spacing\`).`);
  }
  for (const edit of job.changeSet.edits) {
    for (const change of edit.changes) {
      if (tw && !change.removed) {
        const cls = classFor(change.property, change.to, tw.theme);
        if (cls) {
          const prefix = prefixFor(change, tw.theme);
          const when = change.condition ? ", under the condition's variant (its note)" : "";
          add(
            `- \`${change.property}: ${change.to}\`${prefix ? ` (${prefix.slice(0, -1).replaceAll(":", ", ")})` : ""} is \`${prefix}${cls.exact}\`${cls.closest ? `, no step of the scale; its closest is \`${prefix}${cls.closest.cls}\` (${px(cls.closest.px)})` : ""}${cls.note ? ` (${cls.note})` : ""}${when}.`
          );
        }
      }
      const source = change.source;
      if (source?.kind !== "rule") continue;
      let at = null;
      try {
        at = ruleSource(source.selector, change.property, root, near, source.media);
      } catch {
      }
      if (!at) continue;
      const d = at.declaration;
      add(
        d ? `- \`${change.property}\` is set by \`${source.selector}\` in \`${at.rule.file}:${d.line}\`: \`${d.property}: ${d.value};\`.` : `- \`${change.property}\` is set by \`${source.selector}\`, the rule at \`${at.rule.file}:${at.rule.line}\` (not written in it as is: a mixin or an include gives it).`
      );
    }
  }
  const request = job.changeSet.request;
  if (request && request.kind !== "props") {
    for (const target of [request.target, ...request.others ?? []]) {
      for (const st of target.style ?? []) {
        if (st.source?.kind !== "rule") continue;
        let at = null;
        try {
          at = ruleSource(st.source.selector, st.property, root, near, st.source.media);
        } catch {
        }
        if (at?.declaration) add(`- \`${target.path}\`'s \`${st.property}\` is set in \`${at.rule.file}:${at.declaration.line}\`: \`${at.declaration.property}: ${at.declaration.value};\`.`);
      }
    }
    if (tw) lines.push(...tailwindScales(tw));
    else lines.push(...tokenScales(job.changeSet.tokens ?? []));
  }
  const pkg = near.length ? nearestPackage(dirname6(join10(root, near[0])), root) : null;
  const rebuild = rebuildOf(pkg ?? (tw ? nearestPackage(dirname6(join10(root, tw.entry)), root) : null), root);
  if (rebuild)
    add(
      rebuild.css ? `- Its CSS is rebuilt on save by ${rebuild.by}, so a change works at once: don't build it or check the compiled CSS.` : `- ${rebuild.by[0]?.toUpperCase()}${rebuild.by.slice(1)} updates the page on save: don't build it or check the compiled output.`
    );
  return lines.length ? ["## The project", "", ...lines].join("\n") : "";
}
var MAX_STEPS = 16;
var MAX_SCALES = 14;
function scaleLine(tw, namespace, label) {
  const steps = scale(tw.theme, namespace).filter(([name]) => !(namespace === "font" && name.startsWith("weight")));
  if (!steps.length) return null;
  const shown = steps.slice(0, MAX_STEPS).map(([name, value]) => {
    const n = /rem$|^calc\(/.test(value) ? toPx(value, tw.theme) : null;
    const v = namespace === "font" ? value.split(",")[0].replace(/["']/g, "").trim() : n !== null ? px(n) : value;
    return `\`${name}\` ${v}`;
  });
  return `  - ${label}: ${shown.join(", ")}${steps.length > MAX_STEPS ? ", \u2026" : ""}`;
}
function tailwindScales(tw) {
  const colors = scale(tw.theme, "color").filter(([name]) => tw.own.has(`color-${name}`));
  const lines = [
    scaleLine(tw, "tracking", "letter spacing (`tracking-`)"),
    scaleLine(tw, "font-weight", "font weight (`font-`)"),
    scaleLine(tw, "text", "font size (`text-`)"),
    scaleLine(tw, "leading", "line height (`leading-`)"),
    scaleLine(tw, "radius", "radius (`rounded-`)"),
    scaleLine(tw, "font", "font family (`font-`)"),
    scaleLine(tw, "breakpoint", "breakpoints"),
    colors.length ? `  - the project's colors (\`text-\`, \`bg-\`\u2026): ${colors.slice(0, 24).map(([name, value]) => `\`${name}\` ${value}`).join(", ")}${colors.length > 24 ? ", \u2026" : ""}` : null
  ].filter((l) => !!l);
  return lines.length ? ["- Its theme's scales (only these exist, with the spacing steps above and Tailwind's palette):", ...lines] : [];
}
function tokenScales(tokens) {
  const groups = /* @__PURE__ */ new Map();
  for (const t of tokens) {
    const m = /^(--[\w-]*?)-?([\w]+)$/.exec(t.name);
    const group = m && m[1] && m[1] !== "--" ? `${m[1]}-*` : t.name;
    const step = m && m[1] && m[1] !== "--" ? m[2] : "";
    const value = t.now ?? (t.value.length > 40 ? `${t.value.slice(0, 39)}\u2026` : t.value);
    groups.set(group, [...groups.get(group) ?? [], step ? `${step} ${value}` : value]);
  }
  const lines = [...groups].filter(([, steps]) => steps.length > 1).slice(0, MAX_SCALES).map(([group, steps]) => `  - \`${group}\`: ${steps.slice(0, MAX_STEPS).join(", ")}${steps.length > MAX_STEPS ? ", \u2026" : ""}`);
  return lines.length ? ["- The page's tokens, by scale (what each comes to at this width): use these rather than raw values", ...lines] : [];
}

// src/locate.ts
import { existsSync as existsSync7, readdirSync as readdirSync6, readFileSync as readFileSync8, statSync as statSync8 } from "fs";
import { basename as basename6, extname as extname6, isAbsolute, join as join11 } from "path";
var escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var BUDGET_MS3 = 800;
var CANDIDATE_FILES = 60;
var PARENT_LINES = 400;
var BODY_LINES = 80;
var NEAR_LINES = 30;
function searchable(cwd) {
  return existsSync7(join11(cwd, "package.json")) || existsSync7(join11(cwd, ".git"));
}
var ENTITIES = {
  amp: "&",
  nbsp: " ",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  rsquo: "'",
  lsquo: "'",
  ldquo: '"',
  rdquo: '"',
  mdash: "\u2014",
  ndash: "\u2013",
  hellip: "\u2026",
  copy: "\xA9",
  reg: "\xAE",
  trade: "\u2122",
  times: "\xD7",
  middot: "\xB7",
  rarr: "\u2192",
  larr: "\u2190"
};
function plain(s) {
  return s.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const code = e[1] === "x" || e[1] === "X" ? Number.parseInt(e.slice(2), 16) : Number(e.slice(1));
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  }).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ");
}
function* tagsOn(line) {
  const re = /<([A-Za-z][\w.:-]*)(?=[\s>/]|$)/g;
  for (let m = re.exec(line); m; m = re.exec(line)) yield { name: m[1], column: m.index };
}
var indentOf = (line) => /^\s*/.exec(line)[0].length;
var isPlain = (name) => name === name.toLowerCase() && !name.includes(".");
function needlesOf(target, url, root, rarity) {
  const own = target.text?.replace(/…$/, "").trim();
  const texts = [];
  const usable = (t) => {
    const text = t ? plain(t).trim() : "";
    return text.length >= 2 && text.length <= 80 ? text : void 0;
  };
  for (const t of [own, ...target.context?.texts ?? []]) {
    const text = usable(t);
    if (text && !texts.includes(text)) texts.push(text);
  }
  let route = [];
  try {
    if (url)
      route = new URL(url).pathname.split("/").map((p) => decodeURIComponent(p).replace(/\.[a-z]+$/i, "")).filter((p) => p && p !== "index");
  } catch {
  }
  const served = route.find((p) => !/[\\/]|^\.+$/.test(p) && isFolder(join11(root, p)));
  const otherSites = /* @__PURE__ */ new Set();
  if (served) {
    for (const name of safeList(root))
      if (name !== served && INDEX_FILES.some((f) => existsSync7(join11(root, name, f)))) otherSites.add(name);
  }
  const before = usable(target.context?.before);
  const after = usable(target.context?.after);
  const heading = usable(target.context?.heading);
  return {
    tag: target.tag.toLowerCase(),
    ...target.id ? { id: target.id } : {},
    classes: target.classes.filter((c) => c.length >= 2),
    texts,
    attrs: (target.context?.attrs ?? []).map(plain),
    ...before ? { before } : {},
    ...after ? { after } : {},
    ...heading ? { heading } : {},
    parents: target.context?.parents ?? [],
    route,
    ...served ? { served } : {},
    otherSites,
    empty: !own && !texts.length && !!target.context,
    ...own && !target.text?.endsWith("\u2026") ? { own: plain(own).trim() } : {},
    rarity
  };
}
function textWeight(n, text) {
  const words = wordsOf(text);
  if (!words.length) return 0;
  const rarest = Math.max(...words.map(n.rarity));
  return Math.min(8, Math.max(0.5, rarest) + Math.min(3, (words.length - 1) * 0.5));
}
function textFound(body2, text) {
  if (body2.includes(text)) return 1;
  const words = text.split(" ");
  if (words.length < 6) return 0;
  const run = (from) => words.slice(from, from + 5).join(" ");
  return body2.includes(run(1)) || body2.includes(run(words.length - 6)) || body2.includes(run(words.length >> 1)) ? 0.7 : 0;
}
function writtenText(code) {
  return plain(
    code.replace(/<\?[\s\S]*?(\?>|$)|<%[\s\S]*?(%>|$)|\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{[^}]*\}/g, " ").replace(/<!--[\s\S]*?-->/g, " ").replace(/<\/?[A-Za-z][^>]*>?/g, " ")
  ).trim();
}
function openingAt(lines, index, column) {
  let text = "";
  let quote2 = "";
  let braces = 0;
  for (let j = index; j < Math.min(lines.length, index + 16); j++) {
    const line = j === index ? lines[j].slice(column) : lines[j];
    for (let k = j === index ? 1 : 0; k < line.length; k++) {
      const ch = line[k];
      if (ch === "<" && (line[k + 1] === "?" || line[k + 1] === "%")) {
        const close = line.indexOf(line[k + 1] === "?" ? "?>" : "%>", k + 2);
        if (close < 0) break;
        k = close + 1;
        continue;
      }
      if (quote2) {
        if (ch === quote2) quote2 = "";
      } else if (ch === '"' || ch === "'" || ch === "`") quote2 = ch;
      else if (ch === "{") braces++;
      else if (ch === "}") braces = Math.max(0, braces - 1);
      else if (ch === ">" && !braces) return { text: text + line.slice(0, k + 1), end: j };
    }
    text += `${line}
`;
  }
  return { text, end: index };
}
function classAttrOf(opening) {
  const re = /(?<![\w-]):?(?:class|className)\s*=\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`|\{([\s\S]*?)\}(?=\s|\/?>|$))/g;
  let words = null;
  let dynamic = false;
  for (let m = re.exec(opening); m; m = re.exec(opening)) {
    const quoted = m[1] ?? m[2] ?? m[3];
    let value;
    if (quoted !== void 0 && !m[0].startsWith(":")) {
      value = quoted.replace(/<\?[\s\S]*?\?>|<%[\s\S]*?%>|\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\$\{[^}]*\}|\{[^}]*\}/g, () => {
        dynamic = true;
        return " ";
      });
    } else {
      dynamic = true;
      value = [...(quoted ?? m[4] ?? "").matchAll(/["'`]([^"'`]*)["'`]/g)].map((s) => s[1]).join(" ");
    }
    words = [...words ?? [], ...wordsOf(value)];
  }
  return words ? { words, dynamic } : null;
}
function classesScore(n, classes, opening) {
  const facts = [];
  if (!classes.length) return { score: 0, clear: false, facts };
  const words = new Set(wordsOf(opening));
  let matched = 0;
  let score = 0;
  for (const c of classes) {
    if (!words.has(c)) continue;
    matched++;
    facts.push(`class:${c}`);
    score += Math.max(0.2, n.rarity(c));
  }
  if (!matched) return { score: 0, clear: false, facts };
  const attr = classAttrOf(opening);
  let consistent = false;
  if (attr?.words.length) {
    const extras = attr.words.filter((c) => !classes.includes(c));
    const extra = extras.length;
    for (const c of extras) facts.push(`-class:${c}`);
    if (!attr.dynamic) {
      if (extra && classes.length - matched >= 2) return { score: -8, clear: false, facts: [...facts, "-classes"] };
      score -= Math.min(9, extra * 3);
      if (!extra && matched === classes.length) {
        score += 3;
        facts.push("classes-exact");
      }
    } else if (extra > attr.words.length / 2) score -= Math.min(4, extra);
    consistent = extra === 0;
  }
  const clear = matched >= Math.ceil(classes.length * 0.6) || consistent && attr?.dynamic === true || score >= 6;
  return { score, clear, facts };
}
function bodyEnd(lines, index, openingEnd) {
  const indent = indentOf(lines[index]);
  const last = Math.min(lines.length - 1, index + BODY_LINES);
  for (let j = openingEnd + 1; j <= last; j++) {
    const line = lines[j];
    if (!line.trim()) continue;
    const ind = indentOf(line);
    if (ind < indent) return j - 1;
    if (ind === indent) return /^\s*<\//.test(line) ? j : j - 1;
  }
  return last;
}
function scoreAt(n, file, beside, index, column, name) {
  const lower = name.toLowerCase();
  if (lower !== n.tag && isPlain(name)) return null;
  const { lines } = file;
  const opening = openingAt(lines, index, column);
  const kinds = /* @__PURE__ */ new Set();
  const facts = new Set(lower === n.tag ? ["tag"] : []);
  let score = lower === n.tag ? 1 : 0;
  if (n.id && opening.text.includes(n.id) && new RegExp(`\\bid\\s*=\\s*[{"'\`]*${escape(n.id)}["'\`}]`).test(opening.text)) {
    score += 8;
    kinds.add("id");
    facts.add("id");
  }
  const classes = classesScore(n, n.classes, opening.text);
  if (classes.clear) kinds.add("classes");
  for (const f of classes.facts) facts.add(f);
  score += classes.score;
  if (n.classes.length && !classes.score && !kinds.has("id") && classAttrOf(opening.text)?.words.length) return null;
  const end = bodyEnd(lines, index, opening.end);
  if (!n.texts.length && !n.empty) {
  } else if (n.empty) {
    const code = [lines[index].slice(column), ...lines.slice(index + 1, end + 1)].join("\n");
    if (writtenText(code).length >= 2) {
      score -= 4;
      facts.add("-text");
    }
  }
  if (n.texts.length || n.attrs.length) {
    const code = [lines[index].slice(column), ...lines.slice(index + 1, end + 1)].join("\n");
    const body2 = plain(code);
    let texts = 0;
    for (const t of n.texts) {
      const found = textFound(body2, t);
      if (found) facts.add(`text:${t}`);
      texts += found * textWeight(n, t);
    }
    if (texts) {
      score += Math.min(14, texts);
      kinds.add("text");
    }
    const written = n.texts.length ? writtenText(code) : "";
    if (written && n.own && written.length <= 120 && !n.own.includes(written) && !body2.includes(n.own)) {
      score -= 4;
      facts.add("-text");
    }
    let attrs = 0;
    for (const a of n.attrs)
      if (body2.includes(a)) {
        facts.add(`attr:${a}`);
        attrs += Math.min(6, Math.max(1, textWeight(n, a)));
      }
    if (attrs) {
      score += Math.min(10, attrs);
      kinds.add("attrs");
    }
  }
  let near = 0;
  const within = (at, from, to) => at.some((i) => i >= from && i <= to);
  if (n.before && (within(beside.before, index - NEAR_LINES, index - 1) || beside.before.includes(index) && plain(lines[index].slice(0, column)).includes(n.before))) {
    near += Math.min(5, textWeight(n, n.before));
    facts.add("before");
  }
  if (n.after && within(beside.after, end, end + NEAR_LINES)) {
    near += Math.min(5, textWeight(n, n.after));
    facts.add("after");
  }
  if (n.heading) {
    let h = -1;
    for (const i of beside.headings) if (i < index) h = i;
    let last = h;
    while (h >= 0 && last < Math.min(h + 2, index - 1) && !/<\/h[1-6]>/i.test(lines[last])) last++;
    if (h >= 0 && plain(lines.slice(h, last + 1).join(" ")).includes(n.heading)) {
      near += Math.min(4, textWeight(n, n.heading));
      facts.add("heading");
    }
  }
  if (near) {
    score += near;
    kinds.add("near");
  }
  const parents = parentsScore(n, lines, index, column);
  if (parents.score) {
    score += parents.score;
    kinds.add("parents");
    for (let i = 0; i < parents.found; i++) facts.add(`parent:${i}`);
  }
  return { file, index, column, score, classScore: classes.score, kinds, facts };
}
var VOID = /* @__PURE__ */ new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
function selfClosing(lines, index, column) {
  const rest = lines[index].slice(column);
  const end = rest.indexOf(">");
  if (end > 0 && !/["'`{]/.test(rest.slice(0, end))) return rest[end - 1] === "/";
  return /\/>$/.test(openingAt(lines, index, column).text);
}
function parentOf(lines, index, column) {
  const open = [];
  for (let j = index; j >= Math.max(0, index - PARENT_LINES); j--) {
    const line = j === index ? lines[j].slice(0, column) : lines[j];
    if (!line.includes("<")) continue;
    const tags = [...line.matchAll(/<(\/?)([A-Za-z][\w.:-]*)(?=[\s>/]|$)/g)];
    for (let t = tags.length - 1; t >= 0; t--) {
      const m = tags[t];
      const name = m[2].toLowerCase();
      if (m[1]) {
        open.push(name);
        continue;
      }
      if (VOID.has(name) || selfClosing(lines, j, m.index)) continue;
      const closed = open.lastIndexOf(name);
      if (closed >= 0) {
        open.length = closed;
        continue;
      }
      return { index: j, column: m.index, name: m[2] };
    }
  }
  return null;
}
function parentsScore(n, lines, index, column) {
  let score = 0;
  let found = 0;
  let at = { index, column };
  for (const p of n.parents) {
    const parent = parentOf(lines, at.index, at.column);
    if (!parent || isPlain(parent.name) && parent.name !== p.tag) break;
    const opening = openingAt(lines, parent.index, parent.column).text;
    if (p.id && opening.includes(p.id)) score += 4;
    else if (p.classes.length) {
      const classes = classesScore(n, p.classes, opening);
      if (!classes.clear) break;
      score += Math.min(4, 1 + Math.max(0, classes.score) / 2);
    } else if (classAttrOf(opening)?.words.length) break;
    else score += 0.5;
    at = parent;
    found++;
  }
  return { score, found };
}
function routeOf(n, rel) {
  if (!n.route.length) return { score: 0, facts: [] };
  const parts = rel.split(/[\\/]/);
  const names = new Set(parts.map((p) => p.replace(/\.[a-z]+$/i, "")));
  const like = n.route.filter((p) => names.has(p));
  const score = Math.min(5, like.length * 2.5);
  const facts = like.map((p) => `route:${p}`);
  if (parts.length > 1 && n.otherSites.has(parts[0])) return { score: score - 20, facts: [...facts, "-site"] };
  if (n.served && parts.length > 1 && parts[0] !== n.served) return { score: score - 3, facts: [...facts, "-folder"] };
  return { score, facts };
}
var INDEX_FILES = ["index.php", "index.html", "index.htm"];
var safeList = (dir) => {
  try {
    return readdirSync6(dir).filter((name) => !name.startsWith(".") && isFolder(join11(dir, name)));
  } catch {
    return [];
  }
};
var isFolder = (path) => {
  try {
    return statSync8(path).isDirectory();
  } catch {
    return false;
  }
};
function fileScore(n, file) {
  let score = 0;
  if (n.id && file.words.has(n.id)) score += 8;
  for (const c of n.classes) if (file.words.has(c)) score += n.rarity(c);
  for (const t of [...n.texts, ...n.attrs]) {
    const words = wordsOf(t);
    if (words.length && words.every((w) => file.words.has(w))) score += textWeight(n, t);
  }
  return score;
}
function besideOf(n, file) {
  const beside = { before: [], after: [], headings: [] };
  const lead = (t) => t?.split(" ")[0];
  const firstBefore = lead(n.before);
  const firstAfter = lead(n.after);
  file.lines.forEach((line, i) => {
    if (n.heading && /<h[1-6][\s>]/i.test(line)) beside.headings.push(i);
    if (firstBefore && line.includes(firstBefore) && plain(line).includes(n.before)) beside.before.push(i);
    if (firstAfter && line.includes(firstAfter) && plain(line).includes(n.after)) beside.after.push(i);
  });
  return beside;
}
function scoreFile(n, file, from = 0, to = file.lines.length) {
  const out = [];
  const beside = besideOf(n, file);
  for (let i = from; i < Math.min(to, file.lines.length); i++) {
    const line = file.lines[i];
    if (!line.includes("<")) continue;
    for (const { name, column } of tagsOn(line)) {
      const found = scoreAt(n, file, beside, i, column, name);
      if (found?.kinds.size) out.push(found);
    }
  }
  return out;
}
function convincing(c) {
  if (c.kinds.has("id")) return c.score >= 9;
  if (c.kinds.size >= 2) return c.score >= 10;
  return c.kinds.has("classes") && c.classScore >= 12;
}
var MARGIN = 4;
function locate(target, root, options = {}) {
  const found = candidates(target, root, options);
  if (!found) return null;
  if ("known" in found) return found.known;
  const all = found.list;
  const best = all[0];
  if (!best || !convincing(best)) return null;
  const at = (c) => ({ file: c.file.rel, line: c.index + 1, snippet: snippetAt(c.file.lines, c.index), ...loopAround(c.file.lines, c.index) });
  const apart = (a, b) => a.file !== b.file || a.index !== b.index || a.column !== b.column;
  const elsewhere = all.filter((c) => apart(c, best));
  const second = elsewhere[0];
  if (!second || clearlyAhead(best, second)) return at(best);
  const third = elsewhere.find((c) => apart(c, second));
  if (convincing(second) && (!third || clearlyAhead(best, third))) return { ...at(best), also: at(second) };
  return null;
}
function clearlyAhead(best, other) {
  const diff = best.score - other.score;
  if (diff >= MARGIN) return true;
  if (diff <= 0) return false;
  const pro = (c) => [...c.facts].filter((f) => !f.startsWith("-"));
  const con = (c) => [...c.facts].filter((f) => f.startsWith("-"));
  return pro(other).every((f) => best.facts.has(f)) && con(best).every((f) => other.facts.has(f)) && pro(best).length + con(other).length > pro(other).length + con(best).length;
}
function candidates(target, root, options = {}) {
  const { sources, rarity } = markupSources(root);
  const deadline = options.deadline ?? Date.now() + BUDGET_MS3;
  const n = needlesOf(target, options.url, root, rarity);
  const known = target.source?.file && target.source.line ? sourcePath(target.source.file, root) : null;
  if (known && target.source?.line) {
    const from = target.source.line - 1;
    const file = sources.find((s) => s.rel === known);
    if (file) {
      const own = scoreFile(n, file, from, from + 200).sort((a, b) => b.score - a.score)[0];
      const index = own && own.score >= 2 ? own.index : from;
      return { known: { file: known, line: index + 1, snippet: snippetAt(file.lines, index), ...loopAround(file.lines, index) } };
    }
  }
  if (!n.id && !n.texts.length && !n.attrs.length && !n.classes.length) return null;
  const files = sources.map((file) => ({ file, score: fileScore(n, file) })).filter((f) => f.score > 0).sort((a, b) => b.score - a.score).slice(0, CANDIDATE_FILES);
  const list2 = [];
  for (const { file } of files) {
    if (Date.now() > deadline) break;
    const route = routeOf(n, file.rel);
    for (const c of scoreFile(n, file)) list2.push({ ...c, score: c.score + route.score, facts: /* @__PURE__ */ new Set([...c.facts, ...route.facts]) });
  }
  return { list: list2.sort((a, b) => b.score - a.score) };
}
function loopAround(lines, index) {
  const indent = (l) => /^\s*/.exec(l)?.[0].length ?? 0;
  const found = (i) => ({ loop: { line: i + 1, text: cut(lines[i].trim()) } });
  if (LOOP.test(lines[index] ?? "")) return found(index);
  let level = indent(lines[index] ?? "");
  for (let i = index - 1; i >= Math.max(0, index - LOOP_LINES) && level > 0; i--) {
    const line = lines[i];
    if (!line.trim() || indent(line) >= level) continue;
    if (LOOP.test(line)) return found(i);
    level = indent(line);
  }
  return {};
}
var LOOP = /\bforeach\s*\(|@foreach\b|@for\b|\{[#{]\s*#?each\b|\{%-?\s*for\b|\bv-for=|\*ngFor=|\bx-for=|\.each\s+do\b|\.each\s*\{|\.(map|forEach|flatMap)\(|\bfor\s*\(|\bfor\s+(\w+|\(.*?\))\s+(in|of)\b|\{\{-?\s*range\b/;
var LOOP_LINES = 40;
function cut(text) {
  return text.length > 100 ? `${text.slice(0, 99)}\u2026` : text;
}
function snippetAt(lines, index) {
  return lines.slice(Math.max(0, index - 2), index + 3).map((l) => l.length > 160 ? `${l.slice(0, 159)}\u2026` : l).join("\n");
}
function sourcePath(file, root) {
  const rel = isAbsolute(file) ? relPath(root, file) : file.replace(/^\.\//, "");
  if (rel.startsWith("..") || isAbsolute(rel)) return null;
  return existsSync7(join11(root, rel)) ? rel : null;
}
function componentFile(name, root, deadline = Date.now() + BUDGET_MS3, within) {
  if (!/^[A-Za-z_$][\w$]*$/.test(name)) return null;
  const declaration = new RegExp(
    `^\\s*(export\\s+(?:default\\s+)?)?(?:(?:async\\s+)?function\\s*\\*?\\s+${name}\\b|class\\s+${name}\\b|(?:const|let|var)\\s+${name}\\s*[:=])`
  );
  let best = null;
  const files = within ? [join11(root, within)] : sourceFiles(root);
  for (const file of files) {
    if (Date.now() > deadline) break;
    if (!/\.[jt]sx?$|\.mjs$/.test(file)) continue;
    let content;
    try {
      content = readFileSync8(file, "utf8");
    } catch {
      continue;
    }
    if (!content.includes(name)) continue;
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const m = declaration.exec(lines[i]);
      if (!m) continue;
      const score = (basename6(file).replace(/\.[^.]+$/, "") === name ? 2 : 0) + (m[1] ? 1 : 0);
      if (!best || score > best.score) best = { file, line: i + 1, score };
      break;
    }
  }
  return best ? { file: relPath(root, best.file), line: best.line } : null;
}
function withComponentFiles(job, root) {
  if (!searchable(root)) return job;
  const deadline = Date.now() + BUDGET_MS3;
  const fill = (target) => {
    const source = target.source;
    if (!source?.component || source.line) return target;
    const known = source.file ? sourcePath(source.file, root) : null;
    if (source.file && !known) return target;
    const found = componentFile(source.component, root, deadline, known ?? void 0);
    return found ? { ...target, source: { ...source, file: found.file, line: found.line } } : target;
  };
  const workspace = workspaceRoot(root);
  const declared = (name) => {
    const found = componentFile(name, workspace, deadline);
    return found ? { file: relPath(root, join11(workspace, found.file)), line: found.line } : null;
  };
  const local = (file) => {
    const path = join11(workspace, file);
    return existsSync7(path) ? relPath(root, path) : file;
  };
  const mention = (r) => {
    if (r.kind === "token") return r.source ? { ...r, source: { ...r.source, file: local(r.source.file) } } : r;
    if (r.kind === "element") return { ...r, target: fill(r.target) };
    if (r.kind === "unlisted") {
      const source2 = declared(r.name);
      return source2 ? { kind: "component", name: r.name, source: source2 } : r;
    }
    if (r.kind !== "component") return r;
    if (r.source) {
      const path = join11(workspace, r.source.file);
      return existsSync7(path) ? { ...r, source: { ...r.source, file: relPath(root, path) } } : r;
    }
    if (r.target?.source?.file) return { ...r, target: fill(r.target) };
    const source = declared(r.name);
    return source ? { ...r, source } : r;
  };
  const mentions = (refs) => refs?.length ? { references: refs.map(mention) } : {};
  const { changeSet } = job;
  const request = changeSet.request;
  return {
    ...job,
    changeSet: {
      ...changeSet,
      edits: changeSet.edits.map((e) => ({ ...e, target: fill(e.target) })),
      ...changeSet.fileTokens ? { fileTokens: changeSet.fileTokens.map((t) => ({ ...t, file: local(t.file) })) } : {},
      ...request ? {
        request: {
          ...request,
          target: fill(request.target),
          ...request.others ? { others: request.others.map(fill) } : {},
          ...request.kind === "comment" ? { thread: request.thread.map((m) => ({ ...m, ...mentions(m.references) })) } : mentions(request.references)
        }
      } : {}
    }
  };
}
function jobLocations(job, root) {
  if (!searchable(root)) return [];
  const targets = job.changeSet.request ? requestTargets(job.changeSet.request) : job.changeSet.edits.map((e) => e.target);
  markupSources(root);
  const deadline = Date.now() + BUDGET_MS3;
  const found = [];
  for (const target of targets) {
    const at = locate(target, root, { url: job.changeSet.page?.url, deadline });
    if (at) found.push({ target, at });
  }
  return found;
}
function loopNote(target, at) {
  if (!at.loop) return [];
  const where = at.loop.line === at.line ? "on this line" : `line ${at.loop.line}`;
  const ask = target.lookAlikes ? `: a change here reaches the ${target.lookAlikes} more like it on the page too, which this job leaves out: single this one out, then ask whether they get it too (*Look-alikes left out*)` : ": a change here reaches every element it renders";
  return ["", `  In a loop (\`${at.loop.text}\`, ${where})${ask}.`];
}
function whereSection(job, root, located = jobLocations(job, root)) {
  if (!searchable(root)) return "";
  const found = [];
  for (const { target, at } of located) {
    const snippet = (place) => [
      "",
      `  \`\`\`${extname6(place.file).slice(1) || "text"}`,
      ...place.snippet.split("\n").map((l) => `  ${l}`),
      "  ```"
    ];
    if (at.also)
      found.push(
        `- \`${target.path}\` \u2192 one of these two (the same markup in both; the page doesn't say which):`,
        "",
        `  \`${at.file}:${at.line}\`:`,
        ...snippet(at),
        "",
        `  \`${at.also.file}:${at.also.line}\`:`,
        ...snippet(at.also)
      );
    else found.push(`- \`${target.path}\` \u2192 \`${at.file}:${at.line}\`:`, ...loopNote(target, at), ...snippet(at));
  }
  if (!found.length) return "";
  return [
    "## Where the code probably is",
    "",
    "Pilot searched the project for these elements (by component, and by their classes, texts, attributes and parents together). Start there; if it isn't the right place (the text comes from a prop, a translation, a CMS), search as usual.",
    "",
    ...found
  ].join("\n");
}

// src/pool.ts
var MAX_JOBS = 20;
var MAX_AGE_MS = 24 * 60 * 60 * 1e3;
var SessionPool = class {
  constructor(folder, agent, file, now = Date.now) {
    this.folder = folder;
    this.agent = agent;
    this.file = file;
    this.now = now;
    this.sessions = this.fresh(savedSessions(folder, file).filter((s) => s.agent === agent));
  }
  folder;
  agent;
  file;
  now;
  sessions;
  busy = /* @__PURE__ */ new Set();
  waiters = /* @__PURE__ */ new Map();
  /** The sessions still usable (not retired), for tests and the log. */
  get kept() {
    return this.sessions;
  }
  /** A free session for a new job, else none (a new one starts). */
  take() {
    this.sessions = this.fresh(this.sessions);
    const free = this.sessions.find((s) => !this.busy.has(s.id));
    if (free) this.busy.add(free.id);
    return this.leaseOf(free?.id);
  }
  /** The session `id` for a follow-up of its job: when another job has it, once it's free. Not one of the pool's: just a lease on it. */
  async takeOwn(id) {
    while (this.busy.has(id)) await new Promise((resolve5) => this.waiters.set(id, [...this.waiters.get(id) ?? [], resolve5]));
    this.busy.add(id);
    return this.leaseOf(id);
  }
  leaseOf(resume) {
    let released = false;
    return {
      ...resume ? { resume } : {},
      release: (session) => {
        if (released) return;
        released = true;
        if (resume) this.free(resume);
        if (resume && session !== resume) this.sessions = this.sessions.filter((s) => s.id !== resume);
        if (session) {
          const known = this.sessions.find((s) => s.id === session);
          if (known) known.jobs++;
          else this.sessions.push({ agent: this.agent, id: session, jobs: 1, since: this.now() });
        }
        this.sessions = this.fresh(this.sessions);
        this.save();
      }
    };
  }
  free(id) {
    this.busy.delete(id);
    const next = this.waiters.get(id)?.shift();
    if (next) next();
  }
  /** Without the retired ones. */
  fresh(sessions) {
    return sessions.filter((s) => s.jobs < MAX_JOBS && this.now() - s.since < MAX_AGE_MS);
  }
  save() {
    try {
      const others = savedSessions(this.folder, this.file).filter((s) => s.agent !== this.agent);
      saveSessions(this.folder, [...others, ...this.sessions], this.file);
    } catch {
    }
  }
};

// src/prompt.ts
function jobPrompt(job, where = "", options = {}) {
  const body2 = job.attempt === 2 && job.issues?.length ? taskFollowUp(job) : job.attempt === 2 && (job.differences?.length || job.unnamed?.length) ? followUp(job) : job.answer && job.question ? answered(job) : formatPrompt(job.changeSet, options);
  return `${body2}${where ? `
${where}
` : ""}
---
${runFooter(job)}
`;
}
function runFooter(job) {
  const props = job.changeSet.request?.kind === "props";
  const { request, edits } = job.changeSet;
  const several = (request ? requestTargets(request) : edits).length > 1;
  return [
    skillOf(job) ? `When you're done, reply with your notes for the designer: ${notesFor(job)}. Pilot shows them to the designer in the element's thread.` : `When you're done, reply with your notes for the designer: ${notesFor(job)}. Concise, no headings ("Done." when there's nothing to add): Pilot shows them to the designer in a small box, and checks the page itself, so don't open a browser, start a dev server, or run builds or tests, and don't check your edit afterwards (no git diff, script or second read of the file): Pilot does.`,
    "",
    props ? "Put the props in a block at the very end of your reply, after your notes, as JSON:" : "If you ask the designer a question (only where this job says to), put it in a block at the very end of your reply, after your notes, as JSON:",
    "",
    "```pilot",
    props ? `{"props": [{"name": "tone", "type": "options", "options": ["light", "dark"], "default": "light", "description": "a few words, when the name doesn't say"}]}` : several ? '{"question": {"text": "One short sentence?", "choices": ["Your suggestion", "Another"], "element": 2}}' : '{"question": {"text": "One short sentence?", "choices": ["Your suggestion", "Another"]}}',
    "```",
    ...props ? ["", "`type` is one of `options`, `boolean`, `text`, `number`; `options` only for `options`."] : [],
    ...!props && several ? ["", "`element`: the number of the element it's about (its heading's), so the designer sees it there; leave it out when it's about all of them."] : [],
    "",
    ...conditionsAsk(job),
    // What runs were refused most, for nothing (a skill's checks): reading with `cat`, fetching the page with `curl`.
    "Read and search files with your own file tools, not shell commands (`cat`, `cd`, `grep`), and don't fetch or open the page (`curl`, a browser): Pilot checks it itself.",
    "",
    // Refused stays refused however it's put: a run tried `git show` five ways, a model round each.
    "If you were refused something you needed (a tool, a command, a website: it would have asked the designer, and no one can answer in this run), list it in that block as `refused`, and do without it: it stays refused however you put it, so don't retry it another way. Pilot tells the designer how to allow it, so don't explain that yourself:",
    "",
    "```pilot",
    `{"refused": [{"mcp": "the MCP server's name"}, {"command": "the command, as you ran it"}, {"web": "the site's domain"}, {"tool": "any other tool's name"}]}`,
    "```"
  ].join("\n");
}
function conditionsAsk(job) {
  const conditions = job.changeSet.edits.some((e) => e.changes.some((c) => c.condition && !c.condition.selector && !c.condition.media && !c.condition.container));
  if (!conditions) return [];
  return [
    "",
    "For each When condition you wrote, add `conditions` to that block (one block at the very end: every key in it), after you wrote them:",
    "",
    "```pilot",
    '{"conditions": [{"element": 1, "words": "the When, as given", "label": "group-hover", "selector": ".card:hover &"}]}',
    "```",
    "",
    "`element`: its heading's number. `label`: a short name for it in Pilot's menu, like a variant name (`group-hover`, `data-open`, `peer-invalid`): a label only, not a hint about the code, which follows the project's own way. `selector`: the CSS selector your code makes it, `&` for this element (`.card:hover &`, `&[data-open]`, `&:has(> :checked)`); `media` or `container` (the query) for a media or container query, with or without it."
  ];
}
function answered(job) {
  const meaning = job.answer ? sharedChoiceMeaning(job.answer) : null;
  return [
    "# Pilot: the designer answered your question",
    "",
    `You did this job and asked the designer: ${job.question?.text}`,
    "",
    "Their answer:",
    "",
    job.answer?.trim().split("\n").map((l) => `> ${l}`).join("\n"),
    "",
    ...meaning ? [`What that means for the code: ${meaning}`, ""] : [],
    "Do what's left of the job the way they answered, then reply with your notes. Pilot then checks it like any job. (Don't ask again: say anything still open in your notes.)",
    "",
    "The job, for reference:",
    "",
    formatPrompt(job.changeSet)
  ].join("\n");
}
function followUp(job) {
  const lines = ["# Pilot design edits: follow-up", ""];
  if (!job.differences?.length) {
    lines.push(
      "You applied this job, but didn't give back these conditions (When) in your `conditions`. Pilot keeps a condition only with the CSS your code makes it, so add each to that block, as asked below; don't change the code again:",
      "",
      ...(job.unnamed ?? []).map((u) => `- Element ${u.element}: ${JSON.stringify(u.words)}`)
    );
    return lines.join("\n");
  }
  lines.push(
    "You applied this job, but Pilot checked the page and these changes don't give the designer's value yet (the values are what the browser computes for the element):",
    ""
  );
  for (const d of job.differences ?? []) {
    const edit = job.changeSet.edits.find((e) => e.target.selector === d.selector);
    const where = edit ? `\`${edit.target.path}\` (selector \`${d.selector}\`${edit.target.text ? `, text "${edit.target.text}"` : ""})` : `\`${d.selector}\``;
    lines.push(`- ${where}: \`${d.property}\` should be \`${d.expected}\`, the page gives \`${d.actual ?? "?"}\`.`);
  }
  if (job.unnamed?.length)
    lines.push(
      "",
      "And give back these conditions (When) in your `conditions`, as asked below: Pilot keeps a condition only with the CSS your code makes it.",
      ...job.unnamed.map((u) => `- Element ${u.element}: ${JSON.stringify(u.words)}`)
    );
  lines.push(
    "",
    "Fix them: the usual causes are a rule that overrides yours (more specific, later, or in a media query), an edit in the wrong file or component, or a missed change. A media query, state or condition the project already had for a base change is meant to win where it applies (Pilot checks a base change only where it doesn't): keep it, don't flatten it. If you chose a different value on purpose (a token or the nearest step in the project's scale), keep it and say so in your notes. Pilot takes what the code gives after this."
  );
  if (job.changeSet.request?.kind === "comment")
    lines.push(
      "",
      "These edits came with the designer's comment, which was written after them. Where you did what the comment asked instead of an edit's value, that's right: keep it, don't switch to the edit's value, and say so in your notes."
    );
  return lines.join("\n");
}
function notesFor(job) {
  switch (job.changeSet.request?.kind) {
    case "comment":
      return skillOf(job) ? "your reply in the designer's comment thread, as the skill you used says to report (as long as it needs to be; Markdown shows)" : "your reply in the designer's comment thread, a small chat box: concise, like a chat message, a few short sentences at most, with what you changed or your answer";
    case "responsive":
      return "what changed at which widths, anything left for the designer";
    case "break-and-fix":
      return "what broke and how you fixed it, anything for the designer to decide";
    case "accessible":
      return "your reply in the designer's comment thread: what you changed, a short line per fix, grouped, each color change old \u2192 new; then anything for the designer to decide";
    case "props":
      return "one short sentence for the designer, like a chat message; the props go in `props`";
    default:
      return "values you approximated, anything you did differently";
  }
}
function taskFollowUp(job) {
  const request = job.changeSet.request;
  const target = `\`${request?.target.path ?? "the element"}\``;
  if (request?.kind === "comment")
    return [
      "# Pilot: props, follow-up",
      "",
      `You set the props the designer picked on ${target}, but Pilot read the instance on the page after hot reload, and these aren't what they picked yet:`,
      "",
      ...(job.issues ?? []).map((i) => `- ${i}`),
      "",
      "Fix them where this instance is written: the usual causes are another instance's line, a value the parent passes from a variable or data, or a default the prop falls back to. If one can't be set there, say why in your notes. Pilot takes what the code gives after this.",
      "",
      "The comment, for reference:",
      "",
      formatPrompt(job.changeSet)
    ].join("\n");
  const breakFix = request?.kind === "break-and-fix";
  const accessible = request?.kind === "accessible";
  const lines = [
    breakFix ? "# Pilot: break and fix, follow-up" : accessible ? "# Pilot: make accessible, follow-up" : "# Pilot: make responsive, follow-up",
    "",
    breakFix ? `You made ${target} hold up with odd content and reported it done, but Pilot's checks find these problems: its stress test (odd content put into a copy of the page) and its width check (the usual content, measured at each width, its look at the designer's width unchanged). If one comes from test content still in the code, remove it:` : accessible ? `You made ${target} accessible and reported it done, but Pilot's audit (and its comparison of every element's box at every width with before: the layout mustn't change) finds these problems:` : `You made ${target} responsive, but Pilot's width check (the page measured at each width) still finds these problems:`,
    "",
    ...(job.issues ?? []).map((i) => `- ${i}`),
    "",
    "Fix them from the code (no browser). If one is deliberate, keep it and say why in your notes. Pilot takes what the code gives after this.",
    "",
    "The task, for reference:",
    "",
    formatPrompt(job.changeSet)
  ];
  return lines.join("\n");
}
function skillOf(job) {
  const request = job.changeSet.request;
  if (request?.kind !== "comment" || job.attempt === 2 || job.answer) return void 0;
  const skill = request.thread.at(-1)?.skill;
  return skill && SKILL_NAME.test(skill) ? skill : void 0;
}

// src/run.ts
var SLOTS = 5;
var CANCEL_POLL_MS = 2e3;
var ACTIVITY_EVERY_MS = 15e3;
var RUN_TIMEOUT_MS = 20 * 6e4;
var WAIT_MS = 10 * 6e4;
var RunnerError = class extends Error {
};
var RunnerStopped = class extends Error {
};
async function startRunner(options) {
  const out = options.out ?? ((line) => process.stdout.write(`${line}
`));
  const choose = options.choose ?? (async () => 0);
  const project = options.cwd;
  if (!searchable(project)) {
    throw new RunnerError(`${project} isn't a project folder (no package.json or .git). Run npx usepilot in your project's folder.`);
  }
  if (!options.waitForAgent) markSetUp(project, options.configFile);
  let state = options.waitForAgent ? await readiness(options, choose) : { ready: await pickAgent(options, choose, out) };
  const first = state.ready?.cli ?? state.target;
  const agent = {
    id: randomUUID2(),
    label: `${first?.label ?? "Pilot"} \xB7 ${basename7(project)}`,
    folder: project,
    ...first ? { kind: first.kind } : {},
    ...state.ready ? {} : { setup: state.setup }
  };
  const bridge = new Bridge(agent, options.port ?? (Number(process.env.PILOT_PORT) || DEFAULT_BRIDGE_PORT));
  let origin;
  try {
    origin = await pickSite(bridge, options, out);
    if (options.signal?.aborted) throw new RunnerStopped("stopped");
  } catch (error) {
    await bridge.close();
    throw error;
  }
  await bridge.launch(origin);
  out(
    state.ready ? `Pilot is on ${origin}, every page, with ${state.ready.cli.label}. Send from the toolbar; jobs show here. Ctrl+C stops.` : `Pilot is on ${origin}, every page. ${setupLine(state.setup)}`
  );
  setImmediate(() => {
    warmSources(project);
    warmStyles(project);
  });
  const stop = new AbortController();
  const runs = /* @__PURE__ */ new Set();
  let picked = state.ready ?? null;
  const start = ({ cli, bin }) => {
    const checkFlags = options.bin ? void 0 : () => missingFlags(cli, bin).catch(() => null);
    void checkFlags?.().then((missing) => {
      if (missing?.length) out(outdatedNote(cli, missing));
    });
    const pool = new SessionPool(project, cli.kind, options.configFile);
    const slots = options.slots ?? SLOTS;
    for (let i = 0; i < slots; i++) {
      const loop = (async () => {
        while (!stop.signal.aborted) {
          let job = null;
          try {
            ({ job } = await bridge.wait(origin, WAIT_MS, stop.signal));
          } catch (error) {
            if (stop.signal.aborted) break;
            out(`The hub is unreachable (${error.message}); trying again.`);
            await sleep(2e3, stop.signal);
            continue;
          }
          if (job && !stop.signal.aborted) await runJob(job, { bridge, cli, bin, project, out, signal: stop.signal, pool, checkFlags });
        }
      })();
      runs.add(loop);
    }
  };
  let ready;
  if (state.ready) {
    start(state.ready);
    ready = Promise.resolve();
  } else {
    const waiting = (async () => {
      const poll = options.setupPollMs ?? SETUP_TICK_MS;
      let signingIn = null;
      let url;
      let signInError;
      const say = async (setup) => {
        const shown = signingIn ? { ...setup, state: "signing-in", canSignIn: false, ...url ? { url } : {} } : { ...setup, ...signInError ? { error: signInError } : {} };
        const label = `${state.target?.label ?? "Pilot"} \xB7 ${basename7(project)}`;
        if (JSON.stringify(agent.setup) === JSON.stringify(shown) && agent.label === label) return;
        const before = agent.setup;
        agent.setup = shown;
        agent.label = label;
        if (state.target) agent.kind = state.target.kind;
        else delete agent.kind;
        if (before?.state !== shown.state || before?.agent !== shown.agent || before?.error !== shown.error) out(setupLine(shown));
        await bridge.register().catch(() => {
        });
      };
      const lookEvery = options.setupPollMs ? 1 : Math.round(SETUP_POLL_MS / SETUP_TICK_MS);
      for (let tick = 1; !stop.signal.aborted && !state.ready; tick++) {
        await sleep(poll, stop.signal);
        if (stop.signal.aborted) return;
        const asked = !signingIn && state.setup?.canSignIn && state.target ? await bridge.signInAsked().catch(() => false) : false;
        if (asked && state.target && state.bin) {
          const cli2 = state.target;
          out(`Signing in to ${cli2.label}: its page opens in your browser.`);
          url = void 0;
          signInError = void 0;
          signingIn = (options.signIn ?? signIn)(cli2, state.bin, (u) => {
            url = u;
            if (state.setup) void say(state.setup);
          }).catch(() => {
          }).finally(() => {
            signingIn = null;
            signInError = `The sign-in didn't finish. Run ${cli2.signIn} in a terminal, then send again.`;
          });
        }
        if (!asked && tick % lookEvery !== 0) continue;
        state = await readiness(options, choose);
        if (state.ready) break;
        if (state.setup) await say(state.setup);
      }
      if (stop.signal.aborted || !state.ready) return;
      picked = state.ready;
      const { cli } = state.ready;
      agent.label = `${cli.label} \xB7 ${basename7(project)}`;
      agent.kind = cli.kind;
      delete agent.setup;
      await bridge.register().catch(() => {
      });
      out(`${cli.label} is ready: Pilot runs it for each job (the ones that waited go now).`);
      start(state.ready);
    })();
    runs.add(waiting);
    ready = waiting;
  }
  return {
    origin,
    get agent() {
      return picked?.cli ?? null;
    },
    ready,
    async close() {
      stop.abort();
      await Promise.allSettled(runs);
      await bridge.close();
    }
  };
}
var SETUP_POLL_MS = 3e3;
var SETUP_TICK_MS = 1e3;
var SIGN_IN_TIMEOUT_MS = 5 * 6e4;
async function readiness(options, choose) {
  const wanted = options.agent ?? savedAgent(options.cwd, options.configFile);
  if (wanted && options.bin) return { ready: { cli: AGENTS[wanted], bin: options.bin } };
  const found = await (options.detect ?? detectAgents)();
  const waitFor = (cli, it) => ({ target: cli, ...it ? { bin: it.bin } : {}, setup: setupFor(cli, it) });
  if (wanted) {
    const it = found.find((a) => a.kind === wanted);
    if (it?.signedIn) {
      if (options.agent) saveAgent(options.cwd, wanted, options.configFile);
      return { ready: { cli: AGENTS[wanted], bin: it.bin } };
    }
    return waitFor(AGENTS[wanted], it);
  }
  const signedIn = found.filter((a) => a.signedIn);
  if (signedIn.length) {
    const index = signedIn.length > 1 ? await choose("Which agent should Pilot run for this project?", signedIn.map((a) => AGENTS[a.kind].label)) : 0;
    const it = signedIn[index] ?? signedIn[0];
    saveAgent(options.cwd, it.kind, options.configFile);
    return { ready: { cli: AGENTS[it.kind], bin: options.bin ?? it.bin } };
  }
  const installed = found[0];
  if (installed) return waitFor(AGENTS[installed.kind], installed);
  return {
    setup: {
      state: "not-installed",
      command: `Install your coding agent's command-line tool and sign in: ${Object.values(AGENTS).map((cli) => `${cli.label}: ${installCommand(cli)}, then ${cli.signIn}`).join(". ")}.`
    }
  };
}
function setupFor(cli, found) {
  if (!found) return { state: "not-installed", agent: cli.label, command: `${installCommand(cli)}, then ${cli.signIn}` };
  return { state: "not-signed-in", agent: cli.label, command: cli.signIn, canSignIn: true };
}
function setupLine(setup) {
  if (!setup) return "";
  const name = setup.agent ?? "your coding agent";
  if (setup.state === "signing-in") return `Waiting for you to sign in to ${name} in the browser${setup.url ? ` (${setup.url})` : ""}.`;
  if (setup.error) return `! ${setup.error}`;
  if (setup.state === "not-signed-in")
    return `${name} isn't signed in: click Send in Pilot to sign in (its page opens in your browser), or run ${setup.command} in a terminal. Jobs wait until then.`;
  return setup.agent ? `${name}'s command-line tool isn't installed: ask your agent to install it, or run ${setup.command} in a terminal. Jobs wait until then.` : `${setup.command} (Or ask your agent to install its own.) Jobs wait until then.`;
}
async function signIn(cli, bin, onUrl) {
  let seen = "";
  const look = (chunk) => {
    seen += chunk;
    const url = /https:\/\/[^\s"'<>]+/.exec(seen)?.[0];
    if (url) onUrl(url);
  };
  await exec(bin, cli.login, { timeoutMs: SIGN_IN_TIMEOUT_MS, onStdout: look, onStderr: look });
}
async function pickAgent(options, choose, out) {
  const wanted = options.agent ?? savedAgent(options.cwd, options.configFile);
  if (wanted && options.bin) return { cli: AGENTS[wanted], bin: options.bin };
  const found = await (options.detect ?? detectAgents)();
  if (wanted) {
    const cli = AGENTS[wanted];
    const it = found.find((a) => a.kind === wanted);
    if (!it) throw new RunnerError(`${cli.label}'s command-line tool isn't installed. Install it (${installCommand(cli)}), sign in (${cli.signIn}), then run npx usepilot again.`);
    if (!it.signedIn) throw new RunnerError(`${cli.label} isn't signed in. Run ${cli.signIn}, then npx usepilot again.`);
    if (options.agent) saveAgent(options.cwd, wanted, options.configFile);
    return { cli, bin: it.bin };
  }
  const ready = found.filter((a) => a.signedIn);
  if (!ready.length) {
    const installed = found.map((a) => `${AGENTS[a.kind].label} isn't signed in: run ${AGENTS[a.kind].signIn}.`);
    throw new RunnerError(
      [
        "Pilot runs your coding agent's command-line tool, and none is ready here.",
        ...installed.length ? installed : Object.values(AGENTS).map((cli) => `- ${cli.label}: ${installCommand(cli)}, then ${cli.signIn}`),
        "Then run npx usepilot again."
      ].join("\n")
    );
  }
  const index = ready.length > 1 ? await choose("Which agent should Pilot run for this project?", ready.map((a) => AGENTS[a.kind].label)) : 0;
  const picked = ready[index] ?? ready[0];
  saveAgent(options.cwd, picked.kind, options.configFile);
  if (ready.length > 1) out(`${AGENTS[picked.kind].label} it is, for this project (npx usepilot --agent <name> changes it).`);
  return { cli: AGENTS[picked.kind], bin: options.bin ?? picked.bin };
}
async function pickSite(bridge, options, out) {
  if (options.url) {
    const origin = originOf(options.url);
    if (!origin) throw new RunnerError(`"${options.url}" isn't a page address. Pass your dev server's, e.g. http://localhost:5173.`);
    return originKey(origin);
  }
  const name = projectName(options.cwd);
  const told = /* @__PURE__ */ new Set();
  const say = (key, line) => {
    if (told.has(key)) return;
    told.add(key);
    out(line);
  };
  for (; ; ) {
    if (options.signal?.aborted) throw new RunnerStopped("stopped");
    const local = (await bridge.pages()).filter((p) => {
      try {
        return isLocalHost(new URL(p.origin).hostname);
      } catch {
        return false;
      }
    });
    const mine = local.find((p) => p.project === name);
    if (mine) return mine.origin;
    for (const page of local) {
      if (page.project)
        say(`${page.origin} ${page.project}`, `Pilot is open on ${page.origin} for ${page.project}, not ${name}: run npx usepilot in that project's folder for it.`);
      else
        say(
          page.origin,
          `Pilot is open on ${page.origin}, but its loader doesn't say which project it is (set up before 0.15). If it's this one, ask your agent to run npx ${PACKAGE_SPEC} update here, or start with npx usepilot --url ${page.origin}.`
        );
    }
    say("none", `Waiting for a page of ${name}: open your app in the browser (with its dev server running).`);
    await sleep(1e3, options.signal);
  }
}
function isEditorJob(job) {
  return !job.changeSet.request && !job.answer;
}
async function runJob(job, ctx) {
  const { bridge, cli, out } = ctx;
  const started = Date.now();
  out(`\u25B8 ${describeJob(job)}`);
  const stop = new AbortController();
  const onStop = () => stop.abort();
  ctx.signal.addEventListener("abort", onStop, { once: true });
  const watch = setInterval(() => {
    bridge.job(job.id).then((j) => {
      if (j?.status === "cancelled") stop.abort();
    }).catch(() => {
    });
  }, CANCEL_POLL_MS);
  let lease;
  let ended;
  try {
    if (ctx.pool && isEditorJob(job)) {
      const own = sessionOf(job.session);
      if (job.attempt !== 2) lease = ctx.pool.take();
      else if (own?.agent === cli.kind) lease = await ctx.pool.takeOwn(own.id);
    }
    const resume = lease ? lease.resume : sessionToResume(job, cli.kind);
    const known = !!lease?.resume && job.attempt !== 2;
    const prompt = await promptFor(job, ctx.project, cli, { guidelinesKnown: known });
    const images = newAttachments(job).map((f) => f.path).filter((p) => /\.(png|jpe?g|gif|webp)$/i.test(p));
    const active = activityOf(bridge, job.id);
    let result = await runAgent(ctx, prompt, { resume, images, signal: stop.signal, onOutput: active });
    if (!stop.signal.aborted && !result.reply && !signInProblem(result.error)) {
      result = await runAgent(ctx, known ? await promptFor(job, ctx.project, cli) : prompt, { images, signal: stop.signal, onOutput: active });
    }
    if (stop.signal.aborted) {
      ended = lease?.resume;
      out(`\u25A0 Stopped: ${describeJob(job)}`);
      return;
    }
    if (result.reply) ended = result.session;
    const seconds = Math.round((Date.now() - started) / 1e3);
    if (!result.reply) {
      const error = errorFor(cli, result.error, await ctx.checkFlags?.() ?? void 0);
      await bridge.done(job.id, void 0, void 0, void 0, { error });
      const said = (result.error ?? "").split("\n").map((l) => l.trim()).filter(Boolean).slice(-8);
      out(`\u2717 ${error.title}. ${error.detail}${said.length && !signInProblem(result.error) ? `
${said.map((l) => `  ${l}`).join("\n")}` : ""}`);
      return;
    }
    const reply = replyOf(result.reply);
    const session = result.session ? { agent: cli.kind, id: result.session } : void 0;
    const refused = refusedNote(cli, [...result.refused ?? [], ...reply.refused ?? []]);
    const notes = refused ? [reply.notes, refused.note].filter(Boolean).join("\n\n") : reply.notes;
    await bridge.done(job.id, notes, reply.question, reply.props, {
      session,
      ...refused?.allow ? { allow: refused.allow } : {},
      ...reply.conditions ? { conditions: reply.conditions } : {}
    });
    out(`\u2713 ${seconds}s \xB7 ${firstLine(reply.notes) || "Done."}`);
    if (refused) out(`! ${[refused.note, refused.allow].filter(Boolean).join(" ").replaceAll("**", "").replaceAll("`", "")}`);
  } catch (error) {
    if (!stop.signal.aborted) {
      const jobError = { title: `Pilot couldn't run ${cli.label}`, detail: error.message };
      await bridge.done(job.id, void 0, void 0, void 0, { error: jobError }).catch(() => {
      });
      out(`\u2717 ${jobError.title}: ${jobError.detail}`);
    }
  } finally {
    lease?.release(ended);
    clearInterval(watch);
    ctx.signal.removeEventListener("abort", onStop);
  }
}
function activityOf(bridge, jobId, every = ACTIVITY_EVERY_MS, now = Date.now) {
  let last = Number.NEGATIVE_INFINITY;
  return () => {
    if (now() - last < every) return;
    last = now();
    bridge.activity(jobId).catch(() => {
    });
  };
}
async function runAgent(ctx, prompt, options) {
  const { cli } = ctx;
  if (!existsSync8(ctx.bin)) return { error: `${cli.label}'s command-line tool isn't installed any more.` };
  options.onOutput?.();
  const run = await exec(ctx.bin, cli.args({ resume: options.resume, readDirs: [attachmentsDir()], images: options.images }), {
    cwd: ctx.project,
    input: prompt,
    signal: options.signal,
    timeoutMs: RUN_TIMEOUT_MS,
    ...options.onOutput ? { onStdout: options.onOutput } : {}
  });
  const parsed2 = cli.parse(run.stdout);
  if (!parsed2.reply && !parsed2.error) parsed2.error = run.stderr.trim().split("\n").slice(-3).join("\n") || `exit code ${run.code}`;
  if (!parsed2.reply && run.stderr && !parsed2.error?.includes(run.stderr.trim().slice(0, 40))) parsed2.error = `${parsed2.error}
${run.stderr.trim().slice(-500)}`;
  if (!parsed2.reply && !run.stderr.trim() && parsed2.error === NOTHING_PRINTED) parsed2.error = `${NOTHING_PRINTED} (exit code ${run.code}${run.killed ? ", stopped" : ""})`;
  return parsed2;
}
async function promptFor(job, project, cli, options = {}) {
  const j = withComponentFiles(job, project);
  const located = j.attempt === 2 ? [] : jobLocations(j, project);
  const where = j.attempt === 2 ? "" : [whereSection(j, project, located), factsSection(j, project, located.map((l) => l.at.file))].filter(Boolean).join("\n\n");
  const texts = (await attachmentBlocks(j)).flatMap((b) => b.type === "text" ? [b.text] : []);
  const skill = skillOf(j);
  return [...skill ? [cli.invokeSkill(skill)] : [], jobPrompt(j, where, options), ...texts].join("\n\n");
}
function sessionToResume(job, agent) {
  const request = job.changeSet.request;
  const own = sessionOf(job.session);
  const thread = request?.kind === "comment" ? sessionOf(request.session) : void 0;
  const session = (job.attempt === 2 || job.answer ? own : void 0) ?? thread ?? own;
  return session?.agent === agent ? session.id : void 0;
}
function replyOf(reply) {
  const blocks = [...reply.matchAll(/```pilot\s*\n([\s\S]*?)```/g)];
  const last = blocks.at(-1);
  let notes = reply;
  let data = {};
  if (last) {
    notes = reply.replace(last[0], "");
    try {
      data = JSON.parse(last[1] ?? "");
    } catch {
    }
  }
  notes = notes.trim();
  const refused = refusedOf(data.refused);
  const conditions = conditionResultsOf(data.conditions);
  return {
    notes: notes || void 0,
    question: questionOf(data.question),
    props: propsOf(data.props),
    ...refused.length ? { refused } : {},
    ...conditions ? { conditions } : {}
  };
}
function signInProblem(error) {
  return !!error && /not (logged|signed) in|log ?in required|please (run )?\/?login|authenticat|unauthori[sz]ed|\b401\b|api key/i.test(error);
}
function outdatedNote(cli, missing) {
  return [`! ${cli.label} needs an update to work with Pilot. In a terminal, run:`, `    ${cli.update}`, `  (This version doesn't support ${missing.join(", ")}, which Pilot uses.)`].join("\n");
}
function errorFor(cli, error, missing) {
  if (signInProblem(error)) return { title: `${cli.label} isn't signed in`, detail: `Run ${cli.signIn} in a terminal, then send again.` };
  if (missing?.length)
    return {
      title: `${cli.label} needs an update`,
      detail: `This version of ${cli.label} can't work with Pilot yet. In a terminal, run ${cli.update}, then send again.`
    };
  const lines = (error ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const telling = lines.find((l) => !l.startsWith(NOTHING_PRINTED)) ?? lines[0] ?? "It stopped without a reply.";
  return {
    title: `${cli.label} couldn't do this job`,
    detail: `${telling.slice(0, 300)} The terminal running npx usepilot has the details. Send again to retry.`
  };
}
function describeJob(job) {
  const request = job.changeSet.request;
  const follow = job.attempt === 2 ? "follow-up: " : job.answer ? "answer: " : "";
  if (request?.kind === "comment") {
    const latest = request.thread.at(-1)?.text.trim().replace(/\s+/g, " ") ?? "";
    return `${follow}comment on ${nameOf(request.target)}: "${latest.length > 60 ? `${latest.slice(0, 60)}\u2026` : latest}"`;
  }
  if (request) return `${follow}${request.kind} on ${requestTargets(request).map(nameOf).join(", ")}`;
  const changes = job.changeSet.edits.reduce((n, e) => n + e.changes.length + (e.texts?.length ?? 0) + (e.attributes?.length ?? 0), 0);
  return `${follow}${changes} change${changes === 1 ? "" : "s"} on ${job.changeSet.edits.map((e) => nameOf(e.target)).join(", ")}`;
}
function firstLine(text) {
  const line = text?.trim().split("\n")[0]?.trim() ?? "";
  return line.length > 160 ? `${line.slice(0, 160)}\u2026` : line;
}
function nameOf(target) {
  return target.text ? `${target.tag} "${target.text.length > 30 ? `${target.text.slice(0, 30)}\u2026` : target.text}"` : target.tag;
}
function sleep(ms, signal) {
  return new Promise((resolve5) => {
    const timer = setTimeout(resolve5, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve5();
      },
      { once: true }
    );
  });
}

// src/dev.ts
import { existsSync as existsSync9 } from "fs";
import { dirname as dirname7, join as join12 } from "path";
var RUNNER_ENV = "USEPILOT_RUNNER";
var STARTED = /* @__PURE__ */ Symbol.for("usepilot.devRunner");
var OFF_SAID_ENV = "USEPILOT_OFF_SAID";
function devGuard(env = process.env) {
  if (env.NODE_ENV === "production") return "Pilot doesn't start: NODE_ENV is production (Pilot only runs in development).";
  if (env.CI && env.CI !== "false" && env.CI !== "0") return "Pilot doesn't start in CI.";
  return null;
}
function startWithDevServer(options = {}) {
  const env = options.env ?? process.env;
  const out = options.out ?? ((line) => process.stdout.write(`[pilot] ${line}
`));
  const off = devGuard(env);
  if (off) {
    out(off);
    return null;
  }
  const global = globalThis;
  if (global[STARTED]) return global[STARTED];
  const parent = Number(env[RUNNER_ENV]);
  if (parent && parent !== process.pid && alive(parent)) return null;
  const project = projectFolder(options.cwd ?? process.cwd());
  if (!isSetUp(project, options.runner?.configFile ?? configFile(env))) {
    if (!env[OFF_SAID_ENV]) {
      out(`Pilot isn't set up for ${projectName(project)} on this computer, so it doesn't start. To use it: npx usepilot init (in ${project}).`);
      env[OFF_SAID_ENV] = "1";
    }
    return null;
  }
  env[RUNNER_ENV] = String(process.pid);
  let closed = false;
  const stop = new AbortController();
  const started = startRunner({
    cwd: project,
    out,
    waitForAgent: true,
    signal: stop.signal,
    ...options.url ? { url: options.url } : {},
    ...options.runner
  }).then(
    async (runner) => {
      if (!closed) return runner;
      await runner.close();
      return null;
    },
    (error) => {
      if (!(error instanceof RunnerStopped)) out(error instanceof RunnerError ? error.message : `Pilot couldn't start: ${error.message}`);
      return null;
    }
  );
  const handle2 = {
    started,
    async close() {
      if (closed) return;
      closed = true;
      if (global[STARTED] === handle2) delete global[STARTED];
      if (env[RUNNER_ENV] === String(process.pid)) delete env[RUNNER_ENV];
      stop.abort();
      await (await started)?.close();
    }
  };
  global[STARTED] = handle2;
  return handle2;
}
function projectFolder(dir) {
  for (let d = dir; ; d = dirname7(d)) {
    if (existsSync9(join12(d, "package.json"))) return d;
    if (dirname7(d) === d) return dir;
  }
}
function alive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
}

export {
  BRIDGE_VERSION,
  DEFAULT_BRIDGE_PORT,
  FORK_REPO,
  PACKAGE_SPEC,
  AGENTS,
  installCommand,
  isAgentKind,
  agentFromEnv,
  detectAgents,
  configFile,
  saveAgent,
  markSetUp,
  projectName,
  shownPath,
  relPath,
  RunnerError,
  startRunner,
  startWithDevServer
};
