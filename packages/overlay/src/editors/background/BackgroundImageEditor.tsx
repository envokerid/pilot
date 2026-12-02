import { useRef, useState } from "preact/hooks";
import { parseValue } from "../../css/values.ts";
import { Icon } from "../../ui/components/Icon/Icon.tsx";
import { LayerList } from "../../ui/components/LayerList/LayerList.tsx";
import { PropertyInputText } from "../../ui/components/PropertyInputText/PropertyInputText.tsx";
import { PropertyRow } from "../../ui/components/PropertyRow/PropertyRow.tsx";
import { PropertySelect } from "../../ui/components/PropertySelect/PropertySelect.tsx";
import { ColorChip } from "../../ui/components/ColorChip/ColorChip.tsx";
import { shownColor } from "../color/shownColor.ts";
import { declaredOf, isMixed, pageOf } from "../declared.ts";
import { DIRECTION_ICONS, POSITION_ICONS } from "../mask/MaskImageEditor.tsx";
import { angleText, POSITIONS, type Position, stepAngle, stopText } from "../mask/mask.ts";
import { stepField } from "../step.ts";
import type { PropertyEditor, PropertyEditorProps } from "../types.ts";
import {
  asType,
  BG_DIRECTIONS,
  BG_TYPES,
  type BgDirection,
  type BgLayer,
  type BgType,
  fileName,
  formatBackground,
  impliedPositions,
  layerText,
  NEW_LAYER,
  parseBackground,
  placeStop,
  type Stop,
  urlText,
  withStop,
} from "./background.ts";
import { BACKGROUND_ROWS, LayerOptionRows, OPTION_OF, rowOf } from "./BackgroundRows.tsx";
import {
  AGAIN,
  type BgEntry,
  entryOf,
  entryText,
  formatShorthand,
  hasOptions,
  IMAGE,
  type LayerOption,
  parseShorthand,
  ROW_LONGHANDS,
  type RowLonghand,
  SHORTHAND,
} from "./shorthand.ts";

/** A stop's position parses, steps and drags as a length or percentage that can be negative: text-indent's kind (mask-image's stops'). */
const STOP = "text-indent";

/** What each gradient type looks like in its select: the accent fading out, as mask-image's samples. */
const TYPE_SAMPLES: Partial<Record<BgType, string>> = {
  "linear-gradient": "linear-gradient(to bottom, var(--plt-color-accent), transparent)",
  "radial-gradient": "radial-gradient(var(--plt-color-accent), transparent)",
};

/**
 * A layer previewed in a 12px frame (mask-image's): a gradient drawn as it is, an image as itself (covering
 * the frame; with no url yet, its type's icon). Custom has its own icon (the image's, in the light text color: a
 * custom layer may be anything), none mask-image's.
 */
function BgSwatch({ layer }: { layer: BgLayer | "none" }) {
  if (layer === "none") return <Icon name="mask-none" />;
  if (layer.type === "custom") return <Icon name="bg-custom" />;
  if (layer.type === "image" && !layer.url) return <Icon name="bg-image" />;
  const image = layer.type === "image" ? (layer.url ? urlText(layer.url) : "") : layerText(layer);
  return (
    <span class="bg-swatch" aria-hidden="true">
      {image && <span class="bg-fill" style={{ backgroundImage: image }} />}
    </span>
  );
}

const typeOf = (layer: BgLayer | "none"): BgType => (layer === "none" ? "none" : layer.type);

