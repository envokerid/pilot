import { frozenCopy, inFrame, labelOf, measure } from "./widths.ts";

/**
 * Pilot's stress test (pilot-break-and-fix): odd but realistic content put
 * into its copy of the page (scripts off: the page itself never changes), the
 * element measured at each width with it, as the width check measures (sticking
 * out of the viewport, spilling out of its parent, clipped, overlapping), plus
 * what images do (a frame that changes size, a stretched image). Only what the
 * odd content breaks: problems the usual content has at that width too are
 * left out, and an ellipsis is the fix working (truncation, a line clamp).
 *
 * Run before the job (what the agent starts from: BreakFixRequest.found) and
 * after it (what's left goes back once). Each kind of content is tried on its
 * own, on a fresh clone of the element, so one doesn't hide another.
 */

/** A kind of odd content, and what it does to the element (in the copy). */
interface Scenario {
  id: string;
  /** How a problem's line starts: "With long text". */
  name: string;
  /** Its name on its own, in the replay's picker: "Long text". */
  label: string;
  /** Only when the element has what it changes (images). */
  applies(root: Element): boolean;
  /** Puts it in; what it put in, for the replay to show ("Each text 3 times as long: …"). */
  apply(root: Element, doc: Document): string;
}

/** A long word with no spaces, as URLs, emails and IDs are. */
const LONG_WORD = "https://example.com/products/2026/an-unusually-long-product-name-without-any-spaces";
/** Images of odd shapes: plain SVGs of that size (load at once, no network). */
const svg = (w: number, h: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#8a8f98"/></svg>`)}`;
const WIDE = svg(2400, 300);
const TALL = svg(300, 2400);
/** A source that fails to load, as a broken or missing image does. */
const BROKEN = "data:image/png;base64,broken";
/** Most items a list gets in all (as many again as it has, twice, up to this many added). */
const MAX_ADDED = 120;

/**
 * The text nodes the element shows as content (not in scripts or styles), with something in them. Not the
 * interface's own words: a button's, a label's, an option's, a navigation's links are written for the space they
 * have, not content that varies (a "Follow" button made 80 characters long broke a row that was fine). A menu's
 * items can grow in number though: many more items still applies there.
 */
function textNodes(root: Element): Text[] {
  const out: Text[] = [];
  const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const parent = n.parentElement;
    const tag = parent?.tagName.toLowerCase();
    if (tag === "script" || tag === "style") continue;
    if (parent?.closest("button, label, summary, option, select, nav, [role=button], [role=tab], [role=menuitem], [role=navigation]")) continue;
    if ((n.nodeValue ?? "").trim()) out.push(n as Text);
  }
  return out;
}

/** `text` made at least three times as long, 80 characters at least: its own words again (400 at most). */
function lengthen(text: string): string {
  const t = text.trim();
  const target = Math.min(400, Math.max(t.length * 3, 80));
  let out = t;
  while (out.length < target) out = `${out} ${t}`;
  return out;
}

const images = (root: Element) => Array.from(root.querySelectorAll("img")).concat(root.tagName === "IMG" ? [root as HTMLImageElement] : []);

