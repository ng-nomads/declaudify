import { readFileSync } from 'node:fs';
import { extname, relative, resolve, sep } from 'node:path';
import { detectProject } from '../detect/detect-project.js';
import type { CheckOptions, Finding } from './check-types.js';
import { findSourceFiles } from './find-source-files.js';
import { readConfig } from './read-config.js';
import { ALL_RULES, RULE_IDS } from './rules/index.js';
import { scanFile } from './scan-file.js';

/** The findings, and how many files were scanned. */
export interface CheckReport {
  findings: Finding[];
  fileCount: number;
}

/** Checks UI source files for tells of the default AI look. Merges the options with declaudify.json. */
export function runChecks(options: CheckOptions): Finding[] {
  return runCheckReport(options).findings;
}

/** Same as runChecks, but also tells how many files were scanned. */
export function runCheckReport(options: CheckOptions): CheckReport {
  const dir = resolve(options.dir);
  const config = readConfig(dir);
  const ignored = new Set([...config.ignore, ...(options.ignore ?? [])]);
  assertKnownRules(ignored);
  const rules = ALL_RULES.filter((rule) => !ignored.has(rule.id));
  const project = detectProject(dir);
  const files = findSourceFiles(pickRoots(dir, options.paths, config.paths));
  const findings = files.flatMap((path) => scanFile({ file: toReportPath(dir, path), extension: extname(path), text: readFileSync(path, 'utf8') }, project, rules));
  return { findings, fileCount: files.length };
}

function pickRoots(dir: string, flagPaths: string[] | undefined, configPaths: string[]): string[] {
  const names = flagPaths && flagPaths.length > 0 ? flagPaths : configPaths.length > 0 ? configPaths : ['src'];
  return names.map((name) => resolve(dir, name));
}

function assertKnownRules(ids: Set<string>): void {
  const unknown = [...ids].find((id) => !RULE_IDS.includes(id));
  if (unknown) throw new Error(`Unknown rule "${unknown}". Rules: ${RULE_IDS.join(', ')}.`);
}

function toReportPath(dir: string, path: string): string {
  return relative(dir, path).split(sep).join('/');
}
