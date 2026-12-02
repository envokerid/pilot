import { BACKGROUND_CLIP_VALUES, BACKGROUND_REPEAT_VALUES, BACKGROUND_SIZE_VALUES, OBJECT_POSITION_VALUES } from "../../css/properties.ts";
import { declaredOf, isOwn, pageOf } from "../declared.ts";
import { KeywordEditor, keywordEditor } from "../keyword/KeywordEditor.tsx";
import { type PresetConfig, PresetEditor } from "../preset/PresetEditor.tsx";
import type { PropertyEditor, PropertyEditorProps } from "../types.ts";
import { IMAGE, type LayerOption, type RowLonghand, SHORTHAND } from "./shorthand.ts";

/**
 * background-image's rows (the owner's model, 2026-12-02, transition's): bg-size, bg-position and bg-repeat are
 * the longhands set on their own, for every layer, over what a layer's panel sets for itself (CSS reads the
 * longhand after the shorthand); a panel's rows are the same controls, for its layer alone. bg-clip is a row of
 * its own (it clips the color too).
 */

const SIZE: PresetConfig = {
  property: "background-size",
  label: "Background size",
  presets: BACKGROUND_SIZE_VALUES,
  placeholder: "50% auto",
  customLabel: "custom background-size",
  name: "bg-size",
  // object-fit's: cover and contain are theirs; auto, the image as it is, object-fit's none.
  icons: {
    "": "layout-empty",
    auto: "object-fit-none",
    cover: "object-fit-cover",
    contain: "object-fit-contain",
    custom: "object-custom",
  },
  // Tailwind's bg-auto, bg-cover, bg-contain (bg-size-[…] for any other).
  aliases: ["bg-auto", "bg-cover", "bg-contain", "bg-size"],
};

const POSITION: PresetConfig = {
  property: "background-position",
  label: "Background position",
  presets: OBJECT_POSITION_VALUES,
  placeholder: "25% 75%",
  customLabel: "custom background-position",
  name: "bg-position",
  // object-position's nine.
  icons: {
    "": "layout-empty",
    "top left": "object-top-left",
    top: "object-top",
    "top right": "object-top-right",
    left: "object-left",
    center: "object-center",
    right: "object-right",
    "bottom left": "object-bottom-left",
    bottom: "object-bottom",
    "bottom right": "object-bottom-right",
    custom: "object-custom",
  },
  // Tailwind's bg-* positions.
  aliases: [
    "bg-top-left",
    "bg-top",
    "bg-top-right",
    "bg-left",
    "bg-center",
    "bg-right",
    "bg-bottom-left",
    "bg-bottom",
    "bg-bottom-right",
    "bg-position",
  ],
};

const REPEAT = { options: BACKGROUND_REPEAT_VALUES, name: "bg-repeat" };

/** Each row's longhand, and the layer's own value its panel shows. */
export const OPTION_OF: Record<RowLonghand, LayerOption> = {
  "background-size": "size",
  "background-position": "position",
  "background-repeat": "repeat",
};

/**
 * A row's value: its longhand set on its own (Pilot's own value, or the page's when its shorthand doesn't give
 * it: Tailwind's `bg-cover`). A longhand the shorthand gives is a layer's, not a row's.
 */
export function rowOf(props: PropertyEditorProps, property: string): string {
  if (isOwn(props, property)) return declaredOf(props, property);
  return pageOf(props, SHORTHAND) ? "" : pageOf(props, property);
}

/** The control for one of the longhands, by its row's label or the panel's (`size`). */
function Control({ property, label, ...props }: PropertyEditorProps & { property: RowLonghand; label?: string }) {
  if (property === "background-repeat") return <KeywordEditor {...props} property={property} config={{ ...REPEAT, name: label ?? REPEAT.name }} />;
  const config = property === "background-size" ? SIZE : POSITION;
  return <PresetEditor {...props} config={label ? { ...config, name: label } : config} />;
}

/**
 * A row: its longhand, set on its own, for every layer (over the panels'), empty until used. Set, it's written
 * as the latest change (after the shorthand, where it applies). Cleared, the element sets none: Pilot's
 * shorthand is written again after it, so the panels' values apply (not the page's).
 */
function RowEditor({ property, ...props }: PropertyEditorProps & { property: RowLonghand }) {
  return (
    <Control
      {...props}
      property={property}
      declared={{ ...props.declared, [property]: rowOf(props, property) }}
      onChange={(p, value, options) => {
        const gesture = options?.gesture ?? {};
        props.onChange(p, value, value ? { gesture, again: true } : { gesture });
        if (!value && isOwn(props, SHORTHAND)) props.onChange(SHORTHAND, declaredOf(props, SHORTHAND), { gesture, again: true });
      }}
    />
  );
}

function rowEditor(property: RowLonghand, label: string, aliases: string[]): PropertyEditor {
  return {
    id: property,
    label,
    properties: [property],
    // Whether the page's shorthand gives this longhand (then it's the panels'), and what clearing writes again.
    reads: [SHORTHAND, IMAGE],
    aliases,
    component: (props: PropertyEditorProps) => <RowEditor {...props} property={property} />,
  };
}

export const backgroundSizeEditor = rowEditor("background-size", SIZE.label, SIZE.aliases ?? []);
export const backgroundPositionEditor = rowEditor("background-position", POSITION.label, POSITION.aliases ?? []);
// Tailwind's bg-repeat, bg-no-repeat, bg-repeat-x…
export const backgroundRepeatEditor = rowEditor("background-repeat", "Background repeat", [
  "bg-repeat",
  "bg-no-repeat",
  "bg-repeat-x",
  "bg-repeat-y",
  "bg-repeat-space",
  "bg-repeat-round",
]);
export const BACKGROUND_ROWS = [backgroundSizeEditor, backgroundPositionEditor, backgroundRepeatEditor];

/**
 * A layer's own size, position and repeat, in its panel: the rows' controls for that layer alone. Empty, the
 * field shows what applies instead, dimmed: the row's value when it's set.
 */
export function LayerOptionRows({
  element,
  values,
  options,
  rows,
  onOption,
}: Pick<PropertyEditorProps, "element" | "values"> & {
  options: Record<LayerOption, string>;
  /** The rows' values ("" for a row not set). */
  rows: Record<RowLonghand, string>;
  onOption(option: LayerOption, value: string, gesture?: object): void;
}) {
  return (
    <>
      {(Object.keys(OPTION_OF) as RowLonghand[]).map((property) => {
        const option = OPTION_OF[property];
        const own = options[option];
        // Nothing of its own: the row's value, shown dimmed as a reset's is (the field itself empty).
        const shown = own || rows[property];
        return (
          <Control
            key={property}
            element={element}
            values={values}
            property={property}
            label={option}
            declared={{ [property]: shown }}
            reset={own || !shown ? undefined : new Set([property])}
            onChange={(_, value, o) => onOption(option, value, o?.gesture)}
          />
        );
      })}
    </>
  );
}

/** bg-clip: how far the background reaches (the color too): the border's edge, the padding's, the content's, or the text. */
export const backgroundClipEditor = keywordEditor({
  property: "background-clip",
  label: "Background clip",
  options: BACKGROUND_CLIP_VALUES,
  name: "bg-clip",
  // Tailwind's bg-clip-*.
  aliases: ["bg-clip-border", "bg-clip-padding", "bg-clip-content", "bg-clip-text"],
});
