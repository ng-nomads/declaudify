import { detectProject } from '../detect/detect-project.js';
import { describeLibrary } from '../detect/describe-library.js';
import type { ProjectFacts } from '../detect/project-types.js';
import { choosePreset, type PresetChoice } from '../presets/choose-preset.js';
import { installSkill } from '../write/install-skill.js';
import { makeBlock } from '../write/make-block.js';
import { makeScope } from '../write/targets.js';
import { writeBlocks } from '../write/write-blocks.js';
import type { CliOptions } from './read-cli-options.js';
import { readAgents } from './read-agents.js';

/** Runs `declaudify init`. `skillSource` is for tests. Gives the summary text. */
export function runInit(options: CliOptions, skillSource?: string): string {
  const scope = makeScope(options.dir, options.global === true, options.home);
  const agents = readAgents(options.agents);
  const choice = choosePreset(scope, options.preset, options.style, options.writing);
  const project = scope.isGlobal ? null : detectProject(scope.root);
  const folders = installSkill({ scope, agents, preset: choice.preset, style: choice.style, writing: choice.writing, project, skillSource });
  const files = writeBlocks(scope, agents, makeBlock(project, choice.preset, choice.style, choice.writing));
  return makeSummary(choice, project, [...folders.map((folder) => `${folder}/`), ...files]);
}

function makeSummary(choice: PresetChoice, project: ProjectFacts | null, written: string[]): string {
  const hint = choice.guessed ? ' (guessed). Change it: declaudify init --preset <name>. List them: declaudify list' : '';
  return [
    project === null ? 'declaudify init --global' : 'declaudify init',
    `Preset: ${choice.preset}${hint}`,
    `Style: ${choice.style}`,
    `Writing: ${choice.writing}`,
    `Design system: ${describeDesignSystem(project)}`,
    'Written:',
    ...written.map((path) => `  ${path}`),
  ].join('\n');
}

function describeDesignSystem(project: ProjectFacts | null): string {
  if (project === null) return 'none (global install, each project can have its own)';
  if (project.isNewProject) return 'new project (no code yet)';
  if (!project.hasDesignSystem) return 'none found';
  return [describeLibrary(project), project.theme, `${project.tokenCount} tokens`].filter(Boolean).join(', ');
}
