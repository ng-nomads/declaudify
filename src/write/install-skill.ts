import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ProjectFacts } from '../detect/project-types.js';
import type { PresetName } from '../presets/presets.js';
import type { StyleName } from '../presets/styles.js';
import type { WritingName } from '../presets/writing.js';
import { findReviewSource, findSkillSource } from './find-skill-source.js';
import { makeProjectMarkdown } from './make-project-markdown.js';
import { removeSkillFolder } from './remove-install.js';
import { listReviewFolders, listSkillFolders, pickReviewFolders, pickSkillFolders, type Agent, type InstallScope } from './targets.js';

/** What installSkill needs. `project` is null for a global install. `skillSource` is for tests: a folder to copy instead of the package skill. */
export interface InstallOptions {
  scope: InstallScope;
  agents: Agent[];
  preset: PresetName;
  style: StyleName;
  writing: WritingName;
  /** True: also install the declaudify-review skill. False: remove it. */
  review: boolean;
  project: ProjectFacts | null;
  skillSource?: string;
  reviewSource?: string;
}

/** Copies the skill into the folders of the chosen agents (replacing old copies), writes references/project.md, removes the other copies. With `review`, also copies the review skill next to each one; without it, removes the review copies. Gives the skill folders. */
export function installSkill(options: InstallOptions): string[] {
  const source = findSkillSource(options.skillSource);
  const markdown = makeProjectMarkdown(options.preset, options.style, options.writing, options.review, options.project);
  const wanted = pickSkillFolders(options.scope, options.agents);
  for (const folder of listSkillFolders(options.scope)) if (!wanted.includes(folder)) removeSkillFolder(options.scope, folder);
  for (const folder of wanted) copySkill(source, folder, markdown);
  installReview(options);
  return wanted;
}

function installReview(options: InstallOptions): void {
  const wanted = options.review ? pickReviewFolders(options.scope, options.agents) : [];
  for (const folder of listReviewFolders(options.scope)) if (!wanted.includes(folder)) removeSkillFolder(options.scope, folder);
  if (wanted.length === 0) return;
  const source = findReviewSource(options.reviewSource);
  for (const folder of wanted) {
    rmSync(folder, { recursive: true, force: true });
    cpSync(source, folder, { recursive: true });
  }
}

function copySkill(source: string, target: string, markdown: string): void {
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, { recursive: true });
  mkdirSync(join(target, 'references'), { recursive: true });
  writeFileSync(join(target, 'references', 'project.md'), markdown);
}
