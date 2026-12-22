import { CATEGORY_KEYS } from './laws.js';
import type { LawEntry, ReportResult } from './report-types.js';

const WIDTH = 100;

/** Cuts a text to a length. Adds "..." when it cuts. */
export function cut(text: string, length: number): string {
  return text.length <= length ? text : `${text.slice(0, Math.max(0, length - 3))}...`;
}

function formatScore(value: number | null): string {
  return value === null ? 'n/a' : Number.isNaN(value) ? '-' : String(value);
}

function formatAverage(value: number): string {
  return Number.isNaN(value) ? '-' : value.toFixed(2);
}

function formatCategories(result: ReportResult): string[] {
  const rows = CATEGORY_KEYS.map((key) => `  ${key.padEnd(14)}${formatAverage(result.site.categories[key])}`);
  return ['Category       Score', ...rows];
}

function formatLaw(entry: LawEntry, nameWidth: number): string {
  const head = `  ${entry.law.padEnd(nameWidth)}  ${entry.category.padEnd(12)}  ${formatScore(entry.score).padEnd(5)}  `;
  const room = WIDTH - head.length;
  const reason = cut(entry.firstReason || '-', Math.floor(room / 2) - 1);
  return `${head}${reason.padEnd(Math.floor(room / 2))}${cut(entry.firstImprove || '-', room - Math.floor(room / 2))}`.trimEnd();
}

function formatLaws(laws: LawEntry[]): string[] {
  const nameWidth = Math.max(...laws.map((entry) => entry.law.length), 3);
  const head = `  ${'Law'.padEnd(nameWidth)}  ${'Category'.padEnd(12)}  ${'Score'.padEnd(5)}  Violation / improvement`;
  return [head, ...laws.map((entry) => formatLaw(entry, nameWidth))];
}

/** Makes the text that `declaudify report` prints: errors (if any), site score, category table, law table. */
export function formatReport(result: ReportResult): string {
  const errors = result.errors.map((message) => `  - ${message}`);
  return [
    ...(errors.length > 0 ? [`${result.file} is not valid:`, ...errors, ''] : []),
    `Site score: ${formatAverage(result.site.score)}`,
    '',
    ...formatCategories(result),
    '',
    ...formatLaws(result.laws),
  ].join('\n');
}
