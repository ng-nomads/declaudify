import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ProjectFacts } from '../detect/project-types.js';
import type { PresetName } from '../presets/presets.js';
import type { StyleName } from '../presets/styles.js';
import type { WritingName } from '../presets/writing.js';
import { findOptionalSource, findSkillSource } from './find-skill-source.js';
import { makeProjectMarkdown } from './make-project-markdown.js';
import { OPTIONAL_SKILLS, type OptionalSkill } from './optional/optional-skills.js';
import { removeSkillFolder } from './remove-install.js';
import { listOptionalFolders, listSkillFolders, pickOptionalFolders, pickSkillFolders, type Agent, type InstallScope } from './targets.js';

/** What installSkill needs. `project` is null for a global install. `skillSource` is for tests: a folder to copy instead of the package skill. */
export interface InstallOptions {
  scope: InstallScope;
  agents: Agent[];
  preset: PresetName;
  style: StyleName;
  writing: WritingName;
  /** True: also install the declaudify-review skill. False: remove it. */
  review: boolean;
  /** True: also install the declaudify-ux skill. Else: remove it. */
  ux?: boolean;
  project: ProjectFacts | null;
  skillSource?: string;
  reviewSource?: string;
  uxSource?: string;
}

/** Copies the skill into the folders of the chosen agents (replacing old copies), writes references/project.md, removes the other copies. Copies each optional skill that is on next to each one, and removes the copies of the others. Gives the skill folders. */
export function installSkill(options: InstallOptions): string[] {
  const source = findSkillSource(options.skillSource);
  const markdown = makeProjectMarkdown(options.preset, options.style, options.writing, options, options.project);
  const wanted = pickSkillFolders(options.scope, options.agents);
  for (const folder of listSkillFolders(options.scope)) if (!wanted.includes(folder)) removeSkillFolder(options.scope, folder);
  for (const folder of wanted) copySkill(source, folder, markdown);
  for (const skill of OPTIONAL_SKILLS) installOptional(skill, options);
  return wanted;
}

function installOptional(skill: OptionalSkill, options: InstallOptions): void {
  const wanted = options[skill.key] ? pickOptionalFolders(options.scope, options.agents, skill) : [];
  for (const folder of listOptionalFolders(options.scope, skill)) if (!wanted.includes(folder)) removeSkillFolder(options.scope, folder);
  if (wanted.length === 0) return;
  const source = findOptionalSource(skill, options[`${skill.key}Source`]);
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