/** A url typed with its `url(…)` and quotes: the url alone. */
function urlOf(text: string): string {
  const t = text.trim();
  const inner = /^url\(\s*(.*?)\s*\)$/is.exec(t)?.[1] ?? t;
  return /^(["']).*\1$/s.test(inner) ? inner.slice(1, -1) : inner;
}

/**
 * The layers and the rows, as the editor reads them (the owner's model, 2026-12-02, transition's: two separate
 * things):
 * - the layers are the `background` shorthand's when the element has one (the page's or Pilot's), each with what
 *   its panel set (position, size, repeat); else background-image's (Tailwind's `bg-[url(…)]`, `bg-linear-*`),
 *   with nothing of their own;
 * - a row is its longhand set on its own (rowOf): Pilot's, or the page's when its shorthand doesn't give it
 *   (Tailwind's `bg-cover`).
 */
function read(props: PropertyEditorProps) {
  const short = declaredOf(props, SHORTHAND);
  const row = (property: string) => rowOf(props, property);
  if (short) {
    const { entries, color } = parseShorthand(short);
    return { shorthand: true, entries, color, row };
  }
  const layers = parseBackground(declaredOf(props, IMAGE));
  const entries: BgEntry[] | "none" = layers === "none" ? "none" : (layers ?? []).map(entryOf);
  return { shorthand: false, entries, color: "", row };
}

/**
 * Write the layers (one undo step with `gesture`). As background-image while no layer sets anything of its own
 * and the element has no shorthand: the common case, which leaves bg-color as it is. Else as the shorthand, then
 * every longhand set on its own again after it (the rows, bg-color, bg-clip, the page's origin and attachment),
 * so they still apply over it: a shorthand resets its longhands, and CSS reads them in that order.
 */
function writeEntries(props: PropertyEditorProps, entries: BgEntry[] | "none", gesture: object) {
  const { shorthand, color, row } = read(props);
  if (!shorthand && (entries === "none" || !entries.some(hasOptions))) {
    const value = entries === "none" ? "none" : formatBackground(entries.map((e) => e.image));
    props.onChange(IMAGE, value, { gesture });
    return;
  }
  const value = formatShorthand(entries, color);
  if (value === declaredOf(props, SHORTHAND)) return;
  props.onChange(SHORTHAND, value, { gesture });
  // No layer left: the page's own background-image goes too (the layers read from it).
  const none = entries !== "none" && !entries.length;
  if (none && pageOf(props, IMAGE) && !pageOf(props, SHORTHAND)) props.onChange(IMAGE, "", { gesture });
  for (const property of AGAIN) {
    const v = row(property);
    if (v) props.onChange(property, v, { gesture, again: true });
  }
}

/**
 * background-image, labeled `bg-image` (bg-color's way): mask-image's list (LayerList: a chip per layer, its
 * preview and type, × to take it off, + to add one, the first drawn on top). A layer is edited in a panel beside
 * the dialog: type first (image, linear-gradient, radial-gradient, custom, none), which decides the rows under it.
 * An image is its url; a gradient its direction (linear) or position (radial), then its color stops, a row each
 * (StopRow) and a + under them; custom its CSS. Then the layer's own size, position and repeat.
 * × clears the property; `none` declares background-image: none and is the whole value.
 * Under the chips, the bg-size, bg-position and bg-repeat rows (editors of their own, its embeds): the
 * longhands set on their own, for every layer, over the panels' (the panel says so). The two never edit each
 * other (transition's model).
 */
function BackgroundImageEditor(props: PropertyEditorProps) {
  const mixed = isMixed(props, IMAGE) || isMixed(props, SHORTHAND);
  const { shorthand, entries, row } = read(props);
  // Layers picked as custom: their CSS is an image's or a gradient's, so it would be read back as that (and the
  // type select would seem not to take custom). Shown as custom while the editor's open, as mask-image's.
  const customs = useRef(new Set<number>());
  const read_: Array<BgEntry | "none"> = mixed ? [] : entries === "none" ? ["none"] : entries;
  const list = read_.map((entry, i): BgEntry | "none" =>
    customs.current.has(i) && entry !== "none" && entry.image.type !== "custom" ? entryOf({ type: "custom", text: entryText(entry) }) : entry,
  );
  const layers = list.filter((l): l is BgEntry => l !== "none");
  const [open, setOpen] = useState<number | null>(null);

  // Every write is the whole value, one undo step per gesture.
  const write = (next: BgEntry[] | "none", gesture: object = {}) => writeEntries(props, next, gesture);
  const add = () => {
    const next = [...layers, entryOf(NEW_LAYER)];
    write(next);
    setOpen(next.length - 1);
  };
  const remove = (index: number) => {
    customs.current.clear();
    const next = layers.filter((_, i) => i !== index);
    if (next.length || shorthand) write(next);
    else props.onChange(IMAGE, "", { gesture: {} });
    setOpen(null);
  };
  /** The layer's image changed (its type, url, gradient, custom CSS). */
  const update = (index: number, layer: BgLayer | "none", gesture?: object) => {
    // `none` is the whole value: the other layers go.
    if (layer === "none") {
      customs.current.delete(index);
      return write("none", gesture);
    }
    const prev = list[index];
    const entry = prev && prev !== "none" ? prev : null;
    let next: BgEntry;
    if (layer.type === "custom") {
      customs.current.add(index);
      // Picked as custom: its CSS is the whole layer's (its own size, position… too), as the shorthand writes it.
      next = entry && entry.image.type !== "custom" ? entryOf({ type: "custom", text: entryText(entry) }) : entryOf(layer);
    } else {
      customs.current.delete(index);
      next = entry && entry.image.type !== "custom" ? { ...entry, image: layer } : entryOf(layer);
    }
    write(list.map((l, i) => (i === index ? next : l)).filter((l): l is BgEntry => l !== "none"), gesture);
  };
  const setOption = (index: number, option: LayerOption, value: string, gesture?: object) => {
    write(layers.map((l, i) => (i === index ? { ...l, [option]: value } : l)), gesture);
  };

  const current = open !== null ? list[open] : undefined;
  const rows = Object.fromEntries(ROW_LONGHANDS.map((p) => [p, row(p)])) as Record<RowLonghand, string>;
  // The panel's footnote: the rows set apply over it.
  const over = ROW_LONGHANDS.filter((p) => rows[p]).map((p) => `bg-${OPTION_OF[p]}`);
  const footer =
    current && current !== "none" && current.image.type !== "custom" && over.length
      ? `The ${over.join(", ")} ${over.length > 1 ? "rows apply" : "row applies"} to every layer, over this one's.`
      : undefined;
  // The rows: with a layer to apply to, or set (the page's bg-cover with no image yet).
  const showRows = entries !== "none" && (layers.length > 0 || ROW_LONGHANDS.some((p) => rows[p]));
  return (
    <div class="background-image-editor">
      <LayerList
        label="bg-image"
        items={list.map((entry) => {
          const layer = entry === "none" ? "none" : entry.image;
          return {
            name: typeOf(layer),
            // An image's file, dimmed (`hero.jpg`).
            hint: layer !== "none" && layer.type === "image" && layer.url ? fileName(layer.url) : undefined,
            swatch: <BgSwatch layer={layer} />,
            // The chip cuts an image's url and a custom layer's CSS: hovered, the whole of it.
            tooltip: layer !== "none" && (layer.type === "image" || layer.type === "custom") ? layerText(layer) : undefined,
          };
        })}
        mixed={mixed}
        open={open}
        onOpen={setOpen}
        onAdd={add}
        noAdd={entries === "none"}
        onRemove={remove}
        noun="background image"
        panelTitle="Background Image"
        focusRequest={props.focusRequest}
        footer={footer}
      >
        {open !== null && current && (
          <>
            <LayerRows
              {...props}
              layer={current === "none" ? "none" : current.image}
              shorthand={shorthand}
              onUpdate={(layer, gesture) => update(open, layer, gesture)}
            />
            {current !== "none" && current.image.type !== "custom" && (
              <LayerOptionRows
                element={props.element}
                values={props.values}
                options={current}
                rows={rows}
                onOption={(option, value, gesture) => setOption(open, option, value, gesture)}
              />
            )}
          </>
        )}
      </LayerList>
      {showRows &&
        BACKGROUND_ROWS.map((editor) => (
          <div key={editor.id} data-row={editor.id} style={{ display: "contents" }}>
            <editor.component {...props} focusRequest={undefined} />
          </div>
        ))}
    </div>
  );
}

/** The panel's rows for one layer: its type, then what that type has. */
function LayerRows({
  layer,
  shorthand,
  onUpdate,
  onRevert,
  element,
}: PropertyEditorProps & {
  layer: BgLayer | "none";
  /** Written as the shorthand: a custom layer's CSS is the whole layer's (its size, position… too). */
  shorthand: boolean;
  onUpdate(layer: BgLayer | "none", gesture?: object): void;
}) {
  const type = typeOf(layer);
  const gradient = layer !== "none" && (layer.type === "linear-gradient" || layer.type === "radial-gradient") ? layer : null;
  const setStops = (stops: Stop[], gesture?: object) => gradient && onUpdate({ ...gradient, stops }, gesture);
  const placeholders = gradient ? impliedPositions(gradient.stops) : [];
  return (
    <>
      <PropertyRow label="type">
        <PropertySelect
          value={type}
          options={BG_TYPES}
          label="background image type"
          clearable={false}
          iconFor={(t) => {
            const sample = TYPE_SAMPLES[t as BgType];
            if (sample) {
              return (
                <span class="bg-swatch" aria-hidden="true">
                  <span class="bg-fill" style={{ backgroundImage: sample }} />
                </span>
              );
            }
            return <Icon name={t === "image" ? "bg-image" : t === "custom" ? "bg-custom" : "mask-none"} />;
          }}
          onChange={(t) => t !== type && onUpdate(asType(layer, t as BgType))}
        />
      </PropertyRow>
      {layer !== "none" && layer.type === "image" && (
        <PropertyRow label="url">
          <PropertyInputText
            value={layer.url}
            label="background image url"
            placeholder="/images/hero.jpg"
            onCommit={(text) => {
              const url = urlOf(text);
              if (url !== layer.url) onUpdate({ type: "image", url });
            }}
          />
        </PropertyRow>
      )}
      {layer !== "none" && layer.type === "linear-gradient" && (
        <>
          <PropertyRow label="direction">
            <PropertySelect
              value={layer.direction}
              options={BG_DIRECTIONS}
              label="gradient direction"
              clearable={false}
              iconFor={(d) => <Icon name={DIRECTION_ICONS[d as BgDirection]} />}
              onChange={(d) =>
                d !== layer.direction && onUpdate({ ...layer, direction: d as BgDirection, angle: d === "angle" ? layer.angle || "180deg" : "" })
              }
            />
          </PropertyRow>
          {layer.direction === "angle" && (
            <PropertyRow label="angle">
              <PropertyInputText
                value={layer.angle}
                label="gradient angle"
                placeholder="180deg"
                onCommit={(text) => {
                  const next = angleText(text);
                  if (next && next !== layer.angle) onUpdate({ ...layer, angle: next });
                }}
                onStep={(delta, text, gesture) => {
                  const next = stepAngle(text || "180deg", delta);
                  if (next) onUpdate({ ...layer, angle: next }, gesture);
                }}
                // rotate's dial: dragged, the angle turns with it, a degree a step; back where it started, the earlier value.
                onScrub={(steps, startText, gesture) => {
                  if (steps === 0) return void [IMAGE, SHORTHAND, ...AGAIN].forEach((p) => onRevert?.(p, gesture));
                  const next = stepAngle(startText || "180deg", steps);
                  if (next) onUpdate({ ...layer, angle: next }, gesture);
                }}
                dial
              />
            </PropertyRow>
          )}
        </>
      )}
      {layer !== "none" && layer.type === "radial-gradient" && (
        <PropertyRow label="position">
          <PropertySelect
            value={layer.at}
            options={POSITIONS}
            label="gradient position"
            clearable={false}
            iconFor={(p) => <Icon name={POSITION_ICONS[p as Position]} />}
            onChange={(p) => p !== layer.at && onUpdate({ ...layer, at: p as Position })}
          />
        </PropertyRow>
      )}
      {gradient && (
        <>
          {gradient.stops.map((stop, i) => (
            <StopRow
              key={i}
              element={element}
              stop={stop}
              index={i}
              placeholder={placeholders[i] || "auto"}
              // A gradient needs two: the × is off at two.
              removable={gradient.stops.length > 2}
              onChange={(next, gesture) => setStops(gradient.stops.map((s, j) => (j === i ? next : s)), gesture)}
              // A position typed: the stop moves to where it falls (only if that changes anything).
              onPlace={(position) => {
                const next = placeStop(gradient.stops, i, position);
                if (JSON.stringify(next) !== JSON.stringify(gradient.stops)) setStops(next);
              }}
              onRemove={() => setStops(gradient.stops.filter((_, j) => j !== i))}
              onRevert={(gesture) => [IMAGE, SHORTHAND, ...AGAIN].forEach((p) => onRevert?.(p, gesture))}
            />
          ))}
          {/* Under the stops, the + that adds one (a copy of the last, at the end): LayerList's. */}
          <PropertyRow label="">
            <button type="button" class="stop-add" aria-label="Add a color stop" onClick={() => setStops(withStop(gradient.stops))}>
              <Icon name="plus" />
            </button>
          </PropertyRow>
        </>
      )}
      {layer !== "none" && layer.type === "custom" && (
        <PropertyRow label="value">
          <PropertyInputText
            value={layer.text}
            label="background image value"
            placeholder="url(…)"
            onCommit={(text) => {
              const t = text.trim();
              const valid = !t || typeof CSS === "undefined" || typeof CSS.supports !== "function" || CSS.supports(shorthand ? SHORTHAND : IMAGE, t);
              if (valid && t !== layer.text) onUpdate({ type: "custom", text: t });
            }}
          />
        </PropertyRow>
      )}
    </>
  );
}

/**
 * A color stop's row (the owner's design, 2026-12-02): "stops" labels the first; its position (empty: where the
 * browser puts it, said by the placeholder, `0%`… `100%`), then its color as a ColorChip (picked, not typed:
 * clicking opens the color picker, which sets the opacity too), its × taking the stop off, as a layer's.
 */
function StopRow({
  element,
  stop,
  index,
  placeholder,
  removable,
  onChange,
  onPlace,
  onRemove,
  onRevert,
}: {
  element: PropertyEditorProps["element"];
  stop: Stop;
  index: number;
  placeholder: string;
  removable: boolean;
  onChange(stop: Stop, gesture?: object): void;
  /** Its position typed, or stepped and the field left: set, and the stop moved to where it falls (placeStop). */
  onPlace(position: string): void;
  onRemove(): void;
  onRevert(gesture: object): void;
}) {
  // Its opacity too: the swatch is over the checkerboard.
  const shown = shownColor(element, stop.color, "");
  // Stepped (↑/↓, the wheel) since the field was focused: the stop takes its place when the field is left, not
  // while it steps (its row would jump away under the arrows). A typed value places it as it's committed.
  const stepped = useRef(false);
  return (
    <PropertyRow label={index === 0 ? "stops" : ""} class="stop-row">
      <PropertyInputText
        value={stop.position}
        label={`stop ${index + 1} position`}
        placeholder={placeholder}
        onCommit={(text) => {
          const t = stopText(text);
          const next = t ? parseValue(STOP, t) : "";
          stepped.current = false;
          if (next !== null) onPlace(next);
        }}
        onBlur={() => {
          if (!stepped.current) return;
          stepped.current = false;
          onPlace(stop.position);
        }}
        onStep={(delta, text, gesture) => {
          const from = text || (placeholder === "auto" ? "0%" : placeholder);
          const next = stepField(STOP, stopText(from), delta, "0%");
          if (!next) return;
          stepped.current = true;
          onChange({ ...stop, position: next }, gesture);
        }}
      />
      <ColorChip
        color={stop.color}
        shown={shown}
        computed={shown}
        label={`stop ${index + 1} color`}
        property="color"
        onPick={(color, gesture) => onChange({ ...stop, color }, gesture)}
        onRevert={onRevert}
        onRemove={onRemove}
        noRemove={!removable}
        removeLabel={`Remove color stop ${index + 1}`}
      />
    </PropertyRow>
  );
}

export const backgroundImageEditor: PropertyEditor = {
  id: IMAGE,
  label: "Background image",
  properties: [IMAGE],
  // The shorthand (the panels' layers, when they set their own size, position, repeat), and the longhands it
  // resets that are written again after it (bg-color, bg-clip, the page's origin and attachment).
  reads: [SHORTHAND, "background-color", "background-clip", "background-origin", "background-attachment"],
  // Its rows: editors of their own (searching `bg-cover` shows just that row), listed with it.
  embeds: BACKGROUND_ROWS,
  listsEmbeds: true,
  // Tailwind's background-image classes: bg-linear-to-r…, bg-radial, bg-conic, bg-gradient-to-r (v3), bg-none.
  aliases: ["bg-image", "bg-linear", "bg-radial", "bg-conic", "bg-gradient", "bg-none"],
  component: BackgroundImageEditor,
};
