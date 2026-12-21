import type { Token } from '../project-types.js';

/** Reads every custom property `--name: value;` of a style text. */
export function readCustomProperties(text: string): Token[] {
  const found = [...text.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)];
  return found.map((match) => ({ name: match[1] as string, value: (match[2] as string).replace(/\s+/g, ' ').trim() }));
}

/** Reads the values of `font-family:` and of a Tailwind `fontFamily` block. */
export function readFontFamilies(text: string): string[] {
  const plain = [...text.matchAll(/font-family\s*:\s*([^;}\n]+)/gi)].map((match) => (match[1] as string).trim());
  const block = /fontFamily\s*:\s*\{([^}]*)\}/.exec(text)?.[1] ?? '';
  const quoted = [...block.matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1] as string);
  return quoted.length > 0 ? [...plain, quoted.join(', ')] : plain;
}

/** Reads all 6-digit hex colors of a text, in lowercase. */
export function readHexColors(text: string): string[] {
  return [...text.matchAll(/#[0-9a-f]{6}(?![0-9a-f])/gi)].map((match) => match[0].toLowerCase());
}

/** Names the theme setup found in a style text, or null. */
export function readThemeLabel(text: string, file: string): string | null {
  if (/\bmat\.(theme\(|define-theme)/.test(text)) return `Material 3 theme in ${file}`;
  if (/@include\s+mat\./.test(text)) return `Material theme in ${file}`;
  if (/@theme\b/.test(text)) return `Tailwind @theme block in ${file}`;
  return null;
}
