import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Reads dependencies and devDependencies of the package.json in a folder. Gives {} when there is none. */
export function readDependencies(dir: string): Record<string, string> {
  const file = join(dir, 'package.json');
  if (!existsSync(file)) return {};
  try {
    const manifest = JSON.parse(readFileSync(file, 'utf8')) as Record<string, Record<string, string> | undefined>;
    return { ...manifest.dependencies, ...manifest.devDependencies };
  } catch {
    return {};
  }
}
