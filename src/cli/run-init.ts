import { detectProject } from '../detect/detect-project.js';
import { describeLibrary } from '../detect/describe-library.js';
import type { ProjectFacts } from '../detect/project-types.js';
import { chooseReview, choosePreset, type PresetChoice } from '../presets/choose-preset.js';
import { installSkill } from '../write/install-skill.js';
import { makeBlock } from '../write/make-block.js';
import { makeScope, pickReviewFolders } from '../write/targets.js';
import { writeBlocks } from '../write/write-blocks.js';
import { readReviewFlag, type CliOptions } from './read-cli-options.js';
import { readAgents } from './read-agents.js';

/** Runs `declaudify init`. `skillSource` and `reviewSource` are for tests. Gives the summary text. */
export function runInit(options: CliOptions, skillSource?: string, reviewSource?: string): string {
  const scope = makeScope(options.dir, options.global === true, options.home);
  const agents = readAgents(options.agents);
  const choice = choosePreset(scope, options.preset, options.style, options.writing);
  const review = chooseReview(scope, readReviewFlag(options));
  const project = scope.isGlobal ? null : detectProject(scope.root);
  const folders = installSkill({ scope, agents, preset: choice.preset, style: choice.style, writing: choice.writing, review, project, skillSource, reviewSource });
  const files = writeBlocks(scope, agents, makeBlock(project, choice.preset, choice.style, choice.writing, review));
  return makeSummary(choice, review, project, [...folders, ...(review ? pickReviewFolders(scope, agents) : [])].map((folder) => `${folder}/`).concat(files));
}

function makeSummary(choice: PresetChoice, review: boolean, project: ProjectFacts | null, written: string[]): string {
  const hint = choice.guessed ? ' (guessed). Change it: declaudify init --preset <name>. List them: declaudify list' : '';
  return [
    project === null ? 'declaudify init --global' : 'declaudify init',
    `Preset: ${choice.preset}${hint}`,
    `Style: ${choice.style}`,
    `Writing: ${choice.writing}`,
    `Review: ${review ? 'on' : 'off'}`,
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
