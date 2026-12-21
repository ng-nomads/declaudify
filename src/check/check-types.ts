import type { ProjectFacts } from '../detect/project-types.js';

/** How serious a finding is. */
export type Severity = 'warn' | 'info';

/** One tell found in one file. */
export interface Finding {
  file: string;
  line: number;
  rule: string;
  message: string;
  severity: Severity;
}

/** What a rule can see about one line. */
export interface RuleContext {
  file: string;
  /** With the dot, for example ".html". */
  extension: string;
  project: ProjectFacts;
  /** Hex colors that the project defines as its own tokens. */
  tokens: ReadonlySet<string>;
  /** True when the line is inside a block whose selector has :hover. */
  insideHover: boolean;
  fileText: string;
  /** The text of this line and the next lines, joined with spaces. */
  lookAhead(count: number): string;
}

/** A hit of a rule that looks at the whole file. */
export interface FileHit {
  line: number;
  message: string;
}

/** One rule. `test` gives a message when the line has the tell, else null. */
export interface Rule {
  id: string;
  severity: Severity;
  extensions: readonly string[];
  test(line: string, context: RuleContext): string | null;
  testFile?(lines: string[], context: RuleContext): FileHit | null;
}

/** What runChecks needs. Paths are relative to dir. */
export interface CheckOptions {
  dir: string;
  paths?: string[];
  ignore?: string[];
}
