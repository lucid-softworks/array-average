import { describe, expect, it } from "vitest";

import { average } from "../src/index.js";

describe("average", () => {
  it("calculates the arithmetic mean", () => {
    expect(average([2, 3, 7])).toBe(4);
  });

  it("returns undefined for empty input", () => {
    expect(average([])).toBeUndefined();
  });
});
