import { runCheckReport } from '../check/run-checks.js';
import { formatFindings } from '../check/format-findings.js';
import type { CliOptions } from './read-cli-options.js';

/** The text to print and the exit code. */
export interface CommandResult {
  text: string;
  exitCode: number;
}

/** Runs `declaudify check`. Exit code 1 only with --strict and at least one warn finding. */
export function runCheckCommand(options: CliOptions): CommandResult {
  const ignore = options.ignore?.flatMap((value) => value.split(',')).map((rule) => rule.trim()).filter(Boolean);
  const { findings, fileCount } = runCheckReport({ dir: options.dir ?? '.', paths: options.paths, ignore });
  const text = options.json ? JSON.stringify(findings, null, 2) : fileCount === 0 ? 'No UI files found' : formatFindings(findings);
  const failed = options.strict === true && findings.some((finding) => finding.severity === 'warn');
  return { text, exitCode: failed ? 1 : 0 };
}
