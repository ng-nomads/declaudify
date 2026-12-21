import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_PATTERN = /\.(ts|html|css|scss|sass|less)$/;

/** Tells if the folder is a new project: no package.json, or no source files under src. */
export function isNewProject(dir: string): boolean {
  return !existsSync(join(dir, 'package.json')) || !hasSourceFiles(join(dir, 'src'));
}

function hasSourceFiles(folder: string): boolean {
  if (!existsSync(folder)) return false;
  return readdirSync(folder, { withFileTypes: true }).some((entry) =>
    entry.isDirectory() ? hasSourceFiles(join(folder, entry.name)) : SOURCE_PATTERN.test(entry.name),
  );
}
