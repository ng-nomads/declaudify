import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** The optional declaudify.json of a project. */
export interface CheckConfig {
  ignore: string[];
  paths: string[];
}

/** Reads <dir>/declaudify.json: { "ignore": [rule ids], "paths": [folders] }. Gives empty lists when missing. */
export function readConfig(dir: string): CheckConfig {
  const file = join(dir, 'declaudify.json');
  if (!existsSync(file)) return { ignore: [], paths: [] };
  try {
    const json = JSON.parse(readFileSync(file, 'utf8')) as Partial<Record<keyof CheckConfig, unknown>>;
    return { ignore: readTextList(json.ignore), paths: readTextList(json.paths) };
  } catch {
    throw new Error(`Cannot read ${file}. Use JSON like { "ignore": ["rule-id"], "paths": ["src"] }.`);
  }
}

function readTextList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];
}
