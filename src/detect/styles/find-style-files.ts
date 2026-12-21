import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

type StyleEntry = string | { input?: string };
interface AngularJson {
  projects?: Record<string, { architect?: { build?: { options?: { styles?: StyleEntry[] } } } } | undefined>;
}

const FALLBACK_FILES = ['src/styles.scss', 'src/styles.css'];
const TAILWIND_CONFIGS = ['js', 'ts', 'cjs', 'mjs'].map((extension) => `tailwind.config.${extension}`);

/** Finds the style entry files of a project (relative paths): angular.json styles, then src/styles.*, then the Tailwind config. */
export function findStyleFiles(dir: string): string[] {
  const fromAngular = readAngularStyles(dir);
  const entries = fromAngular.length > 0 ? fromAngular : FALLBACK_FILES.filter((file) => existsSync(join(dir, file)));
  const configs = TAILWIND_CONFIGS.filter((file) => existsSync(join(dir, file)));
  return [...new Set([...entries, ...configs])];
}

function readAngularStyles(dir: string): string[] {
  const file = join(dir, 'angular.json');
  if (!existsSync(file)) return [];
  try {
    const json = JSON.parse(readFileSync(file, 'utf8')) as AngularJson;
    const entries = Object.values(json.projects ?? {}).flatMap((project) => project?.architect?.build?.options?.styles ?? []);
    return entries.map(readEntryPath).filter((path) => path !== '' && existsSync(join(dir, path)));
  } catch {
    return [];
  }
}

function readEntryPath(entry: StyleEntry): string {
  const path = typeof entry === 'string' ? entry : (entry.input ?? '');
  return path.replace(/^\.\//, '');
}
