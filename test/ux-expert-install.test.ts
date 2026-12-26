import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../src/cli/read-cli-options.js';
import { runInit } from '../src/cli/run-init.js';
import { runPrompt, runRemove } from '../src/cli/run-simple-commands.js';
import { copyFixture, SKILL_SOURCE } from './helpers.js';

const UX_SOURCE = mkdtempSync(join(tmpdir(), 'declaudify-ux-source-'));
writeFileSync(join(UX_SOURCE, 'SKILL.md'), '# UX fixture\n');

const init = (dir: string, ...flags: string[]) => runInit(readCliOptions(['init', '--dir', dir, ...flags]), SKILL_SOURCE, undefined, UX_SOURCE);
const read = (dir: string, file: string) => readFileSync(join(dir, file), 'utf8');
const has = (dir: string, file: string) => existsSync(join(dir, file));
const UX_LINE = '- When you build or change UI, use the `declaudify-ux` skill: remove UI slop, fix the layout and verify the rendered screens.';
const FOLDERS = ['.claude/skills/declaudify-ux', '.agents/skills/declaudify-ux'];

describe('init --ux-expert', () => {
  it('is off by default', () => {
    const dir = copyFixture('plain-app');
    expect(init(dir)).toContain('Review: off\nUX expert: off');
    expect(FOLDERS.some((folder) => has(dir, folder))).toBe(false);
    expect(read(dir, 'CLAUDE.md')).not.toContain('declaudify-ux');
  });

  it('installs the skill for each agent and adds the block line', () => {
    const dir = copyFixture('plain-app');
    expect(init(dir, '--ux-expert')).toContain('UX expert: on');
    for (const folder of FOLDERS) expect(has(dir, `${folder}/SKILL.md`)).toBe(true);
    expect(read(dir, 'CLAUDE.md')).toContain(UX_LINE);
    expect(read(dir, 'AGENTS.md')).toContain(UX_LINE);
    expect(read(dir, '.claude/skills/declaudify/references/project.md')).toContain('UX expert: on');
  });

  it('remembers the choice, and --no-ux-expert removes it', () => {
    const dir = copyFixture('plain-app');
    init(dir, '--ux-expert');
    expect(init(dir)).toContain('UX expert: on');
    expect(has(dir, FOLDERS[0])).toBe(true);
    expect(init(dir, '--no-ux-expert')).toContain('UX expert: off');
    expect(FOLDERS.some((folder) => has(dir, folder))).toBe(false);
    expect(read(dir, 'CLAUDE.md')).not.toContain('declaudify-ux');
    expect(init(dir)).toContain('UX expert: off');
  });

  it('rejects --ux-expert with --no-ux-expert', () => {
    expect(() => readCliOptions(['init', '--ux-expert', '--no-ux-expert'])).toThrow('Use --ux-expert or --no-ux-expert, not both.');
  });

  it('prompt honours --ux-expert', () => {
    const dir = copyFixture('plain-app');
    expect(runPrompt(readCliOptions(['prompt', '--dir', dir]))).not.toContain(UX_LINE);
    expect(runPrompt(readCliOptions(['prompt', '--dir', dir, '--ux-expert']))).toContain(UX_LINE);
  });

  it('remove deletes the skill folders too', () => {
    const dir = copyFixture('plain-app');
    init(dir, '--ux-expert');
    expect(runRemove(readCliOptions(['remove', '--dir', dir]))).toContain('declaudify-ux');
    expect(['.claude', '.agents', 'CLAUDE.md', 'AGENTS.md'].some((path) => has(dir, path))).toBe(false);
  });
});
