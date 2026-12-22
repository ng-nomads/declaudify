import { CATEGORY_KEYS } from './laws.js';
import { hasAllCategories, isRecord, readLaws } from './read-laws.js';
import type { CategoryScores, ReportResult } from './report-types.js';
import { averageCategories, averageSite, isClose } from './score-math.js';

function isNumberInRange(value: unknown): value is number {
  return typeof value === 'number' && value >= 1 && value <= 5;
}

function compareScore(label: string, fileValue: unknown, computed: number): string[] {
  if (!isNumberInRange(fileValue)) return [`${label}: the score in the file must be a number from 1 to 5.`];
  return isClose(fileValue, computed) ? [] : [`${label}: the file says ${fileValue}, the laws give ${computed}.`];
}

function compareCategories(fileValue: unknown, computed: CategoryScores): string[] {
  if (!hasAllCategories(fileValue)) return [`"site.categories" needs all of: ${CATEGORY_KEYS.join(', ')}.`];
  const raw = fileValue as Record<string, unknown>;
  return CATEGORY_KEYS.flatMap((key) => compareScore(`Category ${key}`, raw[key], computed[key]));
}

function checkHeader(root: Record<string, unknown>): string[] {
  const errors = root.version === 1 ? [] : ['"version" must be 1.'];
  return typeof root.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(root.date) ? errors : [...errors, '"date" must be YYYY-MM-DD.'];
}

function checkSite(site: unknown, computed: CategoryScores, siteScore: number): string[] {
  if (!isRecord(site)) return ['"site" must be an object.'];
  return [...compareCategories(site.categories, computed), ...compareScore('Site', site.score, siteScore)];
}

/** Checks the content of a report and computes its scores again from the law scores. Never throws on bad data. */
export function checkReport(file: string, data: unknown): ReportResult {
  if (!isRecord(data)) return makeResult(file, [], ['The report must be a JSON object.']);
  const { laws, errors: lawErrors } = readLaws(data.laws);
  const computed = averageCategories(laws);
  const siteErrors = checkSite(data.site, computed, averageSite(computed));
  return makeResult(file, laws, [...checkHeader(data), ...lawErrors, ...siteErrors]);
}

function makeResult(file: string, laws: ReportResult['laws'], errors: string[]): ReportResult {
  const categories = averageCategories(laws);
  return { file, valid: errors.length === 0, errors, site: { score: averageSite(categories), categories }, laws: sortLaws(laws) };
}

function sortLaws(laws: ReportResult['laws']): ReportResult['laws'] {
  const rank = (score: number | null): number => score ?? Number.POSITIVE_INFINITY;
  return [...laws].sort((first, second) => rank(first.score) - rank(second.score));
}
