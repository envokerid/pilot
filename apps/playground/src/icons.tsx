import { render } from "preact";
import { useState } from "preact/hooks";
import tokensCss from "../../../packages/overlay/src/ui/styles/tokens.css?raw";
import { ICONS, Icon, type IconName } from "../../../packages/overlay/src/ui/components/Icon/Icon.tsx";
import "../../../packages/overlay/src/ui/styles/tokens.css";

// The icon gallery (icons.html): every icon in Pilot's set, drawn as the overlay draws it, with its SVG to copy,
// for the owner to redraw them. Copied as hex (the tokens' values, currentColor as contrast-high: what a design
// tool takes) or as written in Icon.tsx (tokens and currentColor).

/** The tokens' values, from tokens.css: `--plt-color-accent` → `#1CF69E`. */
const TOKENS = new Map([...tokensCss.matchAll(/(--plt-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1] as string, (m[2] as string).trim()]));
const resolve = (value: string): string =>
  value.replace(/var\((--plt-[\w-]+)\)/g, (all, name: string) => (TOKENS.has(name) ? resolve(TOKENS.get(name) as string) : all));
/** contrast-high: the color the one-color icons mostly take, from the text around them. */
const CURRENT = resolve("var(--plt-color-contrast-high)");

type Colors = "hex" | "tokens";

/** An icon's SVG, as a file: the overlay's own markup without its class and aria, its colors as asked. */
function markup(svg: SVGSVGElement, colors: Colors): string {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.removeAttribute("class");
  copy.removeAttribute("aria-hidden");
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  let text = copy.outerHTML;
  if (colors === "hex") text = resolve(text).replaceAll("currentColor", CURRENT);
  return text;
}

/**
 * Text to the clipboard, from a click: a selected textarea and the copy command first, which works where the
 * Clipboard API is refused (an embedded browser, like the app's browser pane: "Document is not focused"), then
 * the API. Whether it was copied.
 */
async function writeClipboard(text: string): Promise<boolean> {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  let done = false;
  try {
    done = document.execCommand("copy");
  } catch {}
  area.remove();
  if (done) return true;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

const NAMES =Object.keys(ICONS) as IconName[];
const sizeOf = (name: IconName) => {
  const { size } = ICONS[name] as { size: number | [number, number] };
  return typeof size === "number" ? `${size}×${size}` : `${size[0]}×${size[1]}`;
};

function Tile({ name, colors }: { name: IconName; colors: Colors }) {
  const [copied, setCopied] = useState<"" | "Copied" | "Couldn't copy">("");
  const copy = async (e: MouseEvent) => {
    const svg = (e.currentTarget as HTMLElement).closest(".tile")?.querySelector<SVGSVGElement>(".tile-actual svg");
    if (!svg) return;
    const done = await writeClipboard(markup(svg, colors));
    setCopied(done ? "Copied" : "Couldn't copy");
    setTimeout(() => setCopied(""), 1200);
  };
  return (
    <li class="tile">
      <div class="tile-preview">
        <div class="tile-large">
          <Icon name={name} />
        </div>
        <div class="tile-actual" title="Actual size">
          <Icon name={name} />
        </div>
      </div>
      <div class="tile-info">
        <code class="tile-name">{name}</code>
        <span class="tile-size">{sizeOf(name)}</span>
      </div>
      <button type="button" class="tile-copy" onClick={copy}>
        {copied || "Copy SVG"}
      </button>
    </li>
  );
}

function Gallery() {
  const [query, setQuery] = useState("");
  const [colors, setColors] = useState<Colors>("hex");
  const shown = NAMES.filter((n) => n.includes(query.trim().toLowerCase()));
  return (
    <main class="gallery">
      <header class="gallery-header">
        <p class="gallery-eyebrow">
          <a href="/">Playground</a> · Icons
        </p>
        <h1>Icons</h1>
        <p class="gallery-lead">
          Every icon in <code>ICONS</code> (<code>packages/overlay/src/ui/components/Icon/Icon.tsx</code>), at 4× and at its own size. {NAMES.length} icons.
        </p>
        <div class="gallery-controls">
          <input
            class="gallery-search"
            type="search"
            placeholder="Filter by name"
            value={query}
            onInput={(e) => setQuery((e.currentTarget as HTMLInputElement).value)}
          />
          <fieldset class="gallery-colors">
            <legend>Copy colors as</legend>
            <label>
              <input type="radio" name="colors" checked={colors === "hex"} onChange={() => setColors("hex")} /> Hex
            </label>
            <label>
              <input type="radio" name="colors" checked={colors === "tokens"} onChange={() => setColors("tokens")} /> Tokens
            </label>
          </fieldset>
        </div>
        <p class="gallery-note">
          {colors === "hex"
            ? `Hex: tokens become their values, and currentColor becomes contrast-high (${CURRENT}).`
            : "Tokens: as written in Icon.tsx, with var(--plt-…) and currentColor."}
        </p>
      </header>
      <ul class="gallery-grid">
        {shown.map((name) => (
          <Tile key={name} name={name} colors={colors} />
        ))}
      </ul>
      {!shown.length && <p class="gallery-empty">No icon matches “{query}”.</p>}
    </main>
  );
}

render(<Gallery />, document.getElementById("app") as HTMLElement);
