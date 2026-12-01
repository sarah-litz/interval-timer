// Pure timer math: no React, no browser APIs, no clock.
// The caller measures elapsed time (e.g. Date.now() - startedAt) and passes it in,
// which keeps these functions deterministic and easy to test.

import type { Interval } from "./types";

/** Where we are in a plan at a given moment. */
export interface Position {
  /** Index into the intervals array of the interval currently running. */
  index: number;
  /** Seconds left in that interval. Fractional if elapsed time was fractional. */
  secondsRemaining: number;
}

/** Total length of all intervals, in seconds. */
export function totalSeconds(intervals: readonly Interval[]): number {
  return intervals.reduce((sum, interval) => sum + interval.seconds, 0);
}

/**
 * Find which interval is running after `elapsedSeconds` and how long is left in it.
 *
 * - Negative elapsed time is treated as 0 (the start of the plan).
 * - At an exact boundary, the next interval has just started, with its full duration left.
 * - Returns null once the plan has finished, or if there are no intervals.
 */
export function getPosition(
  intervals: readonly Interval[],
  elapsedSeconds: number,
): Position | null {
  const elapsed = Math.max(0, elapsedSeconds);

  let intervalEnd = 0;
  for (let index = 0; index < intervals.length; index++) {
    intervalEnd += intervals[index].seconds;
    if (elapsed < intervalEnd) {
      return { index, secondsRemaining: intervalEnd - elapsed };
    }
  }

  return null;
}
