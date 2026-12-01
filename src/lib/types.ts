// Core data shapes for the interval timer. These are compile-time only:
// TypeScript erases them, so this file produces no runtime JavaScript.

/** How hard an interval should feel. A union type: only these four strings are allowed. */
export type Effort = "easy" | "moderate" | "hard" | "sprint";

/** One step of a run plan, e.g. "Warm up", 300 seconds, easy. */
export interface Interval {
  id: string;
  label: string;
  seconds: number;
  effort: Effort;
}

/** A named, ordered list of intervals. */
export interface Plan {
  id: string;
  name: string;
  intervals: Interval[];
}
