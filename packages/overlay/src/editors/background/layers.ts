import { splitTopLevel } from "../../dom/declared.ts";
import { type BgLayer, formatBackground, parseBackground } from "./background.ts";

/**
 * A background's layers as the background-image panels read and write them (the owner's call, 2026-12-02): each
 * layer is its image and its own size, position and repeat, all set in its panel, nowhere else. Written as the
 * longhands, never the `background` shorthand (which would reset bg-color): background-image lists the images,
 * and each of the others is one value when every layer has the same (`background-size: cover`, Tailwind's
 * `bg-cover`), else a list, an entry per layer (`cover, auto`). Read from the same longhands (a page's shorthand
 * comes as them too), or from the shorthand itself when only it has them (one with a var(), which the browser
 * doesn't take apart).
 */

export const SHORTHAND = "background";
export const IMAGE = "background-image";

/** The longhands of a layer's own values, and the value each takes with nothing set (what a list fills in). */
export const OPTIONS = {
  size: { property: "background-size", initial: "auto" },
  position: { property: "background-position", initial: "0% 0%" },
  repeat: { property: "background-repeat", initial: "repeat" },
} as const;
export type LayerOption = keyof typeof OPTIONS;
export const OPTION_NAMES = Object.keys(OPTIONS) as LayerOption[];
export const LONGHANDS = OPTION_NAMES.map((o) => OPTIONS[o].property);

/** One layer: its image and its own values ("" where it sets none). */
export interface BgEntry {
  image: BgLayer;
  size: string;
  position: string;
  repeat: string;
}

/** A layer of an image alone. */
export const entryOf = (image: BgLayer): BgEntry => ({ image, size: "", position: "", repeat: "" });

/** What reads as set nothing: CSS's own value, however it's written (`auto auto`, `left top`, `repeat repeat`). */
function isInitial(option: LayerOption, value: string): boolean {
  const v = value.trim().toLowerCase().replace(/\s+/g, " ");
  if (option === "size") return v === "auto" || v === "auto auto";
  if (option === "repeat") return v === "repeat" || v === "repeat repeat";
  return /^(?:0(?:%|px)? 0(?:%|px)?|left top|top left)$/.test(v);
}

/**
 * A position as the select names it: the browser writes keywords in pairs (`center center`, `left top`); the
 * presets are Tailwind's (`center`, `top left`, `left`).
 */
export function presetPosition(value: string): string {
  const words = value.trim().toLowerCase().split(/\s+/);
  if (words.length !== 2 || !words.every((w) => /^(?:left|right|top|bottom|center)$/.test(w))) return value.trim();
  const vertical = words.find((w) => w === "top" || w === "bottom");
  const horizontal = words.find((w) => w === "left" || w === "right");
  return [vertical, horizontal].filter(Boolean).join(" ") || "center";
}

/** Each layer's own value of `option`, from its longhand's list (CSS repeats a shorter one). */
function optionsOf(option: LayerOption, list: string, count: number): string[] {
  const parts = list.trim() ? splitTopLevel(list, ",").map((p) => p.trim()) : [];
  return Array.from({ length: count }, (_, i) => {
    const v = parts.length ? (parts[i % parts.length] as string) : "";
    if (!v || isInitial(option, v)) return "";
    return option === "position" ? presetPosition(v) : v;
  });
}

/**
 * The layers, from what the element declares: background-image and the option longhands, or, when there's no
 * background-image but a shorthand, the shorthand's (see the module comment). `none`: background-image: none.
 */
export function readLayers(declared: (property: string) => string): BgEntry[] | "none" {
  let images = declared(IMAGE);
  let lists: Record<LayerOption, string> = {
    size: declared(OPTIONS.size.property),
    position: declared(OPTIONS.position.property),
    repeat: declared(OPTIONS.repeat.property),
  };
  const short = declared(SHORTHAND);
  if (!images.trim() && short.trim()) ({ images, lists } = splitShorthand(short));
  const layers = parseBackground(images);
  if (layers === "none") return "none";
  if (!layers) return [];
  const per = Object.fromEntries(OPTION_NAMES.map((o) => [o, optionsOf(o, lists[o], layers.length)])) as Record<LayerOption, string[]>;
  return layers.map((image, i) => ({ image, size: per.size[i] ?? "", position: per.position[i] ?? "", repeat: per.repeat[i] ?? "" }));
}

/**
 * The longhands' values for these layers: background-image's list, and each option as one value when every layer
 * has the same, else a list with CSS's own value where a layer sets none. "" for an option no layer sets, or,
 * `whole` (written over the page's shorthand, which "" would leave applying), CSS's own value, and `none` for no
 * layers left.
 */
export function writeLayers(entries: BgEntry[] | "none", { whole = false } = {}): Record<string, string> {
  const unset = (option: LayerOption) => (whole ? OPTIONS[option].initial : "");
  if (entries === "none" || (whole && !entries.length)) {
    return { [IMAGE]: "none", ...Object.fromEntries(OPTION_NAMES.map((o) => [OPTIONS[o].property, unset(o)])) };
  }
  const out: Record<string, string> = { [IMAGE]: formatBackground(entries.map((e) => e.image)) };
  for (const option of OPTION_NAMES) {
    const values = entries.map((e) => e[option]);
    const { property, initial } = OPTIONS[option];
    out[property] = values.every((v) => !v)
      ? unset(option)
      : values.every((v) => v === values[0])
        ? (values[0] as string)
        : values.map((v) => v || initial).join(", ");
  }
  return out;
}

const IMAGE_FUNCTION = /^(?:url|(?:repeating-)?(?:linear|radial|conic)-gradient|-webkit-image-set|image-set|cross-fade|element|paint)\(/i;
const REPEAT = /^(?:repeat-x|repeat-y|repeat|space|round|no-repeat)$/i;
const POSITION_PART = /^(?:left|right|top|bottom|center|-?\d*\.?\d+(?:[a-z]+|%)?|(?:calc|min|max|clamp)\(.*\))$/is;

/**
 * A shorthand's images and its size, position and repeat lists, read from its text (its var()s keep the browser
 * from taking it apart). A layer with no image it can tell (the color alone, a lone var()) isn't one.
 */
function splitShorthand(text: string): { images: string; lists: Record<LayerOption, string> } {
  const images: string[] = [];
  const lists: Record<LayerOption, string[]> = { size: [], position: [], repeat: [] };
  for (const layer of splitTopLevel(text.trim(), ",")) {
    const tokens = splitTopLevel(layer.trim(), " ")
      .flatMap((t) => (t.includes("(") ? [t] : t.split(/(\/)/)))
      .map((t) => t.trim())
      .filter(Boolean);
    const image = tokens.find((t) => IMAGE_FUNCTION.test(t) || /^none$/i.test(t));
    if (!image) continue;
    const rest = tokens.filter((t) => t !== image);
    const slash = rest.indexOf("/");
    const before = slash < 0 ? rest : rest.slice(0, slash);
    const after = slash < 0 ? [] : rest.slice(slash + 1);
    images.push(image);
    lists.position.push(before.filter((t) => POSITION_PART.test(t)).join(" "));
    lists.size.push(after.filter((t) => /^(?:auto|cover|contain)$/i.test(t) || POSITION_PART.test(t)).join(" "));
    lists.repeat.push(rest.filter((t) => REPEAT.test(t)).join(" "));
  }
  const join = (values: string[]) => (values.some(Boolean) ? values.join(", ") : "");
  return { images: images.join(", "), lists: { size: join(lists.size), position: join(lists.position), repeat: join(lists.repeat) } };
}
