import { expect, test } from "bun:test";
import { blendAt, LEVEL_SCALES, nearestLevel } from "./map-zoom";

test("each level shows only its own drawing", () => {
  const blends = LEVEL_SCALES.slice(0, 3).map((scale) => blendAt(scale));

  expect(blends[0]).toEqual({ index: 0, blend: 0 });
  expect(blends[1]).toEqual({ index: 1, blend: 0 });
  expect(blends[2]).toEqual({ index: 2, blend: 0 });
});

test("halfway between two levels both drawings show equally", () => {
  const halfway = Math.sqrt(LEVEL_SCALES[0] * LEVEL_SCALES[1]);

  const { index, blend } = blendAt(halfway);

  expect(index).toBe(0);
  expect(blend).toBeCloseTo(0.5);
});

test("the last drawing is fully shown at and below world scale", () => {
  expect(blendAt(LEVEL_SCALES[3])).toEqual({ index: 2, blend: 1 });
  expect(blendAt(120)).toEqual({ index: 2, blend: 1 });
});

test("the nearest level is found on a logarithmic scale", () => {
  const limits = [5200, 2300, 950, 160];

  expect(nearestLevel(5000, limits)).toBe(0);
  expect(nearestLevel(1400, limits)).toBe(2);
  expect(nearestLevel(170, limits)).toBe(3);
});
