import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { OPTIONAL_SKILLS, type OptionalChoices } from '../write/optional/optional-skills.js';
import { listSkillFolders, type InstallScope } from '../write/targets.js';
import { DEFAULT_PRESET, isPreset, PRESET_NAMES, type PresetName } from './presets.js';
import { DEFAULT_STYLE, isStyle, STYLE_NAMES, type StyleName } from './styles.js';
import { DEFAULT_WRITING, isWriting, WRITING_NAMES, type WritingName } from './writing.js';

/** The chosen preset, style and writing standard, and whether init had to guess the preset. */
export interface PresetChoice {
  preset: PresetName;
  style: StyleName;
  writing: WritingName;
  guessed: boolean;
}

/** Picks preset, style and writing standard: the requested one, else the one in an installed project.md, else the default. */
export function choosePreset(scope: InstallScope, requested?: string, requestedStyle?: string, requestedWriting?: string): PresetChoice {
  const installedPreset = readInstalledValue(scope, 'Preset');
  const installedStyle = readInstalledValue(scope, 'Style');
  const preset = requested ?? (installedPreset && isPreset(installedPreset) ? installedPreset : undefined);
  const installedWriting = readInstalledValue(scope, 'Writing');
  const style = requestedStyle ?? (installedStyle && isStyle(installedStyle) ? installedStyle : undefined);
  const writing = requestedWriting ?? (installedWriting && isWriting(installedWriting) ? installedWriting : undefined);
  return { preset: checkPreset(preset ?? DEFAULT_PRESET), style: checkStyle(style ?? DEFAULT_STYLE), writing: checkWriting(writing ?? DEFAULT_WRITING), guessed: preset === undefined };
}

function checkPreset(name: string): PresetName {
  if (!isPreset(name)) throw new Error(`Unknown preset "${name}". Use ${PRESET_NAMES.join(', ')}.`);
  return name;
}

function checkStyle(name: string): StyleName {
  if (!isStyle(name)) throw new Error(`Unknown style "${name}". Use ${STYLE_NAMES.join(', ')}.`);
  return name;
}

function checkWriting(name: string): WritingName {
  if (!isWriting(name)) throw new Error(`Unknown writing standard "${name}". Use ${WRITING_NAMES.join(', ')}.`);
  return name;
}

/** Tells which optional skills are on: the requested choice, else its line (such as `Review:`) of an installed project.md, else off. */
export function chooseOptionalSkills(scope: InstallScope, requested: OptionalChoices = {}): OptionalChoices {
  return Object.fromEntries(OPTIONAL_SKILLS.map((skill) => [skill.key, requested[skill.key] ?? readInstalledValue(scope, skill.label) === 'on']));
}

/** Reads a line such as `Preset: docs` of an installed references/project.md. */
export function readInstalledValue(scope: InstallScope, key: string): string | null {
  for (const folder of listSkillFolders(scope)) {
    const file = join(folder, 'references', 'project.md');
    const value = existsSync(file) ? new RegExp(`^${key}:\\s*(\\S+)`, 'm').exec(readFileSync(file, 'utf8'))?.[1] : undefined;
    if (value) return value;
  }
  return null;
}
