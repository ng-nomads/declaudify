import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { OptionalSkill } from './optional/optional-skills.js';

/** Finds the skill folder of this package (next to dist/ and src/). A test can pass its own folder. */
export function findSkillSource(override?: string): string {
  const folder = override ?? fileURLToPath(new URL('../../skill/', import.meta.url));
  if (!existsSync(join(folder, 'SKILL.md'))) throw new Error(`Skill folder not found: ${folder}`);
  return folder;
}

/** Finds the folder of an optional skill of this package (next to skill/). A test can pass its own folder. */
export function findOptionalSource(skill: OptionalSkill, override?: string): string {
  const folder = override ?? fileURLToPath(new URL(`../../${skill.source}/`, import.meta.url));
  if (!existsSync(join(folder, 'SKILL.md'))) throw new Error(`${skill.label} skill folder not found: ${folder}`);
  return folder;
}
