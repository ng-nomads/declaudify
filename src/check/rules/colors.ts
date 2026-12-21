import type { Rule, RuleContext } from '../check-types.js';
import { ALL_EXTENSIONS, readHexes } from './line-tools.js';

const PURPLE_HEXES = new Set(['#8b5cf6', '#7c3aed', '#6d28d9', '#a855f7', '#9333ea', '#6366f1', '#4f46e5', '#4338ca', '#ec4899', '#db2777', '#d946ef', '#c026d3']);
const INDIGO_HEXES = new Set(['#4f46e5', '#6366f1', '#4338ca', '#7c3aed', '#8b5cf6']);
const CLAUDE_HEXES = new Set(['#faf9f5', '#f5f4ed', '#f0eee6', '#d97757', '#c96442', '#cc785c', '#da7756', '#f4f3ee']);

const GRADIENT_CALL = /\b(linear|radial)-gradient\(/i;
const PURPLE_NAME = /\b(purple|violet|indigo|magenta|fuchsia)\b/i;
const PURPLE_CLASS = /\b(from|via|to)-(purple|violet|indigo|fuchsia|pink)-\d+\b/;
const INDIGO_CLASS = /\b(bg|text|border|ring|from|to)-(indigo|violet)-(500|600|700)\b/;
const TEXT_CLIP = /background-clip:\s*text/i;

/** Finds the hex colors of a line that are in the list and that the project does not define as tokens. */
function findForeignHexes(line: string, list: Set<string>, context: RuleContext): string[] {
  return readHexes(line).filter((hex) => list.has(hex) && !context.tokens.has(hex));
}

function hasPurpleGradient(line: string, context: RuleContext): boolean {
  if (PURPLE_CLASS.test(line)) return true;
  if (!GRADIENT_CALL.test(line)) return false;
  return PURPLE_NAME.test(line) || findForeignHexes(line, PURPLE_HEXES, context).length > 0;
}

const gradientText: Rule = {
  id: 'gradient-text',
  severity: 'warn',
  extensions: ALL_EXTENSIONS,
  test(line) {
    const clipped = TEXT_CLIP.test(line) || /\bbg-clip-text\b/.test(line);
    const tailwindGradient = /\btext-transparent\b/.test(line) && /\bbg-gradient/.test(line);
    return clipped || tailwindGradient ? 'Gradient text. Use one solid text color from the design tokens.' : null;
  },
};

const purpleGradient: Rule = {
  id: 'purple-gradient',
  severity: 'warn',
  extensions: ALL_EXTENSIONS,
  test: (line, context) => (hasPurpleGradient(line, context) ? 'Purple or indigo gradient. Use a flat surface color from the design tokens.' : null),
};

const defaultIndigo: Rule = {
  id: 'default-indigo',
  severity: 'warn',
  extensions: ALL_EXTENSIONS,
  test(line, context) {
    if (hasPurpleGradient(line, context)) return null;
    const found = findForeignHexes(line, INDIGO_HEXES, context).length > 0 || INDIGO_CLASS.test(line);
    return found ? 'Default indigo accent. Use the brand color of the project tokens.' : null;
  },
};

const BACKGROUND = /\bbackground(-color)?\s*:|\bbg-\[#|--(bg|background|paper|page|surface|canvas)[\w-]*\s*:/i;

/** True for a very light, warm color (cream, ivory, off-white paper): all channels 230 or more, red over green over blue, a small spread. */
function isWarmCream(hex: string): boolean {
  if (hex.length !== 7) return false;
  const [red, green, blue] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  const spread = red - blue;
  return blue >= 230 && red >= green && green >= blue && spread >= 5 && spread <= 40;
}

/** True when a background on the line uses a cream color that the project does not define as a token. */
function hasCreamBackground(line: string, context: RuleContext): boolean {
  if (!BACKGROUND.test(line)) return false;
  return readHexes(line).some((hex) => isWarmCream(hex) && !context.tokens.has(hex));
}

const claudePalette: Rule = {
  id: 'claude-palette',
  severity: 'warn',
  extensions: ALL_EXTENSIONS,
  test(line, context) {
    const found = findForeignHexes(line, CLAUDE_HEXES, context).length > 0 || hasCreamBackground(line, context);
    return found ? 'Cream and terracotta palette of AI tools. Use the colors of the project tokens.' : null;
  },
};

export const colorRules: Rule[] = [gradientText, purpleGradient, defaultIndigo, claudePalette];
