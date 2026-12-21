import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Token } from '../project-types.js';
import { readCustomProperties, readFontFamilies, readHexColors, readThemeLabel } from './read-style-text.js';

/** What the style entry files define. */
export interface StyleFacts {
  tokens: Token[];
  fonts: string[];
  theme: string | null;
  tokenHexes: Set<string>;
}

/** Reads tokens, fonts, theme and token colors from the style entry files. */
export function readStyleFacts(dir: string, files: string[]): StyleFacts {
  const texts = files.filter((file) => existsSync(join(dir, file))).map((file) => ({ file, text: readFileSync(join(dir, file), 'utf8') }));
  const tokens = removeDuplicateNames(texts.flatMap(({ text }) => readCustomProperties(text)));
  const fonts = [...texts.flatMap(({ text }) => readFontFamilies(text)), ...tokens.filter((token) => /^--font/.test(token.name)).map((token) => token.value)];
  const theme = texts.map(({ file, text }) => readThemeLabel(text, file)).find((label) => label !== null) ?? null;
  return { tokens, fonts: [...new Set(fonts)], theme, tokenHexes: collectTokenHexes(tokens, texts) };
}

function removeDuplicateNames(tokens: Token[]): Token[] {
  const seen = new Set<string>();
  return tokens.filter((token) => !seen.has(token.name) && seen.add(token.name));
}

/** Colors in custom properties of any style file, and all colors of a Tailwind config. */
function collectTokenHexes(tokens: Token[], texts: Array<{ file: string; text: string }>): Set<string> {
  const fromTokens = tokens.flatMap((token) => readHexColors(token.value));
  const fromConfigs = texts.filter(({ file }) => file.startsWith('tailwind.config')).flatMap(({ text }) => readHexColors(text));
  return new Set([...fromTokens, ...fromConfigs]);
}
