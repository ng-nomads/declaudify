import type { Rule } from '../check-types.js';
import { angularRules } from './angular.js';
import { colorRules } from './colors.js';
import { contentRules } from './content.js';
import { effectRules } from './effects.js';

/** All rules, in report order. */
export const ALL_RULES: Rule[] = [...colorRules, ...effectRules, ...contentRules, ...angularRules];

/** The ids of all rules. */
export const RULE_IDS: string[] = ALL_RULES.map((rule) => rule.id);
