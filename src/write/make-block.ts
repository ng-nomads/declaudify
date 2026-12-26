import { describeLibrary } from '../detect/describe-library.js';
import type { ProjectFacts } from '../detect/project-types.js';
import type { PresetName } from '../presets/presets.js';
import type { StyleName } from '../presets/styles.js';
import type { WritingName } from '../presets/writing.js';
import { pickChosenSkills, type OptionalChoices } from './optional/optional-skills.js';

/** The tells that an agent must never build. */
export const NEVER_LIST = [
  'gradient text',
  'purple or indigo gradients',
  'emoji as icons',
  'glass blur',
  'cards in cards',
  'hover lift on every card',
  'buzzwords',
  'fake people or stats',
];

/** Makes the text of the managed block (without the markers). Same facts give the same text. */
export function makeBlock(project: ProjectFacts | null, preset: PresetName, style: StyleName, writing: WritingName, choices: OptionalChoices = {}): string {
  return [
    '## UI and UX',
    'Do not make this app look like a default AI-built site. Before you build or change any UI, read the `declaudify` skill.',
    describeDesignSystem(project, style),
    `- Product type: ${preset}. Follow \`references/presets/${preset}.md\` of the skill.`,
    `- Writing: ${writing}. Follow \`references/writing/${writing}.md\` of the skill for UI text and docs.`,
    `- Never: ${NEVER_LIST.join(', ')}.`,
    ...pickChosenSkills(choices).map((skill) => skill.blockLine),
    '- After UI changes, run `npx @ng-nomads/declaudify check` and fix what it reports.',
  ].join('\n');
}

function describeDesignSystem(project: ProjectFacts | null, style: StyleName): string {
  const styleText = `Style: ${style}. Use the components and theme of \`references/styles/${style}.md\` of the skill.`;
  if (project === null) return `- ${styleText} If the project has its own design system, that wins.`;
  if (project.isNewProject || !project.hasDesignSystem) return `- ${styleText}`;
  const library = describeLibrary(project);
  if (library === null) return `- Design system: ${project.tokenCount} CSS custom properties in ${project.styleFiles[0]}. Use these tokens. Do not hard-code colors or fonts in components.`;
  const parts = [library, project.theme].filter(Boolean);
  return `- Design system: ${parts.join(', ')}. Use its components and tokens. Do not hand-write buttons, inputs, selects or dialogs.`;
}
