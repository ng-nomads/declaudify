import { CATEGORY_KEYS, type CategoryKey } from './laws.js';
import type { CategoryScores, LawEntry } from './report-types.js';

/** Largest allowed difference between a score in the file and the score that declaudify computes. */
export const TOLERANCE = 0.05;

/** Rounds to 2 decimals. */
export function round(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Average of the numbers. NaN when the list is empty. */
export function average(values: number[]): number {
  return values.length === 0 ? Number.NaN : values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** Average score of one category. The laws with no score (n/a) do not count. */
export function averageCategory(laws: LawEntry[], category: CategoryKey): number {
  const scores = laws.filter((entry) => entry.category === category).map((entry) => entry.score);
  return round(average(scores.filter((score): score is number => score !== null)));
}

/** Average score of all five categories. */
export function averageCategories(laws: LawEntry[]): CategoryScores {
  return Object.fromEntries(CATEGORY_KEYS.map((key) => [key, averageCategory(laws, key)])) as CategoryScores;
}

/** Average of the five category scores. */
export function averageSite(categories: CategoryScores): number {
  return round(average(CATEGORY_KEYS.map((key) => categories[key])));
}

/** Tells if two scores are the same within the tolerance. */
export function isClose(first: number, second: number): boolean {
  return Math.abs(first - second) <= TOLERANCE;
}
