import { sum } from "@lucid-softworks/array-sum";

/** Returns the arithmetic mean, or undefined for empty input. */
export function average(values: readonly number[]): number | undefined {
  return values.length === 0 ? undefined : sum(values) / values.length;
}
