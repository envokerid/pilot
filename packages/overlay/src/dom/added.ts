import type { ElementTarget } from "@pilot/protocol";
import { domChildren } from "./domTree.ts";
import { describeElement, findTarget } from "./target.ts";

/**
 * What a comment's job added to the page: elements the agent put in, which
 * may not show (empty, or shown only in a state: a closed menu's items), so
 * the reply's **Show in DOM** selects them and opens the DOM tree on them.
 *
 * Told by what's there, never by the comment's words ("add", "another"…),
 * so it's the same for every ask and every agent: when the job is sent,
 * Pilot notes the elements around the thread's ones (`aroundOf`: each one's
 * parent, and what's inside it), and after the reply compares
 * (`addedSince`). Elements are counted by where they sit, their tags from
 * the parent down (`ul>li`), not their classes: an agent restyling with
 * classes adds nothing, and a hot reload that replaces the nodes neither.
 * Plain data, saved with the job: the page may reload before the reply.
 */
export interface Around {
  /** Where to look: each thread element's parent (the body for a top-level one), found again by its target. */
  scopes: ElementTarget[];
  /** Per scope: how many elements sit at each place (`li`, `ul>li`) inside it. */
  counts: Array<Record<string, number>>;
}

/** How deep inside a scope Pilot looks, and at most how many elements: a parent can hold the whole page. */
const DEPTH = 8;
const MAX = 3000;

/** The elements inside `scope` (scripts, styles and Pilot left out), each with its place: its tags from the scope down. */
function placed(scope: Element): Array<[Element, string]> {
  const out: Array<[Element, string]> = [];
  const walk = (el: Element, chain: string, depth: number) => {
    for (const child of domChildren(el)) {
      if (out.length >= MAX) return;
      const place = chain ? `${chain}>${child.tagName.toLowerCase()}` : child.tagName.toLowerCase();
      out.push([child, place]);
      if (depth < DEPTH) walk(child, place, depth + 1);
    }
  };
  walk(scope, "", 1);
  return out;
}

/** The parents to watch for `elements`: each one's, once (the outermost when one holds another). */
function scopesOf(elements: Element[]): Element[] {
  const parents = [...new Set(elements.map((e) => (e.parentElement && e.parentElement !== document.documentElement ? e.parentElement : e)))];
  return parents.filter((p) => !parents.some((q) => q !== p && q.contains(p)));
}

/** What's around `elements` now (see Around), and the elements themselves, to tell new nodes apart while the page isn't reloaded. */
export function aroundOf(elements: Array<Element | null>): { around: Around; present: WeakSet<Element> } {
  const scopes = scopesOf(elements.filter((e): e is Element => !!e?.isConnected));
  const present = new WeakSet<Element>();
  const counts = scopes.map((scope) => {
    const count: Record<string, number> = {};
    for (const [el, place] of placed(scope)) {
      present.add(el);
      count[place] = (count[place] ?? 0) + 1;
    }
    return count;
  });
  return { around: { scopes: scopes.map(describeElement), counts }, present };
}

/**
 * The elements added since `around`, outermost only (a wrapper added with
 * its content is the wrapper), in the page's order. Where a place has more
 * elements than before, the new ones are those that weren't there (`present`,
 * while the page wasn't reloaded); else, the last ones there.
 */
export function addedSince(around: Around, present?: WeakSet<Element>): Element[] {
  const added: Element[] = [];
  around.scopes.forEach((target, i) => {
    const scope = findTarget(target);
    if (!scope) return;
    const before = around.counts[i] ?? {};
    const byPlace = new Map<string, Element[]>();
    for (const [el, place] of placed(scope)) byPlace.set(place, [...(byPlace.get(place) ?? []), el]);
    for (const [place, els] of byPlace) {
      const more = els.length - (before[place] ?? 0);
      if (more <= 0) continue;
      const fresh = present ? els.filter((e) => !present.has(e)) : [];
      added.push(...(fresh.length === more ? fresh : els.slice(-more)));
    }
  });
  const outermost = added.filter((e) => !added.some((o) => o !== e && o.contains(e)));
  return outermost.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
}
