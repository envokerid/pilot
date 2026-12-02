import { splitTopLevel } from "../../dom/declared.ts";
import { type BgLayer, layerText, parseLayer } from "./background.ts";

/**
 * The `background` shorthand as the background-image panels read and write it (the owner's model, 2026-12-02,
 * transition's: a panel sets its own layer, the rows set a longhand on their own, and neither edits the other).
 * Each layer is its image and what the panel sets for it alone (position, size, repeat); the color is the
 * shorthand's, in its last layer. What a panel doesn't edit (a layer's attachment, origin and clip) is kept as
 * written, and a layer Pilot can't read whole is custom: its CSS as text.
 */

export const SHORTHAND = "background";
export const IMAGE = "background-image";

/** The longhands a row sets on its own, for every layer: written again after the shorthand, which resets them. */
export const ROW_LONGHANDS = ["background-size", "background-position", "background-repeat"] as const;
export type RowLonghand = (typeof ROW_LONGHANDS)[number];

/**
 * Every longhand the shorthand resets that's set on its own (a row, bg-color, bg-clip, or the page's), written
 * again after it. Not background-image: the shorthand's layers are the images.
 */
export const AGAIN = ["background-color", ...ROW_LONGHANDS, "background-clip", "background-origin", "background-attachment"] as const;

/** A layer's own values (what its panel sets): "" where it sets none. */
export interface LayerOptions {
  position: string;
  size: string;
  repeat: string;
}
export type LayerOption = keyof LayerOptions;

/** One layer: its image, its own values, and what the panel doesn't edit, as written (`fixed`, `content-box`). */
export interface BgEntry extends LayerOptions {
  image: BgLayer;
  extra: string;
}

export const NO_OPTIONS: LayerOptions = { position: "", size: "", repeat: "" };

