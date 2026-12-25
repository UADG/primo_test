import { describe, expect, it } from "vitest";
import { merge } from "../src/merge.js";

describe("merge", () => {
  it("should merge 3 arrays in ascending order", () => {
    const c1 = [1, 4, 7];
    const c2 = [9, 6, 3, 0];
    const c3 = [2, 5, 8];

    const result = merge(c1, c2, c3);
    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("should handle duplicate numbers", () => {
    const c1 = [1, 2, 5];
    const c2 = [5, 2, 1];
    const c3 = [0, 2, 5];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 1, 2, 2, 2, 5, 5, 5]);
  });

  it("should handle empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([], [3, 2, 1], [])).toEqual([1, 2, 3]);
    expect(merge([1, 3], [], [2, 4])).toEqual([1, 2, 3, 4]);
  });

  it("should handle negative numbers", () => {
    const c1 = [-5, 0, 3];
    const c2 = [4, -1, -10];
    const c3 = [-2, 2];

    expect(merge(c1, c2, c3)).toEqual([-10, -5, -2, -1, 0, 2, 3, 4]);
  });

  it("should not change original arrays", () => {
    const c1 = [1, 3];
    const c2 = [4, 2];
    const c3 = [0, 5];

    merge(c1, c2, c3);

    expect(c1).toEqual([1, 3]);
    expect(c2).toEqual([4, 2]);
    expect(c3).toEqual([0, 5]);
  });
});