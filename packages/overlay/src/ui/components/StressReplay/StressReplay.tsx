import { useEffect, useRef, useState } from "preact/hooks";
import type { StressTried } from "../../../bridge/session.ts";
import { loadCopy } from "../../../checks/copies.ts";
import { Replay, type ReplayView } from "../../../checks/replay.ts";
import { STRESS_SCENARIOS } from "../../../checks/stress.ts";
import { FRAME_HEIGHT, frozenCopy, PROBE_NAME } from "../../../checks/widths.ts";
import { px } from "../../px.ts";
import { renderMarkdown } from "../CommentWidget/markdown.tsx";
import { PropertyPanel } from "../PropertyPanel/PropertyPanel.tsx";
import { PropertyRow } from "../PropertyRow/PropertyRow.tsx";
import { PropertySelect } from "../PropertySelect/PropertySelect.tsx";

interface StressReplayProps {
  tried: StressTried;
  /** What it opens beside: the comment box. */
  beside(): DOMRect | null;
  onClose(): void;
}

/** Wider than the dialog's panels: it shows a page. */
const WIDTH = 340;
/** The view's height (the copy scaled to the view's width, scrolled to the element). */
const VIEW_HEIGHT = 220;
const BEFORE = "Before";
const NOW = "Now";
const USUAL = "Usual content";

/**
 * "See what Pilot tried", under Pilot's line in a pilot-break-and-fix reply:
 * the stress test shown again (checks/replay.ts), so the designer sees what
 * Pilot did rather than taking its word. A copy of the page, scaled into the
 * panel and scrolled to the element: Before (the copy tested before the job,
 * kept) or Now (the page as it is), with the content picked put in (or the
 * usual), at the width picked, the problems Pilot measures outlined, their
 * lines under it, and what it put in. Opens on the first problem found.
 * The look is plain for the owner's review.
 */
export function StressReplay({ tried, beside, onClose }: StressReplayProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const replay = useRef<Replay | null>(null);
  const [page, setPage] = useState(tried.before ? BEFORE : NOW);
  const [element, setElement] = useState(0);
  const [scenario, setScenario] = useState<string | null>(tried.first?.scenario ?? STRESS_SCENARIOS[0]?.id ?? null);
  const [width, setWidth] = useState(tried.first?.width ?? tried.widths[0] ?? tried.designerWidth);
  // The kinds of content that apply to the element in the copy shown (null while it opens), or why it can't be shown.
  const [scenarios, setScenarios] = useState<string[] | null>(null);
  const [failed, setFailed] = useState("");
  const [view, setView] = useState<ReplayView | null>(null);
  const [viewWidth, setViewWidth] = useState(WIDTH - 32);
  const selector = tried.selectors[element] ?? tried.selectors[0] ?? "";

  // The copy in the frame: Before's kept one, or the page now.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    setViewWidth(viewRef.current?.clientWidth || WIDTH - 32);
    replay.current ??= new Replay(frame);
    let gone = false;
    setScenarios(null);
    setFailed("");
    setView(null);
    void (async () => {
      const html = page === BEFORE ? await loadCopy(tried.job) : frozenCopy();
      if (gone) return;
      if (!html) return setFailed("This browser no longer has the copy Pilot tested before the job (it keeps the latest few). Now shows the page as it is.");
      const found = await replay.current?.load(html, selector);
      if (gone) return;
      if (!found) return setFailed(`The element isn't in ${page === BEFORE ? "the copy" : "the page"} (\`${selector}\`).`);
      setScenarios(found);
    })();
    return () => {
      gone = true;
    };
  }, [page, selector]);

  // The content and width picked, in the copy.
  const shown = scenario && scenarios?.includes(scenario) ? scenario : null;
  useEffect(() => {
    if (!scenarios || !replay.current || !viewRef.current) return;
    let gone = false;
    const color = getComputedStyle(viewRef.current).getPropertyValue("--plt-color-red").trim() || "red";
    void replay.current.show(shown, width, color).then((v) => {
      if (!gone) setView(v);
    });
    return () => {
      gone = true;
    };
  }, [scenarios, shown, width]);

  const labelOf = (id: string) => STRESS_SCENARIOS.find((s) => s.id === id)?.label ?? id;
  const idOf = (label: string) => STRESS_SCENARIOS.find((s) => s.label === label)?.id ?? null;
  const scale = viewWidth / width;
  const status = failed || (!scenarios ? "Opening Pilot's copy of the page…" : "");

  return (
    <PropertyPanel
      title="What Pilot tried"
      width={WIDTH}
      beside={beside}
      onClose={onClose}
      footer={view?.put ? <span>Put in: {view.put}.</span> : shown ? null : <span>The usual content: the element as it is.</span>}
    >
      {tried.selectors.length > 1 && (
        <PropertyRow label="Element">
          <PropertySelect
            label="Element"
            value={`Element ${element + 1}`}
            options={tried.selectors.map((_, i) => `Element ${i + 1}`)}
            clearable={false}
            onChange={(v) => setElement(Math.max(0, Number(v.replace(/\D/g, "")) - 1))}
          />
        </PropertyRow>
      )}
      <PropertyRow label="Page">
        <PropertySelect
          label="Page"
          value={page}
          options={tried.before ? [BEFORE, NOW] : [NOW]}
          hintFor={(v) => (v === BEFORE ? "the job" : v === NOW ? "as it is" : undefined)}
          clearable={false}
          onChange={setPage}
        />
      </PropertyRow>
      <PropertyRow label="Content">
        <PropertySelect
          label="Content"
          value={shown ? labelOf(shown) : USUAL}
          options={[USUAL, ...(scenarios ?? STRESS_SCENARIOS.map((s) => s.id)).map(labelOf)]}
          separateFrom={scenarios?.length ? labelOf(scenarios[0] as string) : undefined}
          clearable={false}
          onChange={(v) => setScenario(idOf(v))}
        />
      </PropertyRow>
      <PropertyRow label="Width">
        <PropertySelect
          label="Width"
          value={`${width}px`}
          options={tried.widths.map((w) => `${w}px`)}
          hintFor={(v) => (v === `${tried.designerWidth}px` ? "yours" : undefined)}
          clearable={false}
          onChange={(v) => setWidth(Number.parseInt(v, 10))}
        />
      </PropertyRow>
      <div class="stress-view" ref={viewRef} style={{ height: px(VIEW_HEIGHT) }} data-status={status ? "" : undefined}>
        <iframe
          ref={frameRef}
          name={PROBE_NAME}
          title="Pilot's copy of the page"
          sandbox="allow-same-origin"
          tabIndex={-1}
          style={{ height: px(FRAME_HEIGHT), transform: `scale(${scale})` }}
        />
        {status && <div class="stress-status">{renderMarkdown(status)}</div>}
      </div>
      {!status && view && (
        <div class="stress-found" aria-live="polite">
          {!shown ? null : view.problems.length ? (
            view.problems.map((p, i) => (
              <div key={i} class="stress-problem">
                {renderMarkdown(p)}
              </div>
            ))
          ) : (
            <p class="stress-fine">Nothing breaks at {width}px.</p>
          )}
        </div>
      )}
    </PropertyPanel>
  );
}
