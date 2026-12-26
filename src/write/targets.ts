import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import type { OptionalSkill } from './optional/optional-skills.js';

/** The agents that declaudify installs for. */
export const AGENTS = ['claude', 'codex', 'vibe'] as const;
export type Agent = (typeof AGENTS)[number];

/** Where an install goes: one project folder, or the home folder of the user (for all projects). */
export interface InstallScope {
  root: string;
  isGlobal: boolean;
  /** True when CODEX_HOME and VIBE_HOME may move the global folders (no home was given). */
  useEnv: boolean;
}

/** The skill folder and the rules file of one agent (absolute paths). */
export interface AgentTarget {
  skillFolder: string;
  blockFile: string;
}

/** Makes the scope of an install. Global: `home` or DECLAUDIFY_HOME or the real home folder. */
export function makeScope(dir: string | undefined, isGlobal: boolean, home?: string): InstallScope {
  if (!isGlobal) return { root: resolve(dir ?? '.'), isGlobal, useEnv: false };
  const given = home ?? process.env.DECLAUDIFY_HOME;
  return { root: resolve(given ?? homedir()), isGlobal, useEnv: given === undefined };
}

function pickHome(variable: string, folder: string, scope: InstallScope): string {
  const fromEnv = scope.useEnv ? process.env[variable] : undefined;
  return fromEnv ? resolve(fromEnv) : join(scope.root, folder);
}

/**
 * Global places: Claude Code ~/.claude/CLAUDE.md and ~/.claude/skills; Codex $CODEX_HOME/AGENTS.md and
 * $CODEX_HOME/skills; Mistral Vibe $VIBE_HOME/AGENTS.md and the shared ~/.agents/skills.
 * Project places: Claude uses CLAUDE.md and .claude/skills; Codex and Vibe share AGENTS.md and .agents/skills.
 */
export function readTargets(scope: InstallScope): Record<Agent, AgentTarget> {
  const { root } = scope;
  if (!scope.isGlobal) {
    const shared = { skillFolder: join(root, '.agents/skills/declaudify'), blockFile: join(root, 'AGENTS.md') };
    return { claude: { skillFolder: join(root, '.claude/skills/declaudify'), blockFile: join(root, 'CLAUDE.md') }, codex: shared, vibe: shared };
  }
  const codexHome = pickHome('CODEX_HOME', '.codex', scope);
  return {
    claude: { skillFolder: join(root, '.claude/skills/declaudify'), blockFile: join(root, '.claude/CLAUDE.md') },
    codex: { skillFolder: join(codexHome, 'skills/declaudify'), blockFile: join(codexHome, 'AGENTS.md') },
    vibe: { skillFolder: join(root, '.agents/skills/declaudify'), blockFile: join(pickHome('VIBE_HOME', '.vibe', scope), 'AGENTS.md') },
  };
}

function collect(scope: InstallScope, agents: readonly Agent[]): AgentTarget[] {
  const targets = readTargets(scope);
  const unique = new Map(agents.map((agent) => [`${targets[agent].skillFolder}|${targets[agent].blockFile}`, targets[agent]]));
  return [...unique.values()];
}

/** Gives the skill folders (absolute) that the agents need. */
export function pickSkillFolders(scope: InstallScope, agents: Agent[]): string[] {
  return [...new Set(collect(scope, agents).map((target) => target.skillFolder))];
}

/** Gives the rules files (absolute) that the agents need. */
export function pickBlockFiles(scope: InstallScope, agents: Agent[]): string[] {
  return [...new Set(collect(scope, agents).map((target) => target.blockFile))];
}

/** The folder of an optional skill, next to a declaudify skill folder. */
export function optionalFolderOf(skillFolder: string, skill: OptionalSkill): string {
  return join(dirname(skillFolder), skill.folder);
}

/** Gives the folders (absolute) of an optional skill that the agents need. */
export function pickOptionalFolders(scope: InstallScope, agents: Agent[], skill: OptionalSkill): string[] {
  return pickSkillFolders(scope, agents).map((folder) => optionalFolderOf(folder, skill));
}

/** Gives the folders of an optional skill for all agents. */
export function listOptionalFolders(scope: InstallScope, skill: OptionalSkill): string[] {
  return pickOptionalFolders(scope, [...AGENTS], skill);
}

/** Gives the skill folders of all agents. */
export function listSkillFolders(scope: InstallScope): string[] {
  return pickSkillFolders(scope, [...AGENTS]);
}

/** Gives the rules files of all agents. */
export function listBlockFiles(scope: InstallScope): string[] {
  return pickBlockFiles(scope, [...AGENTS]);
}
