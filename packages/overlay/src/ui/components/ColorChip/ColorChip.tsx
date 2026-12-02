import { useRef, useState } from "preact/hooks";
import { joinColor, splitColor } from "../../../css/colors.ts";
import { bareToken } from "../../../css/values.ts";
import { ColorPicker, pickerPlace } from "../ColorPicker/ColorPicker.tsx";
import { Icon } from "../Icon/Icon.tsx";
import { Tooltip } from "../Tooltip/Tooltip.tsx";

interface ColorChipProps {
  /** The color as written (`#000000`, `var(--brand)`, `#00000080`). */
  color: string;
  /** What the swatch draws: the color with its variables resolved (shownColor). */
  shown: string;
  /** What it computes to on the element, for the picker (its variables, currentcolor). */
  computed: string;
  /** Accessible name, e.g. "stop 1 color". */
  label: string;
  /** The property its picker's color variables are for (`color`). */
  property: string;
  /** A color picked: as one undo step per `gesture` (a drag in the picker). */
  onPick(color: string, gesture?: object): void;
  /** A picker drag back where it started: the earlier value, not a fake edit. */
  onRevert(gesture: object): void;
  /** × takes it off. */
  onRemove(): void;
  /** The × is off (a gradient keeps two stops). */
  noRemove?: boolean;
  /** The ×'s accessible name, e.g. "Remove color stop 1". */
  removeLabel: string;
}

/** The color as the chip writes it: a hex without its #, a variable by its name, anything else as it is. */
export function chipText(color: string): string {
  const c = bareToken(splitColor(color).color);
  return /^#[0-9a-f]{3,8}$/i.test(c) ? c.slice(1) : c;
}

/**
 * A color you pick, not type (the owner's design, 2026-12-02: a gradient's stops): a chip in the field's box,
 * LayerList's, with the color's swatch over the checkerboard and its value (a hex without its #, a variable by
 * its name), and × to take it off, as a layer's. Clicking it opens the color picker beside the panel (the
 * opacity is set there); clicked again, it closes. Hovered, its whole value in a tooltip (the chip cuts it),
 * the opacity dimmed after it below 100%.
 */
export function ColorChip({ color, shown, computed, label, property, onPick, onRevert, onRemove, noRemove = false, removeLabel }: ColorChipProps) {
  const [picking, setPicking] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const parts = splitColor(color);
  const opacity = parts.opacity !== null && parts.opacity < 100 ? `${parts.opacity}%` : undefined;
  return (
    <div class="color-chip field-box" data-open={picking || undefined}>
      <Tooltip text={picking ? "" : bareToken(parts.color)} aside={opacity} block>
        <button
          type="button"
          class="color-chip-open"
          ref={ref}
          aria-label={label}
          aria-expanded={picking}
          // Keep focus where it is while clicking.
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setPicking(!picking)}
        >
          <span class="color-chip-swatch color-preview" style={{ "--_color": shown || "transparent" }} />
          <span class="color-chip-text">{chipText(color)}</span>
        </button>
      </Tooltip>
      <button type="button" class="color-chip-remove" aria-label={removeLabel} disabled={noRemove} onClick={onRemove}>
        <Icon name="close-small" />
      </button>
      {picking && (
        <ColorPicker
          property={property}
          color={parts.color}
          computed={computed || shown}
          opacity={parts.opacity}
          onPick={(next, o, gesture) => onPick(joinColor(next, o), gesture)}
          onRevert={onRevert}
          onClose={() => setPicking(false)}
          trigger={() => ref.current}
          {...pickerPlace(() => ref.current)}
        />
      )}
    </div>
  );
}