const IMAGE_FUNCTION = /^(?:url|(?:repeating-)?(?:linear|radial|conic)-gradient|-webkit-image-set|image-set|cross-fade|element|paint)\(/i;
const REPEAT = /^(?:repeat-x|repeat-y|repeat|space|round|no-repeat)$/i;
const ATTACHMENT = /^(?:scroll|fixed|local)$/i;
const BOX = /^(?:border-box|padding-box|content-box|text)$/i;
const POSITION_WORD = /^(?:left|right|top|bottom|center)$/i;
const SIZE_WORD = /^(?:auto|cover|contain)$/i;
const AMOUNT = /^(?:-?\d*\.?\d+(?:[a-z]+|%)?|(?:calc|min|max|clamp|var)\(.*\))$/is;

/** The shorthand's layers (`none`: an image of none, the whole value) and its color, "" for none. */
export function parseShorthand(text: string): { entries: BgEntry[] | "none"; color: string } {
  const layers = splitTopLevel(text.trim(), ",").map((l) => l.trim());
  let color = "";
  const last = layers.length - 1;
  const entries: BgEntry[] = [];
  let none = false;
  layers.forEach((layer, i) => {
    let tokens = tokensOf(layer);
    // The color, only in the last layer: a color written out, or a lone var() (tokens' way, as bg-color reads it).
    if (i === last) {
      const found = tokens.filter(isColor);
      const lone = tokens.length === 1 && /^var\(/i.test(tokens[0] as string) ? (tokens[0] as string) : null;
      if (found.length === 1 || lone) {
        color = (found[0] ?? lone) as string;
        tokens = tokens.filter((t) => t !== color);
      }
    }
    if (!tokens.length) return; // a color alone: no image layer
    const entry = parseEntry(tokens);
    if (entry === "none") none = layers.length === 1;
    else entries.push(entry ?? { image: { type: "custom", text: tokens.join(" ").replace(/ \/ /g, " / ") }, ...NO_OPTIONS, extra: "" });
  });
  return { entries: none ? "none" : entries, color };
}

/** A layer's parts, `/` a part of its own (`center/cover` → center, /, cover). */
function tokensOf(layer: string): string[] {
  return splitTopLevel(layer, " ")
    .flatMap((t) => (/^url\(|\(/.test(t) ? [t] : t.split(/(\/)/)))
    .map((t) => t.trim())
    .filter(Boolean);
}

/** A layer Pilot reads (null: custom; "none": an image of none with nothing else). */
function parseEntry(tokens: string[]): BgEntry | "none" | null {
  let image: BgLayer | "none" | null = null;
  const position: string[] = [];
  const size: string[] = [];
  const repeat: string[] = [];
  const attachment: string[] = [];
  const boxes: string[] = [];
  let afterSlash = false;
  for (const t of tokens) {
    if (t === "/") {
      if (afterSlash || !position.length) return null;
      afterSlash = true;
    } else if (afterSlash && size.length < 2 && (SIZE_WORD.test(t) || AMOUNT.test(t))) size.push(t);
    else if (/^none$/i.test(t) || IMAGE_FUNCTION.test(t)) {
      if (image) return null;
      image = /^none$/i.test(t) ? "none" : (parseLayer(t) ?? { type: "custom", text: t });
    } else if (REPEAT.test(t)) repeat.push(t.toLowerCase());
    else if (ATTACHMENT.test(t)) attachment.push(t.toLowerCase());
    else if (BOX.test(t)) boxes.push(t.toLowerCase());
    else if (!afterSlash && (POSITION_WORD.test(t) || AMOUNT.test(t)) && position.length < 4) position.push(t);
    else return null;
  }
  // A position, then its size, together; a repeat of one or two words.
  if (afterSlash && !size.length) return null;
  if (repeat.length > 2 || attachment.length > 1 || boxes.length > 2) return null;
  // What CSS sets with nothing written is left out: it reads as set otherwise.
  const pos = position.join(" ");
  const options: LayerOptions = {
    position: /^0(?:%|px)? 0(?:%|px)?$|^left top$|^top left$/i.test(pos) ? "" : pos,
    size: /^auto(?: auto)?$/i.test(size.join(" ")) ? "" : size.join(" "),
    repeat: /^repeat(?: repeat)?$/.test(repeat.join(" ")) ? "" : repeat.join(" "),
  };
  const kept = [...attachment.filter((a) => a !== "scroll"), ...(boxes.join(" ") === "padding-box border-box" ? [] : boxes)];
  if (image === "none" || !image) {
    // No image: none, when nothing else is set (a layer of none with a size is custom).
    return !options.position && !options.size && !options.repeat && !kept.length ? "none" : null;
  }
  // An image Pilot doesn't write (custom): the whole layer, as text.
  if (image.type === "custom") return null;
  return { image, ...options, extra: kept.join(" ") };
}

/** A color written out (a hex, a color function, a name the browser takes as one), not a keyword of the layers'. */
function isColor(text: string): boolean {
  if (/^#[\da-f]{3,8}$/i.test(text)) return true;
  if (/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)\(/i.test(text)) return true;
  if (!/^[a-z]+$/i.test(text) || REPEAT.test(text) || ATTACHMENT.test(text) || POSITION_WORD.test(text) || SIZE_WORD.test(text)) return false;
  if (/^(?:none|transparent|currentcolor)$/i.test(text)) return !/^none$/i.test(text);
  try {
    return typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("color", text);
  } catch {
    return false;
  }
}

/** A layer as the shorthand writes it: its image, its position (`0% 0%` when only a size is set), size, repeat, the rest. */
export function entryText(entry: BgEntry): string {
  if (entry.image.type === "custom") return entry.image.text.trim();
  const parts = [layerText(entry.image)];
  if (entry.position || entry.size) parts.push(entry.position || "0% 0%");
  if (entry.size) parts.push("/", entry.size);
  if (entry.repeat) parts.push(entry.repeat);
  if (entry.extra) parts.push(entry.extra);
  return parts.join(" ");
}

/** The shorthand's value: the layers, the color in the last one (alone when there are none). "" for nothing. */
export function formatShorthand(entries: BgEntry[] | "none", color: string): string {
  const layers = entries === "none" ? ["none"] : entries.map(entryText).filter(Boolean);
  if (color) {
    if (layers.length) layers[layers.length - 1] += ` ${color}`;
    else layers.push(color);
  }
  return layers.join(", ");
}

/** Whether a layer sets something of its own the longhand background-image can't hold. */
export function hasOptions(entry: BgEntry): boolean {
  return entry.image.type !== "custom" && !!(entry.position || entry.size || entry.repeat || entry.extra);
}

/** A layer of background-image (the longhand): its image alone. */
export const entryOf = (image: BgLayer): BgEntry => ({ image, ...NO_OPTIONS, extra: "" });
