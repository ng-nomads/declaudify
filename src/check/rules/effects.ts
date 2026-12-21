import type { FileHit, Rule } from '../check-types.js';
import { ALL_EXTENSIONS } from './line-tools.js';

const GLASS_PATTERNS = [/backdrop-filter:\s*blur/i, /\bbackdrop-blur/, /(?<![-\w])filter:\s*blur\(\s*([4-9]\d|\d{3})px/i, /\bblur-(2xl|3xl)\b/];
/** Lift: translateY up by px/rem/em (not %), or scale from 1.02 up. Tailwind: hover:-translate-y-*, hover:scale-102 and up. */
const LIFT_VALUE = /translateY\(\s*-\s*\d*\.?\d+(px|rem|em)|scale\(\s*1\.(0[2-9]|1)/i;
const LIFT_CLASS = /\bhover:(-translate-y-|scale-(10[2-9]|1[1-9]\d))/;
const TAILWIND_CARD = /\brounded-(2xl|3xl)\b/;
const RADIUS_CARD = /border-radius:\s*(1[6-9]|[2-9]\d)px/i;
const CARD_LIMIT = 4;
const SHADOW_DISTANCE = 6;
const FADE_PATTERN = /fadeInUp|fade-in-up|slideInUp|animate-fade|data-aos=/i;
const REVEAL_CLASS = /classList[^;\n]*\b(visible|in-view|reveal)\b|\[class\.(visible|in-view|reveal)\]/;

const glassBlur: Rule = {
  id: 'glass-blur',
  severity: 'warn',
  extensions: ALL_EXTENSIONS,
  test: (line) => (GLASS_PATTERNS.some((pattern) => pattern.test(line)) ? 'Glass blur or blur blob. Use a solid surface with a border.' : null),
};

const hoverLift: Rule = {
  id: 'hover-lift',
  severity: 'info',
  extensions: ALL_EXTENSIONS,
  test(line, context) {
    const lifted = (context.insideHover && LIFT_VALUE.test(line)) || LIFT_CLASS.test(line);
    return lifted ? 'Hover lift. Change color or border on hover; do not move the element.' : null;
  },
};

/** A card line: Tailwind rounded-2xl with a shadow, or a big radius with box-shadow within 6 lines. */
function isCardLine(lines: string[], index: number): boolean {
  const line = lines[index] as string;
  if (TAILWIND_CARD.test(line)) return /\bshadow/.test(line);
  if (!RADIUS_CARD.test(line)) return false;
  return lines.slice(Math.max(0, index - SHADOW_DISTANCE), index + SHADOW_DISTANCE + 1).some((near) => /box-shadow/i.test(near));
}

function countCards(lines: string[]): FileHit | null {
  const cardLines = lines.flatMap((_, index) => (isCardLine(lines, index) ? [index] : []));
  if (cardLines.length < CARD_LIMIT) return null;
  return { line: (cardLines[0] as number) + 1, message: `${cardLines.length} card-like blocks in this file. Use plain sections, lists or tables for most of it.` };
}

const cardOveruse: Rule = {
  id: 'card-overuse',
  severity: 'info',
  extensions: ALL_EXTENSIONS,
  test: () => null,
  testFile: (lines) => countCards(lines),
};

const borderLeftAccent: Rule = {
  id: 'border-left-accent',
  severity: 'info',
  extensions: ALL_EXTENSIONS,
  test: (line) => (/border-left:\s*[3-9]px\s+solid|\bborder-l-(4|8)\b/i.test(line) ? 'Thick colored left border. Use a heading, an icon or a background tint.' : null),
};

const fadeInUp: Rule = {
  id: 'fade-in-up',
  severity: 'info',
  extensions: ALL_EXTENSIONS,
  test(line, context) {
    const observer = context.extension === '.ts' && /IntersectionObserver/.test(line) && REVEAL_CLASS.test(context.fileText);
    return FADE_PATTERN.test(line) || observer ? 'Fade-in-up on scroll. Show content at once; keep motion for state changes.' : null;
  },
};

export const effectRules: Rule[] = [glassBlur, hoverLift, cardOveruse, borderLeftAccent, fadeInUp];
