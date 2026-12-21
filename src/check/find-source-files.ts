import { existsSync, readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { ALL_EXTENSIONS } from './rules/line-tools.js';

/** Folders that never hold project UI code. `.claude`, `.agents` and `skills` hold copies of the skill itself. */
const SKIPPED_FOLDERS = new Set(['node_modules', 'dist', '.angular', '.git', 'coverage', '.claude', '.agents', 'skills']);

/** Finds the files to check under some paths: .html .ts .scss .css .sass .less, but not *.spec.ts. Sorted, no duplicates. */
export function findSourceFiles(roots: string[]): string[] {
  const found = roots.flatMap((root) => (existsSync(root) ? collectFiles(root) : []));
  return [...new Set(found)].sort();
}

function collectFiles(path: string): string[] {
  if (!statSync(path).isDirectory()) return isCheckable(path) ? [path] : [];
  const entries = readdirSync(path, { withFileTypes: true }).sort((first, second) => first.name.localeCompare(second.name));
  return entries.flatMap((entry) => {
    if (entry.isDirectory()) return SKIPPED_FOLDERS.has(entry.name) ? [] : collectFiles(join(path, entry.name));
    return isCheckable(entry.name) ? [join(path, entry.name)] : [];
  });
}

function isCheckable(name: string): boolean {
  return (ALL_EXTENSIONS as readonly string[]).includes(extname(name)) && !name.endsWith('.spec.ts');
}
