import { existsSync, readdirSync, rmdirSync, rmSync } from 'node:fs';
import { dirname, relative } from 'node:path';
import { removeBlock } from './managed-block.js';
import { OPTIONAL_SKILLS } from './optional/optional-skills.js';
import { listBlockFiles, listOptionalFolders, listSkillFolders, type InstallScope } from './targets.js';

/** Removes one skill folder, then its parent folders when they are empty (never above the scope root). Tells if it removed something. */
export function removeSkillFolder(scope: InstallScope, folder: string): boolean {
  if (!existsSync(folder)) return false;
  rmSync(folder, { recursive: true, force: true });
  removeEmptyParents(scope.root, folder);
  return true;
}

/** Removes the empty parent folders of a path, never the scope root or above it. */
export function removeEmptyParents(root: string, folder: string): void {
  for (let parent = dirname(folder); isBelow(root, parent); parent = dirname(parent)) {
    if (!existsSync(parent) || readdirSync(parent).length > 0) return;
    rmdirSync(parent);
  }
}

/** Removes the managed block of a file, then the parent folders that are now empty. */
export function removeBlockAndFolders(scope: InstallScope, file: string): boolean {
  const removed = removeBlock(file);
  removeEmptyParents(scope.root, file);
  return removed;
}

function isBelow(root: string, path: string): boolean {
  const way = relative(root, path);
  return way !== '' && !way.startsWith('..');
}

/** Removes both skill copies, the optional skill copies and both managed blocks of a scope (a project, or the home folder). Gives the paths it changed. */
export function removeInstall(scope: InstallScope): string[] {
  const files = listBlockFiles(scope).filter((file) => removeBlockAndFolders(scope, file));
  const folders = [...listSkillFolders(scope), ...OPTIONAL_SKILLS.flatMap((skill) => listOptionalFolders(scope, skill))].filter((folder) => removeSkillFolder(scope, folder));
  return [...folders, ...files];
}
