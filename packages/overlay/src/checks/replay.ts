import { oddProblems, problemElements, putIn, restore, rig, scenariosFor, type StressRig, usualAt } from "./stress.ts";
import { openCopy } from "./widths.ts";

/**
 * Pilot's stress test shown again, for the designer to see what it did
 * (pilot-break-and-fix's "See what Pilot tried": StressReplay). Not an
 * illustration: a copy of the page in a frame the designer sees (scripts off,
 * as the test's), and the test's own steps (checks/stress.ts: the same
 * content put in, the same measuring, the same comparison with the usual
 * content), at one width at a time. Before is the copy the test ran in
 * before the job (kept: checks/copies.ts); Now, the page as it is. The
 * problems it measures are outlined in the copy. The page itself never
 * changes.
 */
export class Replay {
  private doc: Document | null = null;
  private r: StressRig | null = null;
  /** One step at a time: picks made quickly wait for the one before. */
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private readonly frame: HTMLIFrameElement) {}

  /** `html` in the frame, the element found: the kinds of content that apply to it; null when the copy doesn't have it. */
  load(html: string, selector: string): Promise<string[] | null> {
    return this.step(async () => {
      this.doc = null;
      this.r = null;
      const doc = await openCopy(this.frame, selector, html);
      const r = doc && rig(doc, selector);
      if (!doc || !r) return null;
      this.doc = doc;
      this.r = r;
      return scenariosFor(doc, r);
    });
  }

  /**
   * The element at `width` with `scenario`'s content (null: the usual content),
   * its problems outlined in `color`: their lines, and what was put in.
   */
  show(scenario: string | null, width: number, color: string): Promise<ReplayView | null> {
    return this.step(async () => {
      const { doc, r } = this;
      if (!doc || !r) return null;
      restore(doc, r);
      await this.at(width);
      const usual = usualAt(doc, r, width);
      const put = scenario ? await putIn(doc, r, scenario) : null;
      if (scenario) await this.at(width);
      const problems = scenario ? oddProblems(doc, r, width, usual) : [];
      flag(doc, problems.flatMap((p) => problemElements(doc, p.key)), color);
      this.reveal(doc, r.selector);
      return { problems: problems.map((p) => p.text), put };
    });
  }

  private step<T>(fn: () => Promise<T>): Promise<T> {
    const next = this.queue.then(fn, fn);
    this.queue = next.catch(() => {});
    return next;
  }

  /** The frame laid out at `width`, as the test's (`inFrame`'s `at`). */
  private async at(width: number): Promise<void> {
    this.frame.style.width = `${width}px`;
    // Two frames, a tenth of a second at most (a hidden tab has none): layout reads below force it anyway.
    await Promise.race([new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), new Promise((r) => setTimeout(r, 100))]);
  }

  /** The copy scrolled to the element (the copy's own window: the page doesn't move). */
  private reveal(doc: Document, selector: string): void {
    const el = doc.querySelector(selector);
    const win = doc.defaultView;
    if (!el || !win) return;
    const rect = el.getBoundingClientRect();
    win.scrollTo(win.scrollX + rect.left - 16, win.scrollY + rect.top - 16);
  }
}

export interface ReplayView {
  /** The problems measured, as the test's lines say them. */
  problems: string[];
  /** What was put in ("3 texts made 3 times as long…"); null for the usual content. */
  put: string | null;
}

const FLAG = "data-pilot-flag";

/** Outlines `elements` in the copy (its own stylesheet, written once), and only them. */
function flag(doc: Document, elements: Element[], color: string): void {
  for (const el of Array.from(doc.querySelectorAll(`[${FLAG}]`))) el.removeAttribute(FLAG);
  if (!doc.getElementById("pilot-flag-style")) {
    const style = doc.createElement("style");
    style.id = "pilot-flag-style";
    style.textContent = `[${FLAG}] { outline: 2px solid var(--pilot-flag) !important; outline-offset: 0 !important; }`;
    doc.head.append(style);
  }
  doc.documentElement.style.setProperty("--pilot-flag", color);
  for (const el of elements) el.setAttribute(FLAG, "");
}