/** Elements with a background image from a URL (not a gradient). */
function backgrounds(root: Element): HTMLElement[] {
  const win = root.ownerDocument.defaultView as Window;
  return [root, ...Array.from(root.querySelectorAll("*"))].filter((el) => /url\(/.test(win.getComputedStyle(el).backgroundImage)) as HTMLElement[];
}

/** Swaps the element's images for `src`: how many it swapped. */
function swapImages(root: Element, src: string): number {
  const all = images(root);
  const bgs = backgrounds(root);
  for (const img of all) {
    img.removeAttribute("srcset");
    img.removeAttribute("sizes");
    img.closest("picture")?.querySelectorAll("source").forEach((s) => s.remove());
    img.setAttribute("src", src);
  }
  for (const el of bgs) el.style.backgroundImage = `url("${src}")`;
  return all.length + bgs.length;
}

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
/** A text as the replay quotes it: its start, when it's long. */
const quote = (text: string, max = 60) => `“${text.length > max ? `${text.slice(0, max).trimEnd()}…` : text}”`;

const SCENARIOS: Scenario[] = [
  {
    id: "long-text",
    name: "long text",
    label: "Long text",
    applies: (root) => textNodes(root).length > 0,
    apply: (root) => {
      const nodes = textNodes(root);
      const first = (nodes[0]?.nodeValue ?? "").trim();
      for (const node of nodes) node.nodeValue = lengthen(node.nodeValue ?? "");
      return `${count(nodes.length, "text")} made 3 times as long, 80 characters at least: ${quote(first)} → ${quote(lengthen(first))}`;
    },
  },
  {
    id: "long-word",
    name: "a long word with no spaces (a URL)",
    label: "Long word (URL)",
    applies: (root) => textNodes(root).length > 0,
    apply: (root) => {
      const nodes = textNodes(root);
      for (const node of nodes) node.nodeValue = `${(node.nodeValue ?? "").trim()} ${LONG_WORD}`;
      return `${quote(LONG_WORD, 120)} after ${nodes.length === 1 ? "the text" : `each of ${count(nodes.length, "text")}`}`;
    },
  },
  {
    id: "many-items",
    name: "many more items",
    label: "Many items",
    applies: (root) => lists(root).length > 0,
    apply: (root) => {
      let added = 0;
      const had: number[] = [];
      for (const { items } of lists(root)) {
        const last = items.at(-1) as Element;
        const more = Math.min(items.length * 2, MAX_ADDED - added);
        for (let i = 0; i < more; i++) last.after(items[i % items.length]?.cloneNode(true) as Element);
        had.push(items.length);
        added += more;
        if (added >= MAX_ADDED) break;
      }
      return `${count(added, "item")} added, copies of its own (${had.length === 1 ? `a list of ${had[0]}` : `${had.length} lists, of ${had.join(", ")}`})`;
    },
  },
  {
    id: "broken-images",
    name: "images that fail to load",
    label: "Broken images",
    applies: (root) => images(root).length + backgrounds(root).length > 0,
    apply: (root) => `${count(swapImages(root, BROKEN), "image")} swapped for one that fails to load`,
  },
  {
    id: "wide-images",
    name: "very wide images",
    label: "Wide images",
    applies: (root) => images(root).length + backgrounds(root).length > 0,
    apply: (root) => `${count(swapImages(root, WIDE), "image")} swapped for one 2400×300`,
  },
  {
    id: "tall-images",
    name: "very tall images",
    label: "Tall images",
    applies: (root) => images(root).length + backgrounds(root).length > 0,
    apply: (root) => `${count(swapImages(root, TALL), "image")} swapped for one 300×2400`,
  },
];

/** The kinds of odd content, in the order they're tried: their ids and names for the replay's picker. */
export const STRESS_SCENARIOS: ReadonlyArray<{ id: string; label: string }> = SCENARIOS.map(({ id, label }) => ({ id, label }));

/** Repeated items: two or more children alike (same tag and classes), the element's own lists and those inside it. */
function lists(root: Element): Array<{ items: Element[] }> {
  const out: Array<{ items: Element[] }> = [];
  for (const parent of [root, ...Array.from(root.querySelectorAll("*"))]) {
    const groups = new Map<string, Element[]>();
    for (const child of Array.from(parent.children)) {
      const key = `${child.tagName}.${child.className}`;
      groups.set(key, [...(groups.get(key) ?? []), child]);
    }
    const biggest = [...groups.values()].sort((a, b) => b.length - a.length)[0];
    if (biggest && biggest.length >= 2) out.push({ items: biggest });
  }
  return out;
}

/** What Pilot's stress test found: each problem at each width, and what it tried. */
export interface StressResult {
  /** `With long text, at 375 and 768px: …`, the same problem's widths together. */
  lines: string[];
  /** How many problems (lines leave some out, counted). */
  count: number;
  /** For the agent and the designer: what it put in, at which widths. */
  tested: string;
  /** The first problem's content and width: where the replay opens. None without problems. */
  first?: { scenario: string; width: number };
  /** Tested in the copy it was given (else the page loaded from its URL, which can't be shown again). */
  copied: boolean;
}

/** Most problems listed (the rest counted), and per kind of content. */
const MAX_LINES = 24;
const PER_SCENARIO = 4;
/** A frame changing size by more than this, and this share, with odd images: the layout jumps. */
const JUMP_PX = 8;
const JUMP_SHARE = 0.1;

/** An image's frame (an `<img>`'s box, or an element with a background image) at one width: to tell what odd images do to it. */
interface Frame {
  w: number;
  h: number;
  stretched: boolean;
}

/** A problem odd content makes: its key (the same with any content), and its line. */
export interface StressProblem {
  key: string;
  text: string;
}

/**
 * The element in a copy, ready to be tested: each element in it keyed (KEY,
 * carried by its clones: an item added has its model's), and a clean clone to
 * start each kind of content from. The steps below are the stress test's,
 * and the replay's (checks/replay.ts): what it shows is what was measured.
 */
export interface StressRig {
  selector: string;
  pristine: Element;
  keyOf(el: Element, i: number): string;
}

/** The usual content's problems and image frames at a width: what odd content's are compared with. */
export interface Usual {
  problems: Set<string>;
  frames: Map<string, Frame>;
}

export function rig(doc: Document, selector: string): StressRig | null {
  const first = doc.querySelector(selector);
  if (!first) return null;
  const all = [first, ...Array.from(first.querySelectorAll("*"))];
  all.forEach((el, i) => el.setAttribute(KEY, String(i)));
  return { selector, pristine: first.cloneNode(true) as Element, keyOf: (el, i) => el.getAttribute(KEY) ?? `+${i}` };
}

/** The element back as it was (a fresh clone of it). */
export function restore(doc: Document, r: StressRig): Element {
  const fresh = r.pristine.cloneNode(true) as Element;
  (doc.querySelector(r.selector) as Element).replaceWith(fresh);
  return fresh;
}

/** The usual content measured at `width` (the frame laid out there; the element as it was). */
export function usualAt(doc: Document, r: StressRig, width: number): Usual {
  const m = measure(doc, r.selector, width, r.keyOf);
  return { problems: new Set(m.problems.map((p) => p.key)), frames: framesOf(doc.querySelector(r.selector) as Element) };
}

/** The kind of content `id` put into a fresh clone of the element: what it put in; null when it doesn't apply (no images). */
export async function putIn(doc: Document, r: StressRig, id: string): Promise<string | null> {
  const scenario = SCENARIOS.find((s) => s.id === id);
  if (!scenario) return null;
  // Told on the element in the page (a background image is a computed style: none on a detached clone).
  const fresh = restore(doc, r);
  if (!scenario.applies(fresh)) return null;
  const put = scenario.apply(fresh, doc);
  await imagesSettled(fresh);
  return put;
}

/** The kinds of content that apply to the element (images only where there are some); the element left as it was. */
export function scenariosFor(doc: Document, r: StressRig): string[] {
  const el = restore(doc, r);
  return SCENARIOS.filter((s) => s.applies(el)).map((s) => s.id);
}

/**
 * What the odd content in the element breaks at `width` (the frame laid out
 * there): the width check's problems the usual content doesn't have, and an
 * image frame that jumps or stretches. An ellipsis is the fix working.
 */
export function oddProblems(doc: Document, r: StressRig, width: number, usual: Usual | undefined): StressProblem[] {
  const out: StressProblem[] = [];
  const m = measure(doc, r.selector, width, r.keyOf);
  for (const p of m.problems) {
    if (p.text.includes("(ellipsis)") || usual?.problems.has(p.key)) continue;
    out.push(p);
  }
  const root = doc.querySelector(r.selector) as Element;
  for (const [key, frame] of framesOf(root)) {
    const was = usual?.frames.get(key);
    const label = labelOf(frameElement(doc, key) ?? root, false);
    if (was && jumps(was, frame)) out.push({ key: `jump:${key}`, text: `${label}'s frame changes size (${was.w}×${was.h} → ${frame.w}×${frame.h}): give it a fixed size or aspect ratio.` });
    if (frame.stretched && !was?.stretched) out.push({ key: `stretch:${key}`, text: `${label} stretches the image out of shape (object-fit: fill).` });
  }
  return out;
}

/** The elements a problem is about, in the copy (by their keys: `parent:3`, `overlap:2:4`), to outline them. */
export function problemElements(doc: Document, key: string): Element[] {
  return key
    .split(":")
    .slice(1)
    .flatMap((k) => Array.from(doc.querySelectorAll(`[${KEY}="${CSS.escape(k)}"]`)));
}

/**
 * The stress test of `selector` at `widths` (see the module's comment), in
 * `html`, a copy of the page (frozenCopy: the one kept for the replay), the
 * page now by default. Null when the copy doesn't have it.
 */
export async function stressTest(url: string, selector: string, widths: readonly number[], html: string = frozenCopy()): Promise<StressResult | null> {
  return inFrame(
    url,
    selector,
    async (doc, at, source) => {
      const r = rig(doc, selector);
      if (!r) return null;
      // The usual content's problems and image frames, at each width: what odd content doesn't add.
      const usual = new Map<number, Usual>();
      for (const width of widths) {
        await at(width);
        usual.set(width, usualAt(doc, r, width));
      }
      // Each problem once, with the widths it shows at.
      const found = new Map<string, { scenario: Scenario; text: string; widths: number[] }>();
      const tried: string[] = [];
      for (const scenario of SCENARIOS) {
        if ((await putIn(doc, r, scenario.id)) === null) continue;
        tried.push(scenario.name);
        for (const width of widths) {
          await at(width);
          for (const p of oddProblems(doc, r, width, usual.get(width))) {
            const id = `${scenario.id}|${p.key}`;
            const there = found.get(id);
            if (there) there.widths.push(width);
            else found.set(id, { scenario, text: p.text, widths: [width] });
          }
        }
      }
      // The element as it was, for whatever runs next in this frame.
      restore(doc, r);
      // A few per kind of content (many items spilling read alike), the rest counted.
      const lines: string[] = [];
      for (const scenario of SCENARIOS) {
        const mine = [...found.values()].filter((f) => f.scenario === scenario);
        for (const { text, widths: ws } of mine.slice(0, PER_SCENARIO)) lines.push(`With ${scenario.name}, at ${widthList(ws)}: ${text}`);
        if (mine.length > PER_SCENARIO) lines.push(`With ${scenario.name}: ${mine.length - PER_SCENARIO} more like these.`);
      }
      const listed = lines.slice(0, MAX_LINES);
      if (lines.length > MAX_LINES) listed.push(`…and ${lines.length - MAX_LINES} more.`);
      const firstHit = [...found.values()][0];
      return {
        lines: listed,
        count: found.size,
        tested: `${tried.join(", ")}; at ${widthList([...widths])}`,
        ...(firstHit ? { first: { scenario: firstHit.scenario.id, width: Math.min(...firstHit.widths) } } : {}),
        copied: source === "copy",
      };
    },
    html,
  );
}

const KEY = "data-pilot-stress";

/** `375px`, `375 and 768px`, `375, 768 and 1440px`. */
function widthList(widths: number[]): string {
  const ws = [...new Set(widths)].sort((a, b) => a - b);
  if (ws.length === 1) return `${ws[0]}px`;
  return `${ws.slice(0, -1).join(", ")} and ${ws.at(-1)}px`;
}

function frameElement(doc: Document, key: string): Element | null {
  return doc.querySelector(`[${KEY}="${key}"]`);
}

/** The image frames in the element (by key): their size, and whether an `<img>` is drawn out of its shape. */
function framesOf(root: Element): Map<string, Frame> {
  const out = new Map<string, Frame>();
  const win = root.ownerDocument.defaultView as Window;
  const shown = (el: Element) => el.getClientRects().length > 0;
  for (const img of images(root)) {
    const key = img.getAttribute(KEY);
    if (!key || !shown(img)) continue;
    const r = img.getBoundingClientRect();
    const fit = win.getComputedStyle(img).objectFit;
    const natural = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0;
    const box = r.height ? r.width / r.height : 0;
    const stretched = fit === "fill" && natural > 0 && box > 0 && Math.abs(box - natural) / natural > 0.05;
    if (!out.has(key)) out.set(key, { w: Math.round(r.width), h: Math.round(r.height), stretched });
  }
  for (const el of backgrounds(root)) {
    const key = el.getAttribute(KEY);
    if (!key || !shown(el) || out.has(key)) continue;
    const r = el.getBoundingClientRect();
    out.set(key, { w: Math.round(r.width), h: Math.round(r.height), stretched: false });
  }
  return out;
}

function jumps(a: Frame, b: Frame): boolean {
  const d = (x: number, y: number) => Math.abs(x - y) > JUMP_PX && Math.abs(x - y) > Math.max(x, y) * JUMP_SHARE;
  return d(a.w, b.w) || d(a.h, b.h);
}

/** The element's images loaded or failed (data URIs: at once), half a second at most. */
async function imagesSettled(root: Element): Promise<void> {
  const pending = images(root).filter((img) => !img.complete);
  if (!pending.length) return;
  await Promise.race([
    Promise.all(pending.map((img) => new Promise<void>((r) => (img.addEventListener("load", () => r(), { once: true }), img.addEventListener("error", () => r(), { once: true }))))),
    new Promise((r) => setTimeout(r, 500)),
  ]);
}
