export const STYLE_EXTENSIONS = ['.css', '.scss', '.sass', '.less'] as const;
export const MARKUP_EXTENSIONS = ['.html', '.ts'] as const;
export const ALL_EXTENSIONS = ['.html', '.ts', ...STYLE_EXTENSIONS] as const;

/** Reads all 6-digit hex colors of a line, in lowercase. */
export function readHexes(line: string): string[] {
  return [...line.matchAll(/#[0-9a-f]{6}(?![0-9a-f])/gi)].map((match) => match[0].toLowerCase());
}

/** Tells if a line is only a comment. */
export function isCommentLine(line: string): boolean {
  return /^\s*(\/\/|\/\*|\*|<!--|#)/.test(line);
}
