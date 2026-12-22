import type { CategoryKey } from './laws.js';

/** Average score of each category. */
export type CategoryScores = Record<CategoryKey, number>;

/** One law of the report, as read from the file. `score` is null when the law does not apply. */
export interface LawEntry {
  law: string;
  category: CategoryKey;
  score: number | null;
  firstReason: string;
  firstImprove: string;
}

/** The result of `declaudify report`: the numbers that declaudify computed itself. */
export interface ReportResult {
  file: string;
  valid: boolean;
  errors: string[];
  site: { score: number; categories: CategoryScores };
  laws: LawEntry[];
}
