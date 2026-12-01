import { describe, expect, it } from "vitest";
import { getPosition, totalSeconds } from "./timer";
import type { Interval } from "./types";

// A small plan: 60s warm-up, 30s sprint, 90s recovery (180s total).
const plan: Interval[] = [
  { id: "a", label: "Warm up", seconds: 60, effort: "easy" },
  { id: "b", label: "Sprint", seconds: 30, effort: "sprint" },
  { id: "c", label: "Recover", seconds: 90, effort: "moderate" },
];

describe("totalSeconds", () => {
  it("adds up every interval's duration", () => {
    expect(totalSeconds(plan)).toBe(180);
  });

  it("is 0 for an empty plan", () => {
    expect(totalSeconds([])).toBe(0);
  });
});

describe("getPosition", () => {
  it("starts in the first interval with its full duration remaining", () => {
    expect(getPosition(plan, 0)).toEqual({ index: 0, secondsRemaining: 60 });
  });

  it("clamps negative elapsed time to the start of the plan", () => {
    expect(getPosition(plan, -5)).toEqual({ index: 0, secondsRemaining: 60 });
  });

  it("reports seconds remaining mid-interval", () => {
    expect(getPosition(plan, 45)).toEqual({ index: 0, secondsRemaining: 15 });
    expect(getPosition(plan, 100)).toEqual({ index: 2, secondsRemaining: 80 });
  });

  it("moves to the next interval exactly at the boundary", () => {
    // One second before the boundary we're still in the warm-up...
    expect(getPosition(plan, 59)).toEqual({ index: 0, secondsRemaining: 1 });
    // ...and at exactly 60s the sprint has just begun with all 30s left.
    expect(getPosition(plan, 60)).toEqual({ index: 1, secondsRemaining: 30 });
  });

  it("returns null exactly when the plan ends and afterwards", () => {
    expect(getPosition(plan, 179)).toEqual({ index: 2, secondsRemaining: 1 });
    expect(getPosition(plan, 180)).toBeNull();
    expect(getPosition(plan, 1000)).toBeNull();
  });

  it("returns null for an empty plan", () => {
    expect(getPosition([], 0)).toBeNull();
  });
});
