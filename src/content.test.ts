import { expect, test } from "bun:test";
import { TIMELINE } from "./content";

const ONE_LINE_ON_DESKTOP = 60;

test("only the main job is marked as current", () => {
  const current = TIMELINE.filter((entry) => entry.isCurrent);

  expect(current.map((entry) => entry.name)).toEqual(["Husqvarna Group"]);
});

test("every timeline sentence starts with I and fits on one line", () => {
  const sentences = TIMELINE.map((entry) => entry.sentence);

  for (const sentence of sentences) {
    expect(sentence).toStartWith("I ");
    expect(sentence.length).toBeLessThanOrEqual(ONE_LINE_ON_DESKTOP);
  }
});
