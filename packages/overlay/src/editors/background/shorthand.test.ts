import { describe, expect, it } from "vitest";
import { entryOf, entryText, formatShorthand, hasOptions, parseShorthand } from "./shorthand.ts";

describe("parseShorthand", () => {
  it("reads each layer's image and its own position, size and repeat; the color from the last layer", () => {
    const { entries, color } = parseShorthand('url("a.jpg") center / cover no-repeat, linear-gradient(red, blue) #0f172a');
    expect(color).toBe("#0f172a");
    expect(entries).toEqual([
      { image: { type: "image", url: "a.jpg" }, position: "center", size: "cover", repeat: "no-repeat", extra: "" },
      {
        image: {
          type: "linear-gradient",
          direction: "to bottom",
          angle: "",
          stops: [
            { color: "red", position: "" },
            { color: "blue", position: "" },
          ],
        },
        position: "",
        size: "",
        repeat: "",
        extra: "",
      },
    ]);
  });

  it("takes `center/cover` without spaces, and leaves out what CSS sets with nothing written", () => {
    const { entries } = parseShorthand('url("a.jpg") 0% 0% / auto repeat scroll padding-box border-box');
    expect(entries).toEqual([{ image: { type: "image", url: "a.jpg" }, position: "", size: "", repeat: "", extra: "" }]);
    const [entry] = parseShorthand("url(a.jpg) center/cover").entries as [unknown];
    expect(entry).toMatchObject({ position: "center", size: "cover" });
  });

  it("keeps what the panel doesn't edit (attachment, boxes) as written", () => {
    const [entry] = parseShorthand("url(a.jpg) fixed content-box").entries as [Parameters<typeof entryText>[0]];
    expect(entry.extra).toBe("fixed content-box");
    expect(entryText(entry)).toBe('url("a.jpg") fixed content-box');
  });

  it("reads a color alone as no layers, none as none, and a layer it can't read as custom", () => {
    expect(parseShorthand("#fff")).toEqual({ entries: [], color: "#fff" });
    expect(parseShorthand("var(--color-brand)")).toEqual({ entries: [], color: "var(--color-brand)" });
    expect(parseShorthand("none")).toEqual({ entries: "none", color: "" });
    expect(parseShorthand("conic-gradient(red, blue) center / 50%").entries).toEqual([
      { image: { type: "custom", text: "conic-gradient(red, blue) center / 50%" }, position: "", size: "", repeat: "", extra: "" },
    ]);
  });
});

describe("formatShorthand", () => {
  it("writes each layer's own values after its image, a size after a position, the color last", () => {
    const image = { type: "image" as const, url: "a.jpg" };
    expect(formatShorthand([{ ...entryOf(image), position: "center", size: "cover", repeat: "no-repeat" }], "#fff")).toBe(
      'url("a.jpg") center / cover no-repeat #fff',
    );
    // A size alone: CSS needs a position before it.
    expect(formatShorthand([{ ...entryOf(image), size: "contain" }], "")).toBe('url("a.jpg") 0% 0% / contain');
    expect(formatShorthand([], "#fff")).toBe("#fff");
    expect(formatShorthand([], "")).toBe("");
    expect(formatShorthand("none", "red")).toBe("none red");
  });

  it("says when a layer needs the shorthand", () => {
    const image = { type: "image" as const, url: "a.jpg" };
    expect(hasOptions(entryOf(image))).toBe(false);
    expect(hasOptions({ ...entryOf(image), repeat: "no-repeat" })).toBe(true);
  });
});
