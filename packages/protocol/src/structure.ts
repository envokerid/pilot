import type { ChangeSet } from "./types.ts";

/**
 * What a comment asks of the page's structure: elements added (new ones, or
 * copies of one), removed, or moved among the others. Changes Pilot doesn't
 * make itself (a comment asks the agent), recognized by the comment's words
 * so the prompt can say how to make them quickly (format.ts, locate.ts in the
 * CLI). docs/handoff.md, *Structural comments*.
 */
export type StructureKind = "add" | "duplicate" | "remove" | "move";

/**
 * Words that make a comment about styles, whatever its verb: "add a border",
 * "remove the shadow", "add more space between them". With one of them, the
 * comment isn't read as structural: a style change with the wrong advice
 * would cost more than a structural one without it.
 */
const STYLE =
  /\b(?:padding|margins?|spac(?:e|es|ing)|gaps?|room|air|whitespace|borders?|outlines?|shadows?|radius|rounded|corners?|colou?rs?|backgrounds?|bg|fonts?|sizes?|bigger|smaller|weight|bold|italic|underlines?|decoration|width|height|opacity|transparen\w*|gradients?|blur|line[- ]height|letter[- ]spacing|tracking|leading|animations?|transitions?|hover|focus|effects?|contrast|styles?|styling|css|class(?:es)?|align\w*|cent(?:er|re)\w*|justify|indent\w*|offset)(?![\w-])|\d\s*(?:px|rem|em|%)/;

/** Where something goes, for "move" and "put": among the others, not a nudge ("a bit to the right"). */
const PLACE =
  /\b(?:to the (?:top|bottom|start|end|beginning|front|back)|at the (?:top|bottom|start|end|beginning)|first|last|before|after|above|below|under(?:neath)?|next to|between|into|inside|in front of|behind|out of|to (?:the )?position \d+)\b/;

const VERBS: [StructureKind, RegExp][] = [
  // "Duplicate this card", "copy this row", "clone it": the copy as a verb, not the text ("update the copy").
  ["duplicate", /\b(?:duplicate|clone|repeat)\b|\bcopy (?:this|that|it|these|those|the)\b/],
  ["remove", /\b(?:remove|delete|drop|get rid of|take (?:out|away))\b/],
  // "Move this question to the top", "put it after the title", "swap these two", "reorder".
  ["move", /\b(?:reorder|re-order|swap|switch (?:the )?(?:order|places))\b|\b(?:move|put|place)\b/],
  // "Add 2 more items", "insert a link after this one", "one more card", "another row".
  ["add", /\b(?:add|insert|append|prepend|include)\b|\b(?:one|two|three|\d+) more\b|\banother (?!look|way|color|colour|shade|style|font|size)\w+/],
];

/**
 * Whether a comment asks to add, copy, remove or move elements, and which:
 * null when it doesn't, or when it isn't clear (a style word in it, a move
 * with no place to go). Its words only, in English; anything else is null,
 * and the comment goes as every other does. Never throws: a comment this
 * can't read is simply not structural.
 */
export function structureOf(text: string): StructureKind | null {
  try {
    const said = text
      .toLowerCase()
      .slice(0, 600)
      .replace(/[‘’`]/g, "'")
      // Quoted words are content, not instructions ("Add 'Bold moves' as a title"); an apostrophe inside a word ("don't") isn't a quote.
      .replace(/(?<![a-z0-9])'[^']*'(?![a-z0-9])|"[^"]*"|“[^”]*”/g, " QUOTED ");
    if (!said.trim() || STYLE.test(said)) return null;
    for (const [kind, verb] of VERBS) {
      if (!verb.test(said)) continue;
      // A move with nowhere to go among the others is a nudge ("a bit to the right", "move it up"): a style.
      if (kind === "move" && !/\b(?:reorder|re-order|swap|switch)\b/.test(said) && !PLACE.test(said)) return null;
      return kind;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * The structural ask of a change set's comment (structureOf): only a
 * designer's comment in their own words, with no action, skill or props
 * picked (those say what to do themselves).
 */
export function structureOfComment(changeSet: ChangeSet): StructureKind | null {
  const request = changeSet.request;
  if (request?.kind !== "comment") return null;
  const latest = request.thread.at(-1);
  if (!latest || latest.from !== "designer" || latest.action || latest.skill || latest.props) return null;
  return structureOf(latest.text);
}
