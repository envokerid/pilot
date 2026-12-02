import { describe, expect, it } from "vitest";
import { structureOf, structureOfComment } from "./structure.ts";
import type { ChangeSet, CommentMessage } from "./types.ts";

describe("structureOf", () => {
  it("reads the sandbox's structural comments", () => {
    expect(structureOf("Add 2 more items to this list")).toBe("add");
    expect(structureOf("Add 'Cancel anytime' at the end of this list")).toBe("add");
    expect(structureOf("Duplicate this card")).toBe("duplicate");
    expect(structureOf("Remove this link")).toBe("remove");
    expect(structureOf("Move this question to the top")).toBe("move");
    expect(structureOf("Add a 'Blog' link after this one")).toBe("add");
  });

  it("other ways of saying them", () => {
    expect(structureOf("insert a row below this one")).toBe("add");
    expect(structureOf("one more card here please")).toBe("add");
    expect(structureOf("we need another testimonial")).toBe("add");
    expect(structureOf("copy this row")).toBe("duplicate");
    expect(structureOf("clone it")).toBe("duplicate");
    expect(structureOf("Delete this section")).toBe("remove");
    expect(structureOf("get rid of the second button")).toBe("remove");
    expect(structureOf("put this after the title")).toBe("move");
    expect(structureOf("swap these two")).toBe("move");
    expect(structureOf("Reorder the plans: Team first")).toBe("move");
  });

  it("a style, whatever the verb: not structural", () => {
    for (const text of [
      "Add a border",
      "remove the shadow",
      "add more space between them",
      "Remove the padding on mobile",
      "add some breathing room",
      "make it bigger",
      "add a hover effect",
      "Delete the margin",
      "add 8px below",
      "drop shadow please",
      "Add a class for this",
    ])
      expect(structureOf(text), text).toBeNull();
  });

  it("a move with nowhere to go among the others is a nudge, not structural", () => {
    expect(structureOf("move it a bit to the right")).toBeNull();
    expect(structureOf("move this up")).toBeNull();
    expect(structureOf("put it lower")).toBeNull();
  });

  it("the copy as text, quoted content and contractions aren't read as instructions", () => {
    expect(structureOf("update the copy")).toBeNull();
    expect(structureOf("Change the title to 'Remove the clutter'")).toBeNull();
    expect(structureOf("Don't touch it, it's fine. Add a link after this one")).toBe("add");
    expect(structureOf("Rename it to 'Bold moves'")).toBeNull();
  });

  it("anything else, or nothing: null, never an error", () => {
    expect(structureOf("")).toBeNull();
    expect(structureOf("Make it calmer")).toBeNull();
    expect(structureOf("Aggiungi due elementi")).toBeNull();
    expect(structureOf("x".repeat(100_000))).toBeNull();
    expect(structureOf(undefined as unknown as string)).toBeNull();
  });
});

describe("structureOfComment", () => {
  const job = (latest: Partial<CommentMessage>): ChangeSet =>
    ({
      request: { kind: "comment", thread: [{ from: "designer", text: "", at: "", ...latest }], breakpoints: [] },
    }) as unknown as ChangeSet;

  it("only a designer's own words", () => {
    expect(structureOfComment(job({ text: "Duplicate this card" }))).toBe("duplicate");
    expect(structureOfComment(job({ text: "Duplicate this card", from: "agent" }))).toBeNull();
    expect(structureOfComment(job({ text: "Duplicate this card", skill: "cards" }))).toBeNull();
    expect(structureOfComment(job({ text: "Duplicate this card", action: "responsive" }))).toBeNull();
    expect(structureOfComment({ edits: [] } as unknown as ChangeSet)).toBeNull();
  });
});
