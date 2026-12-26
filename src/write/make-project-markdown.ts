import { describeLibrary } from '../detect/describe-library.js';
import type { ProjectFacts } from '../detect/project-types.js';
import type { PresetName } from '../presets/presets.js';
import type { StyleName } from '../presets/styles.js';
import type { WritingName } from '../presets/writing.js';
import { describeChoices, type OptionalChoices } from './optional/optional-skills.js';

const NEW_PROJECT_SECTION = '## New project\nNew project: no code yet. Use the default style below.';
const NO_DESIGN_SYSTEM_SECTION = '## No design system found\nUse the default style below.';
const GLOBAL_SECTION = '## Global default\nGlobal default. In a project with its own design system, that wins.';

/** Makes references/project.md: preset, style, writing standard, each optional skill on or off and (for a project) its design system. `project` is null for a global install. */
export function makeProjectMarkdown(preset: PresetName, style: StyleName, writing: WritingName, choices: OptionalChoices, project: ProjectFacts | null): string {
  const sections = [
    '# This project',
    `Preset: ${preset}\nStyle: ${style}\nWriting: ${writing}\n${describeChoices(choices).join('\n')}`,
    project === null ? GLOBAL_SECTION : pickMainSection(project),
    project === null ? `Otherwise follow \`references/styles/${style}.md\`.` : makeStyleSentence(style),
    project === null ? '' : makeTokenSection(project),
    project === null ? '' : makeFontSection(project),
  ];
  return `${sections.filter(Boolean).join('\n\n')}\n`;
}

function makeStyleSentence(style: StyleName): string {
  return `If the project has its own design system (above), that wins; else follow references/styles/${style}.md.`;
}

function pickMainSection(project: ProjectFacts): string {
  if (project.isNewProject) return NEW_PROJECT_SECTION;
  return project.hasDesignSystem ? makeDesignSystemSection(project) : NO_DESIGN_SYSTEM_SECTION;
}

function makeDesignSystemSection(project: ProjectFacts): string {
  const lines = [
    describeLibrary(project) && `- Component library: ${describeLibrary(project)}`,
    project.theme && `- Theme: ${project.theme}`,
    project.styling && `- Styling: ${project.styling}`,
    project.styleFiles.length > 0 && `- Style files: ${project.styleFiles.join(', ')}`,
  ].filter(Boolean);
  return `## Design system\n${lines.join('\n')}\n\nUse these first. They win over every preset and every example in this skill.`;
}

function makeTokenSection(project: ProjectFacts): string {
  if (project.tokens.length === 0) return '';
  const rows = project.tokens.map((token) => `| \`${token.name}\` | \`${token.value.replace(/\|/g, '\\|')}\` |`);
  return `## Tokens\n| Token | Value |\n| --- | --- |\n${rows.join('\n')}`;
}

function makeFontSection(project: ProjectFacts): string {
  if (project.fonts.length === 0) return '';
  return `## Fonts\n${project.fonts.map((font) => `- ${font}`).join('\n')}`;
}
