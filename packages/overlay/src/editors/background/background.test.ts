import { describe, expect, it } from "vitest";
import { asType, type BgLayer, fileName, formatBackground, impliedPositions, layerText, NEW_LAYER, parseBackground, placeStop, withStop } from "./background.ts";

/** The layers of a value that has some (not none, not nothing). */
const layersOf = (value: string): BgLayer[] => {
  const layers = parseBackground(value);
  if (!Array.isArray(layers)) throw new Error(`no layers in ${value}`);
  return layers;
};

describe("parseBackground", () => {
  it("reads nothing, none, and a url however it's quoted", () => {
    expect(parseBackground("")).toBeNull();
    expect(parseBackground("none")).toBe("none");
    for (const v of ['url("/a b.png")', "url('/a b.png')"]) expect(parseBackground(v)).toEqual([{ type: "image", url: "/a b.png" }]);
    expect(parseBackground("url(/a.png)")).toEqual([{ type: "image", url: "/a.png" }]);
    expect(parseBackground('url("")')).toEqual([{ type: "image", url: "" }]);
  });

  it("reads linear gradients with a side, a corner in any order, an angle, or none (to bottom), and their stops", () => {
    expect(parseBackground("linear-gradient(to right top, red, blue 80%)")).toEqual([
      {
        type: "linear-gradient",
        direction: "to top right",
        angle: "",
        stops: [
          { color: "red", position: "" },
          { color: "blue", position: "80%" },
        ],
      },
    ]);
    expect(parseBackground("linear-gradient(45deg, #000 0%, rgb(0 0 0 / 50%) 50%, var(--brand))")).toEqual([
      {
        type: "linear-gradient",
        direction: "angle",
        angle: "45deg",
        stops: [
          { color: "#000", position: "0%" },
          { color: "rgb(0 0 0 / 50%)", position: "50%" },
          { color: "var(--brand)", position: "" },
        ],
      },
    ]);
    expect(parseBackground("linear-gradient(red, blue)")).toMatchObject([{ type: "linear-gradient", direction: "to bottom" }]);
  });

  it("reads radial gradients centered or at a position", () => {
    expect(parseBackground("radial-gradient(red, blue)")).toMatchObject([{ type: "radial-gradient", at: "center" }]);
    expect(parseBackground("radial-gradient(at left top, red, blue)")).toMatchObject([{ type: "radial-gradient", at: "top left" }]);
  });

  it("keeps what it doesn't write as custom layers: shapes, hints, Tailwind's stops variable, conic, image-set", () => {
    for (const layer of [
      "radial-gradient(circle, red, blue)",
      "radial-gradient(closest-side at top, red, blue)",
      "linear-gradient(red, 30%, blue)",
      "linear-gradient(red 10% 20%, blue)",
      "linear-gradient(var(--tw-gradient-stops))",
      "linear-gradient(to right in oklab, red, blue)",
      "conic-gradient(red, blue)",
      'image-set("a.png" 1x)',
    ]) {
      expect(parseBackground(layer), layer).toEqual([{ type: "custom", text: layer }]);
    }
  });

  it("reads several layers, each on its own", () => {
    expect(layersOf('linear-gradient(red, blue), url("a.png")').map((l) => l.type)).toEqual(["linear-gradient", "image"]);
  });
});

describe("formatBackground", () => {
  it("writes back what it reads", () => {
    for (const v of [
      'url("/images/hero.jpg")',
      "linear-gradient(to top right, red, blue 80%)",
      "linear-gradient(45deg, #000 0%, #fff)",
      "radial-gradient(red, blue)",
      "radial-gradient(at top left, red 10%, blue)",
      'linear-gradient(to bottom, #000000, #ffffff), url("a.png")',
    ]) {
      const layers = parseBackground(v);
      expect(layers && formatBackground(layers), v).toBe(v);
    }
    expect(formatBackground("none")).toBe("none");
  });

  it("quotes urls, escaping their quotes", () => {
    expect(layerText({ type: "image", url: 'a"b.png' })).toBe('url("a\\"b.png")');
  });

  it("writes a new layer as a black to white gradient, top to bottom", () => {
    expect(layerText(NEW_LAYER)).toBe("linear-gradient(to bottom, #000000, #ffffff)");
  });
});

