// @vitest-environment happy-dom
import { h, render } from "preact";
import { act } from "preact/test-utils";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { EditHistory } from "../../edits/history.ts";
import { matchEditors } from "../registry.ts";
import { backgroundImageEditor } from "./BackgroundImageEditor.tsx";

let element: HTMLElement;
let container: HTMLElement;
let history: EditHistory;
let declared: Record<string, string>;
let changes: Array<[string, string]>;

// The editor reads what the element declares from `declared` (the dialog's job), so this stands in for it.
const mount = () =>
  act(() => {
    render(
      h(backgroundImageEditor.component, {
        element,
        values: {},
        declared: { ...declared },
        onChange: (p: string, v: string, o?: { gesture?: object }) => {
          changes.push([p, v]);
          history.apply(element, p, v, o?.gesture);
          declared[p] = v;
          mount();
        },
      }),
      container,
    );
  });

beforeEach(() => {
  history = new EditHistory();
  declared = {};
  changes = [];
  element = document.createElement("div");
  container = document.createElement("div");
  document.body.append(element, container);
});
afterEach(() => {
  render(null, container);
  container.remove();
  element.remove();
});

const add = () => act(() => (container.querySelector(".layer-add") as HTMLButtonElement).click());
const chips = () => [...container.querySelectorAll(".layer-chip-label")].map((e) => e.textContent);
const panel = () => container.querySelector(".property-panel");
const last = () => changes.at(-1)?.[1];
const button = (label: string) => panel()?.querySelector(`button[aria-label="${label}"]`) as HTMLButtonElement;
const input = (label: string) => panel()?.querySelector(`input[aria-label="${label}"]`) as HTMLInputElement;
// Separate acts, as typing does: the field takes the focus, then the text, then Enter.
const commit = (field: HTMLInputElement, text: string) => {
  act(() => field.focus());
  act(() => {
    field.value = text;
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  act(() => {
    field.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  });
};

const pickType = (name: string) => {
  act(() => (panel()?.querySelector('[role="combobox"][aria-label="background image type"]') as HTMLButtonElement).click());
  const option = [...container.querySelectorAll('[role="option"]')].find((o) => o.querySelector(".label")?.firstChild?.textContent === name);
  act(() => (option as HTMLElement).click());
};

describe("background-image", () => {
  it("+ adds an image and opens its panel, for its url", () => {
    mount();
    expect(chips()).toEqual([]);
    add();
    expect(changes).toEqual([["background-image", 'url("")']]);
    expect(chips()).toEqual(["image"]);
    expect(panel()?.getAttribute("aria-label")).toBe("Background Image");
    expect(input("background image url")).toBeTruthy();
  });

  it("a gradient starts black to white, top to bottom, with a row per stop", () => {
    mount();
    add();
    pickType("linear-gradient");
    expect(last()).toBe("linear-gradient(to bottom, #000000, #ffffff)");
    expect(chips()).toEqual(["linear-gradient"]);
    expect(input("stop 1 position")).toBeTruthy();
    expect(input("stop 2 position")).toBeTruthy();
    // Two stops: neither can go.
    expect(button("Remove color stop 1")).toBeNull();
  });

  it("the stops' + adds a copy of the last; × takes one off; a position goes after its color", () => {
    declared["background-image"] = "linear-gradient(to right, red, blue)";
    mount();
    act(() => (container.querySelector(".layer-chip-open") as HTMLButtonElement).click());
    act(() => button("Add a color stop").click());
    expect(last()).toBe("linear-gradient(to right, red, blue, blue)");
    commit(input("stop 3 position"), "90");
    expect(last()).toBe("linear-gradient(to right, red, blue, blue 90%)");
    act(() => button("Remove color stop 2").click());
    expect(last()).toBe("linear-gradient(to right, red, blue 90%)");
  });

  it("a position typed out of order moves its stop to where it falls", () => {
    declared["background-image"] = "linear-gradient(to right, red, green 50%, blue, white)";
    mount();
    act(() => (container.querySelector(".layer-chip-open") as HTMLButtonElement).click());
    commit(input("stop 3 position"), "20");
    expect(last()).toBe("linear-gradient(to right, red, blue 20%, green 50%, white)");
    expect(input("stop 2 position").value).toBe("20%");
  });

  it("a position stepped out of order moves its stop when the field is left, not while it steps", () => {
    declared["background-image"] = "linear-gradient(to right, red, green 50%, blue 52%, white)";
    mount();
    act(() => (container.querySelector(".layer-chip-open") as HTMLButtonElement).click());
    const field = input("stop 3 position");
    act(() => field.focus());
    for (let i = 0; i < 3; i++) act(() => {
        field.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
      });
    expect(last()).toBe("linear-gradient(to right, red, green 50%, blue 49%, white)");
    act(() => field.blur());
    expect(last()).toBe("linear-gradient(to right, red, blue 49%, green 50%, white)");
    expect(input("stop 2 position").value).toBe("49%");
  });

  it("a stop's color is a chip: its value without the #, and clicking it opens the color picker", () => {
    mount();
    add();
    pickType("linear-gradient");
    const chip = panel()?.querySelector('button[aria-label="stop 1 color"]') as HTMLButtonElement;
    expect(chip.textContent).toBe("000000");
    expect(panel()?.querySelector("input[aria-label='stop 1 color']")).toBeNull();
    act(() => chip.click());
    expect(chip.getAttribute("aria-expanded")).toBe("true");
    // The positions' placeholders say where the browser puts them.
    expect(input("stop 1 position").placeholder).toBe("0%");
    expect(input("stop 2 position").placeholder).toBe("100%");
  });

  it("a stop's color takes the page's variables from its chip; its position doesn't offer them", () => {
    const style = document.createElement("style");
    style.textContent = ":root { --space-4: 16px; --color-accent: #1cf69e; }";
    document.head.append(style);
    try {
      mount();
      add();
      pickType("linear-gradient");
      expect(input("stop 1 position").closest(".input-wrap")?.querySelector(".token-button") ?? null).toBeNull();
      act(() => button("Variables for stop 1 color").click());
      const names = [...container.querySelectorAll(".token-option .token-name")].map((e) => e.textContent);
      expect(names).toEqual(["--color-accent"]);
      act(() => (container.querySelector(".token-option") as HTMLElement).click());
      expect(last()).toBe("linear-gradient(to bottom, var(--color-accent), #ffffff)");
      expect(container.querySelector(".token-menu")).toBeNull();
      expect(button("stop 1 color").textContent).toBe("--color-accent");
    } finally {
      style.remove();
    }
  });

  it("an image is its url, typed bare or as url(…)", () => {
    mount();
    add();
    expect(last()).toBe('url("")');
    expect(chips()).toEqual(["image"]);
    commit(input("background image url"), "url('/images/hero.jpg')");
    expect(last()).toBe('url("/images/hero.jpg")');
    expect(container.querySelector(".layer-chip-hint")?.textContent).toBe("hero.jpg");
  });

  it("what the page sets some other way is a custom chip; none is its own, with no +; × on the last clears it", () => {
    declared["background-image"] = "linear-gradient(var(--tw-gradient-stops))";
    mount();
    expect(chips()).toEqual(["custom"]);
    declared["background-image"] = "none";
    mount();
    expect(chips()).toEqual(["none"]);
    expect(container.querySelector(".layer-add")).toBeNull();
    act(() => (container.querySelector(".layer-chip-remove") as HTMLButtonElement).click());
    expect(last()).toBe("");
  });

  it("is found by background-image, bg-image and Tailwind's background-image classes", () => {
    for (const q of ["background-image", "bg-image", "bg-linear", "bg-radial", "bg-gradient", "bg-none"]) {
      expect(matchEditors(q).map((e) => e.id), q).toContain("background-image");
    }
  });
});
