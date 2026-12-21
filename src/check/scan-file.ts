import type { ProjectFacts } from '../detect/project-types.js';
import type { Finding, Rule, RuleContext } from './check-types.js';
import { markHoverLines } from './mark-hover-lines.js';

/** One file to scan. `file` is the path shown in reports. */
export interface SourceFile {
  file: string;
  extension: string;
  text: string;
}

const IGNORE_FILE = 'declaudify-ignore-file';
const IGNORE_NEXT_LINE = 'declaudify-ignore-next-line';

/** Runs the rules on one file and gives the findings, in line order. Honors the ignore comments. */
export function scanFile(source: SourceFile, project: ProjectFacts, rules: Rule[]): Finding[] {
  if (source.text.includes(IGNORE_FILE)) return [];
  const lines = source.text.split(/\r?\n/);
  const hover = markHoverLines(lines);
  const makeContext = (index: number): RuleContext => ({
    file: source.file,
    extension: source.extension,
    project,
    tokens: project.tokenHexes,
    insideHover: hover[index] ?? false,
    fileText: source.text,
    lookAhead: (count) => lines.slice(index, index + count + 1).join(' '),
  });
  const active = rules.filter((rule) => rule.extensions.includes(source.extension));
  const found = [...scanLines(source, lines, active, makeContext), ...scanWholeFile(source, lines, active, makeContext)];
  return found.filter((finding) => !isSuppressed(lines, finding.line)).sort((first, second) => first.line - second.line);
}

function isSuppressed(lines: string[], line: number): boolean {
  return (lines[line - 2] ?? '').includes(IGNORE_NEXT_LINE);
}

function scanLines(source: SourceFile, lines: string[], rules: Rule[], makeContext: (index: number) => RuleContext): Finding[] {
  return lines.flatMap((text, index) => {
    const context = makeContext(index);
    return rules.flatMap((rule) => {
      const message = rule.test(text, context);
      return message ? [makeFinding(source, rule, index + 1, message)] : [];
    });
  });
}

function scanWholeFile(source: SourceFile, lines: string[], rules: Rule[], makeContext: (index: number) => RuleContext): Finding[] {
  return rules.flatMap((rule) => {
    const hit = rule.testFile?.(lines, makeContext(0));
    return hit ? [makeFinding(source, rule, hit.line, hit.message)] : [];
  });
}

function makeFinding(source: SourceFile, rule: Rule, line: number, message: string): Finding {
  return { file: source.file, line, rule: rule.id, message, severity: rule.severity };
}
