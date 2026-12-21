import { cpSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

export const SKILL_SOURCE = resolve(import.meta.dirname, 'fixtures', 'skill-source');

/** Copies a fixture to a new temp folder and gives its path. */
export function copyFixture(name: string): string {
  const target = mkdtempSync(join(tmpdir(), 'declaudify-'));
  cpSync(resolve(import.meta.dirname, 'fixtures', name), target, { recursive: true });
  return target;
}
