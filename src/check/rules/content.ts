import type { Rule } from '../check-types.js';
import { isCommentLine, MARKUP_EXTENSIONS } from './line-tools.js';

/**
 * Emoji choice: every pictograph from U+1F000 up (faces, objects, rocket, flags), plus a fixed list of
 * symbols that agents use as icons: check mark button, sparkles, high voltage, cross mark, heart, star,
 * heavy check, check, hourglass, watch. Copyright, trademark, arrows, math and box drawing stay allowed.
 */
const EMOJI = /[\u{1F000}-\u{1FFFF}\u2705\u2728\u26A1\u274C\u2764\u2B50\u2714\u2713\u23F3\u231B]/u;
const BUZZWORDS = /\b(seamless(ly)?|supercharge[sd]?|unlock(s|ing)?|elevate[sd]?|effortless(ly)?|revolutioni[sz]e[sd]?|cutting-edge|game-?changer|next-level|empower(s|ing)?|harness the power|delve|in today'?s fast-paced)\b/i;
const PLACEHOLDER_PEOPLE = /John Doe|Jane Doe|lorem ipsum|dolor sit amet/i;
const FAKE_STATS = /\b\d+[km]\+\s+(users|customers|developers|teams)\b|99\.9+%\s*uptime/i;

const emojiIcons: Rule = {
  id: 'emoji-icons',
  severity: 'warn',
  extensions: MARKUP_EXTENSIONS,
  test(line, context) {
    if (context.extension === '.ts' && !line.includes('<')) return null;
    return EMOJI.test(line) ? 'Emoji used as an icon. Use an icon from the icon set of the project.' : null;
  },
};

const buzzwords: Rule = {
  id: 'buzzwords',
  severity: 'warn',
  extensions: MARKUP_EXTENSIONS,
  test(line, context) {
    if (isCommentLine(line)) return null;
    if (context.extension === '.ts' && !/['"`<]/.test(line)) return null;
    const word = BUZZWORDS.exec(line)?.[0];
    return word ? `Buzzword "${word}". Say in plain words what the product does.` : null;
  },
};

const placeholderPeople: Rule = {
  id: 'placeholder-people',
  severity: 'warn',
  extensions: MARKUP_EXTENSIONS,
  test(line) {
    const text = PLACEHOLDER_PEOPLE.exec(line)?.[0] ?? FAKE_STATS.exec(line)?.[0];
    return text ? `Placeholder text or fake stat "${text}". Use real content, or leave it out.` : null;
  },
};

export const contentRules: Rule[] = [emojiIcons, buzzwords, placeholderPeople];
