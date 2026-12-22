/** The writing standards. Each one has a file in the skill: references/writing/<name>.md. */
export const WRITING = {
  ste: 'ASD-STE100 Simplified Technical English: short sentences, one meaning per word, active voice (default).',
  plain: 'Plain language (ISO 24495-1): for readers who are not experts, the reader finds, understands and uses the text.',
  google: 'Google developer documentation style guide: conversational, second person, present tense.',
  microsoft: 'Microsoft Writing Style Guide: warm and crisp, short words, sentence-case headings.',
} as const;

export type WritingName = keyof typeof WRITING;

/** The names of all writing standards, in listing order. */
export const WRITING_NAMES = Object.keys(WRITING) as WritingName[];

/** The writing standard that init uses when nobody names one. */
export const DEFAULT_WRITING: WritingName = 'ste';

/** Tells if a text is the name of a writing standard. */
export function isWriting(value: string): value is WritingName {
  return (WRITING_NAMES as string[]).includes(value);
}
