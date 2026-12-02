import { describe, expect, it } from "vitest";
import { loadCopy, saveCopy } from "./copies.ts";

// No IndexedDB here (as in a browser that refuses it): the copies are kept in memory for the page load.
describe("the stress test's copies", () => {
  it("keeps a job's copy, and the latest few only", async () => {
    await saveCopy("job-1", "<!doctype html><p>1</p>");
    expect(await loadCopy("job-1")).toBe("<!doctype html><p>1</p>");
    expect(await loadCopy("job-unknown")).toBeNull();
    for (let i = 2; i <= 14; i++) {
      await saveCopy(`job-${i}`, `<p>${i}</p>`);
      await new Promise((r) => setTimeout(r, 1));
    }
    expect(await loadCopy("job-1")).toBeNull();
    expect(await loadCopy("job-14")).toBe("<p>14</p>");
  });
});
