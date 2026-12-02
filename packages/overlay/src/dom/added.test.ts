// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { addedSince, aroundOf } from "./added.ts";

afterEach(() => {
  document.body.innerHTML = "";
});

const page = (html: string) => {
  document.body.innerHTML = html;
  return document.querySelector("[data-it]") as HTMLElement;
};

describe("added elements", () => {
  it("finds the elements added inside the element and beside it, outermost only, in the page's order", () => {
    const card = page(`<main><article data-it><p>Text</p></article></main>`);
    const { around, present } = aroundOf([card]);
    // A sibling card (with its content) and a badge inside: the card is one, its content isn't counted apart.
    const badge = document.createElement("span");
    card.prepend(badge);
    const next = document.createElement("article");
    next.innerHTML = "<p>More</p>";
    card.after(next);
    expect(addedSince(around, present)).toEqual([badge, next]);
  });

  it("ignores restyling (classes, attributes) and text", () => {
    const card = page(`<main><article data-it class="a"><p>Text</p></article></main>`);
    const { around, present } = aroundOf([card]);
    card.className = "b";
    card.setAttribute("data-state", "open");
    (card.querySelector("p") as HTMLElement).textContent = "Other";
    expect(addedSince(around, present)).toEqual([]);
  });

  it("after a reload (no nodes to compare), the extra ones at a place are the last ones there", () => {
    const list = page(`<ul data-it><li>1</li><li>2</li></ul>`);
    const { around } = aroundOf([list]);
    document.body.innerHTML = `<ul data-it><li>1</li><li>2</li><li>3</li><li>4</li></ul>`;
    expect(addedSince(around).map((e) => e.textContent)).toEqual(["3", "4"]);
  });

  it("with the nodes still there, the new ones are those that weren't, wherever they are", () => {
    const list = page(`<ul data-it><li>1</li><li>2</li></ul>`);
    const { around, present } = aroundOf([list]);
    const first = document.createElement("li");
    first.textContent = "0";
    list.prepend(first);
    expect(addedSince(around, present)).toEqual([first]);
  });
});