describe("asType", () => {
  const gradient = layersOf("linear-gradient(to right, red, blue)")[0] as BgLayer;
  it("keeps a gradient's stops between linear and radial, and starts custom from the layer's CSS", () => {
    expect(layerText(asType(gradient, "radial-gradient") as BgLayer)).toBe("radial-gradient(red, blue)");
    expect(asType(gradient, "custom")).toEqual({ type: "custom", text: "linear-gradient(to right, red, blue)" });
    expect(asType(gradient, "image")).toEqual({ type: "image", url: "" });
    expect(asType(gradient, "none")).toBe("none");
  });
});

describe("helpers", () => {
  it("names an image by its file", () => {
    expect(fileName("/images/hero.jpg?v=2")).toBe("hero.jpg");
    expect(fileName("https://example.com/a/b.png")).toBe("b.png");
  });

  it("adds a stop as a copy of the last one, at the end", () => {
    expect(withStop([{ color: "red", position: "" }, { color: "blue", position: "80%" }]).at(-1)).toEqual({ color: "blue", position: "" });
  });
});

describe("placeStop", () => {
  const colors = (s: { color: string; position: string }[]) => s.map((x) => `${x.color} ${x.position}`.trim());
  const list = () => [
    { color: "a", position: "" },
    { color: "b", position: "50%" },
    { color: "c", position: "" },
    { color: "d", position: "" },
    { color: "e", position: "" },
  ];
  it("moves a stop typed out of order to where it falls, the empty ones staying the browser's", () => {
    // c at 20%: before b (50%).
    expect(colors(placeStop(list(), 2, "20%"))).toEqual(["a", "c 20%", "b 50%", "d", "e"]);
    // d at 10%: before b, past c (left to the browser).
    expect(colors(placeStop(list(), 3, "10%"))).toEqual(["a", "d 10%", "b 50%", "c", "e"]);
    // b at 90%: c and d, left to the browser, follow it (between 90% and 100%): b stays.
    expect(colors(placeStop(list(), 1, "90%"))).toEqual(["a", "b 90%", "c", "d", "e"]);
    // Past the end, and before the start.
    expect(colors(placeStop(list(), 1, "120%"))).toEqual(["a", "c", "d", "e", "b 120%"]);
    expect(colors(placeStop(list(), 4, "-10%"))).toEqual(["e -10%", "a", "b 50%", "c", "d"]);
  });
  it("keeps a stop in its row where it fits, the first one at 30% included", () => {
    expect(colors(placeStop(list(), 2, "60%"))).toEqual(["a", "b 50%", "c 60%", "d", "e"]);
    expect(colors(placeStop(list(), 0, "30%"))).toEqual(["a 30%", "b 50%", "c", "d", "e"]);
  });
  it("moves only for a percentage, past only stops it can compare", () => {
    expect(colors(placeStop(list(), 2, "20px"))).toEqual(["a", "b 50%", "c 20px", "d", "e"]);
    expect(colors(placeStop(list(), 2, ""))).toEqual(["a", "b 50%", "c", "d", "e"]);
    const mixed = [{ color: "a", position: "" }, { color: "b", position: "40px" }, { color: "c", position: "" }];
    // b in px can't be told apart from c's 5%: c stays.
    expect(colors(placeStop(mixed, 2, "5%"))).toEqual(["a", "b 40px", "c 5%"]);
  });
});

describe("impliedPositions", () => {
  const stops = (...positions: string[]) => positions.map((position) => ({ color: "red", position }));
  it("says where the browser puts stops with no position: 0%, 100%, and evenly between placed ones", () => {
    expect(impliedPositions(stops("", ""))).toEqual(["0%", "100%"]);
    expect(impliedPositions(stops("", "", "", ""))).toEqual(["0%", "33.33%", "66.67%", "100%"]);
    expect(impliedPositions(stops("", "20%", "", "", "80%"))).toEqual(["0%", "", "40%", "60%", ""]);
  });

  it("can't say next to a stop placed in px or by a variable", () => {
    expect(impliedPositions(stops("10px", "", "100%"))).toEqual(["", "", ""]);
    expect(impliedPositions(stops("", "var(--p)"))).toEqual(["0%", ""]);
  });
});
