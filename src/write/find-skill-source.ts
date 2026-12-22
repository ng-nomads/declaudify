import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Finds the skill folder of this package (next to dist/ and src/). A test can pass its own folder. */
export function findSkillSource(override?: string): string {
  const folder = override ?? fileURLToPath(new URL('../../skill/', import.meta.url));
  if (!existsSync(join(folder, 'SKILL.md'))) throw new Error(`Skill folder not found: ${folder}`);
  return folder;
}

/** Finds the review skill folder of this package (skill-review/, next to skill/). A test can pass its own folder. */
export function findReviewSource(override?: string): string {
  const folder = override ?? fileURLToPath(new URL('../../skill-review/', import.meta.url));
  if (!existsSync(join(folder, 'SKILL.md'))) throw new Error(`Review skill folder not found: ${folder}`);
  return folder;
}
