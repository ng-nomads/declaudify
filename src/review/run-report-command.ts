import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { checkReport } from './check-report.js';
import { formatReport } from './format-report.js';
import type { ReportResult } from './report-types.js';

/** The text to print and the exit code. */
export interface ReportOutcome {
  text: string;
  exitCode: number;
}

/** What `declaudify report` needs. */
export interface ReportOptions {
  dir?: string;
  file?: string;
  min?: string;
  json?: boolean;
}

function readMinimum(value: string | undefined): number | undefined {
  if (value === undefined) return undefined;
  const minimum = Number(value);
  if (!Number.isFinite(minimum) || minimum < 1 || minimum > 5) throw new Error(`--min must be a number from 1 to 5, not "${value}".`);
  return minimum;
}

function readReportFile(path: string): unknown {
  if (!existsSync(path)) throw new Error(`Report not found: ${path}. Ask the agent to write it, or give a file.`);
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return null;
  }
}

function pickExitCode(result: ReportResult, minimum: number | undefined): number {
  if (!result.valid) return 1;
  return minimum !== undefined && result.site.score < minimum ? 2 : 0;
}

/** Runs `declaudify report`. Exit code: 0 ok, 1 invalid file, 2 site score below --min. */
export function runReportCommand(options: ReportOptions): ReportOutcome {
  const minimum = readMinimum(options.min);
  const path = resolve(options.dir ?? '.', options.file ?? 'ux-review.json');
  const result = checkReport(path, readReportFile(path));
  const exitCode = pickExitCode(result, minimum);
  const note = exitCode === 2 ? `\n\nSite score ${result.site.score} is below the minimum ${minimum}.` : '';
  return { text: options.json ? JSON.stringify(result, null, 2) : `${formatReport(result)}${note}`, exitCode };
}
