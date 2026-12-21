import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Finds the skill folder of this package (next to dist/ and src/). A test can pass its own folder. */
export function findSkillSource(override?: string): string {
  const folder = override ?? fileURLToPath(new URL('../../skill/', import.meta.url));
  if (!existsSync(join(folder, 'SKILL.md'))) throw new Error(`Skill folder not found: ${folder}`);
  return folder;
}
