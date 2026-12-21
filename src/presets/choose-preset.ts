import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listSkillFolders, type InstallScope } from '../write/targets.js';
import { DEFAULT_PRESET, isPreset, PRESET_NAMES, type PresetName } from './presets.js';
import { DEFAULT_STYLE, isStyle, STYLE_NAMES, type StyleName } from './styles.js';

/** The chosen preset and style, and whether init had to guess the preset. */
export interface PresetChoice {
  preset: PresetName;
  style: StyleName;
  guessed: boolean;
}

/** Picks preset and style: the requested one, else the one in an installed project.md, else the default. */
export function choosePreset(scope: InstallScope, requested?: string, requestedStyle?: string): PresetChoice {
  const installedPreset = readInstalledValue(scope, 'Preset');
  const installedStyle = readInstalledValue(scope, 'Style');
  const preset = requested ?? (installedPreset && isPreset(installedPreset) ? installedPreset : undefined);
  const style = requestedStyle ?? (installedStyle && isStyle(installedStyle) ? installedStyle : undefined);
  return { preset: checkPreset(preset ?? DEFAULT_PRESET), style: checkStyle(style ?? DEFAULT_STYLE), guessed: preset === undefined };
}

function checkPreset(name: string): PresetName {
  if (!isPreset(name)) throw new Error(`Unknown preset "${name}". Use ${PRESET_NAMES.join(', ')}.`);
  return name;
}

function checkStyle(name: string): StyleName {
  if (!isStyle(name)) throw new Error(`Unknown style "${name}". Use ${STYLE_NAMES.join(', ')}.`);
  return name;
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
