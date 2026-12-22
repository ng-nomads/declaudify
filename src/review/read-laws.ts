import { CATEGORY_KEYS, LAWS, findLaw } from './laws.js';
import type { LawEntry } from './report-types.js';

type Raw = Record<string, unknown>;

export function isRecord(value: unknown): value is Raw {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isScore(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5;
}

function fail(errors: string[], message: string): null {
  errors.push(message);
  return null;
}

function readFirstText(list: unknown, key?: string): string {
  const first: unknown = Array.isArray(list) ? list[0] : undefined;
  const text = key && isRecord(first) ? first[key] : first;
  return typeof text === 'string' ? text : '';
}

function readLaw(raw: unknown, errors: string[]): LawEntry | null {
  if (!isRecord(raw)) return fail(errors, 'A law entry is not an object.');
  const name = String(raw.law);
  const info = findLaw(name);
  if (!info) return fail(errors, `Unknown law "${name}".`);
  if (raw.category !== info.category) errors.push(`${name}: category must be "${info.category}".`);
  if (raw.score !== null && !isScore(raw.score)) return fail(errors, `${name}: score must be an integer from 1 to 5, or null.`);
  return { law: name, category: info.category, score: raw.score, firstReason: readFirstText(raw.violations, 'reason'), firstImprove: readFirstText(raw.improve) };
}

function findMissing(entries: LawEntry[]): string[] {
  const errors = LAWS.filter((info) => !entries.some((entry) => entry.law === info.law)).map((info) => `Missing law "${info.law}".`);
  const twice = entries.filter((entry, index) => entries.findIndex((other) => other.law === entry.law) !== index);
  return [...errors, ...twice.map((entry) => `Law "${entry.law}" appears more than once.`)];
}

/** Reads the `laws` list of a report. Gives the valid entries and the errors (unknown, missing or double laws, bad scores). */
export function readLaws(value: unknown): { laws: LawEntry[]; errors: string[] } {
  const errors: string[] = [];
  if (!Array.isArray(value)) return { laws: [], errors: ['"laws" must be a list.'] };
  const laws = value.map((raw) => readLaw(raw, errors)).filter((entry): entry is LawEntry => entry !== null);
  return { laws, errors: [...errors, ...findMissing(laws)] };
}

/** Tells if a value is an object with all five category keys. */
export function hasAllCategories(value: unknown): boolean {
  return isRecord(value) && CATEGORY_KEYS.every((key) => key in value);
}
