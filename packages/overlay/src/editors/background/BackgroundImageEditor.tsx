import { useRef, useState } from "preact/hooks";
import { parseValue } from "../../css/values.ts";
import { Icon } from "../../ui/components/Icon/Icon.tsx";
import { LayerList } from "../../ui/components/LayerList/LayerList.tsx";
import { PropertyInputText } from "../../ui/components/PropertyInputText/PropertyInputText.tsx";
import { PropertyRow } from "../../ui/components/PropertyRow/PropertyRow.tsx";
import { PropertySelect } from "../../ui/components/PropertySelect/PropertySelect.tsx";
import { ColorChip } from "../../ui/components/ColorChip/ColorChip.tsx";
import { shownColor } from "../color/shownColor.ts";
import { declaredOf, isMixed } from "../declared.ts";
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

const PROPERTY = "background-image";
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
 * background-image, labeled `bg-image` (bg-color's way): mask-image's list (LayerList: a chip per layer, its
 * preview and type, × to take it off, + to add one, the first drawn on top). A layer is edited in a panel beside
 * the dialog: type first (image, linear-gradient, radial-gradient, custom, none), which decides the rows under it.
 * An image is its url; a gradient its direction (linear) or position (radial), then its color stops, a row each
 * (StopRow) and a + under them; custom its CSS.
 * × clears the property; `none` declares background-image: none and is the whole value.
 */
function BackgroundImageEditor(props: PropertyEditorProps) {
  const value = declaredOf(props, PROPERTY);
  const mixed = isMixed(props, PROPERTY);
  const layers = mixed ? null : parseBackground(value);
  // Layers picked as custom: their CSS is an image's or a gradient's, so it would be read back as that (and the
  // type select would seem not to take custom). Shown as custom while the editor's open, as mask-image's.
  const customs = useRef(new Set<number>());
  const read: Array<BgLayer | "none"> = layers === "none" ? ["none"] : (layers ?? []);
  const list = read.map((layer, i): BgLayer | "none" =>
    customs.current.has(i) && layer !== "none" && layer.type !== "custom" ? { type: "custom", text: layerText(layer) } : layer,
  );
  const [open, setOpen] = useState<number | null>(null);

  // Every write is the whole value, one undo step per gesture.
  const write = (next: Array<BgLayer | "none">, gesture: object = {}) => {
    props.onChange(PROPERTY, next.includes("none") ? "none" : formatBackground(next as BgLayer[]), { gesture });
  };
  const add = () => {
    const next = [...list.filter((l) => l !== "none"), NEW_LAYER];
    write(next);
    setOpen(next.length - 1);
  };
  const remove = (index: number) => {
    customs.current.clear();
    const next = list.filter((_, i) => i !== index);
    if (next.length) write(next);
    else props.onChange(PROPERTY, "", { gesture: {} });
    setOpen(null);
  };
  const update = (index: number, layer: BgLayer | "none", gesture?: object) => {
    if (layer !== "none" && layer.type === "custom") customs.current.add(index);
    else customs.current.delete(index);
    // `none` is the whole value: the other layers go.
    if (layer === "none") return write(["none"], gesture);
    write(list.map((l, i) => (i === index ? layer : l)).filter((l) => l !== "none"), gesture);
  };

  const current = open !== null ? list[open] : undefined;
  return (
    <LayerList
      label="bg-image"
      class="background-image-editor"
      items={list.map((layer) => ({
        name: typeOf(layer),
        // An image's file, dimmed (`hero.jpg`).
        hint: layer !== "none" && layer.type === "image" && layer.url ? fileName(layer.url) : undefined,
        swatch: <BgSwatch layer={layer} />,
        // The chip cuts an image's url and a custom layer's CSS: hovered, the whole of it.
        tooltip: layer !== "none" && (layer.type === "image" || layer.type === "custom") ? layerText(layer) : undefined,
      }))}
      mixed={mixed}
      open={open}
      onOpen={setOpen}
      onAdd={add}
      noAdd={layers === "none"}
      onRemove={remove}
      noun="background image"
      panelTitle="Background Image"
      focusRequest={props.focusRequest}
    >
      {open !== null && current && <LayerRows {...props} layer={current} onUpdate={(layer, gesture) => update(open, layer, gesture)} />}
    </LayerList>
  );
}

/** The panel's rows for one layer: its type, then what that type has. */
function LayerRows({
  layer,
  onUpdate,
  onRevert,
  element,
}: PropertyEditorProps & { layer: BgLayer | "none"; onUpdate(layer: BgLayer | "none", gesture?: object): void }) {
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
                  if (steps === 0) return void onRevert?.(PROPERTY, gesture);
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
              onRevert={(gesture) => onRevert?.(PROPERTY, gesture)}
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
              const valid = !t || typeof CSS === "undefined" || typeof CSS.supports !== "function" || CSS.supports(PROPERTY, t);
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
  id: PROPERTY,
  label: "Background image",
  properties: [PROPERTY],
  // Tailwind's background-image classes: bg-linear-to-r…, bg-radial, bg-conic, bg-gradient-to-r (v3), bg-none.
  aliases: ["bg-image", "bg-linear", "bg-radial", "bg-conic", "bg-gradient", "bg-none"],
  component: BackgroundImageEditor,
};
