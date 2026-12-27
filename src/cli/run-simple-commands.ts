import { detectProject } from '../detect/detect-project.js';
import { chooseOptionalSkills, choosePreset } from '../presets/choose-preset.js';
import { listNames, PRESETS } from '../presets/presets.js';
import { STYLES } from '../presets/styles.js';
import { WRITING } from '../presets/writing.js';
import { makeScope } from '../write/targets.js';
import { makeBlock, NEVER_LIST } from '../write/make-block.js';
import { makeProjectMarkdown } from '../write/make-project-markdown.js';
import { removeInstall } from '../write/remove-install.js';
import { readOptionalFlags, type CliOptions } from './read-cli-options.js';

/** Runs `declaudify detect`: the text of references/project.md. It writes no file. */
export function runDetect(options: CliOptions): string {
  const scope = makeScope(options.dir, options.global === true, options.home);
  const { preset, style, writing } = choosePreset(scope, options.preset, options.style, options.writing);
  const choices = chooseOptionalSkills(scope, readOptionalFlags(options));
  const project = scope.isGlobal ? null : detectProject(scope.root);
  return makeProjectMarkdown(preset, style, writing, choices, project).trimEnd();
}

/** Runs `declaudify prompt`: the block text (no markers), then the Never list. */
export function runPrompt(options: CliOptions): string {
  const scope = makeScope(options.dir, options.global === true, options.home);
  const { preset, style, writing } = choosePreset(scope, options.preset, options.style, options.writing);
  const choices = chooseOptionalSkills(scope, readOptionalFlags(options));
  const project = scope.isGlobal ? null : detectProject(scope.root);
  const never = NEVER_LIST.map((entry) => `- ${entry}`).join('\n');
  return `${makeBlock(project, preset, style, writing, choices)}\n\nNever:\n${never}`;
}

/** Runs `declaudify remove`: removes both skill copies and both blocks, in a project or (with --global) in the home folder. */
export function runRemove(options: CliOptions): string {
  const removed = removeInstall(makeScope(options.dir, options.global === true, options.home));
  return removed.length === 0 ? 'declaudify: nothing to remove.' : ['declaudify remove', 'Removed:', ...removed.map((path) => `  ${path}`)].join('\n');
}

/** Runs `declaudify list` (also `presets`): the presets, the styles and the writing standards. */
export function runList(): string {
  return `Presets (--preset, UX patterns per product type):\n${listNames(PRESETS)}\n\nStyles (--style, the default UI stack):\n${listNames(STYLES)}\n\nWriting standards (--writing, the standard for UI text and docs):\n${listNames(WRITING)}\n\nAdd --review for the UX review skill, and --ux-expert for the UX engineer skill.`;
}
