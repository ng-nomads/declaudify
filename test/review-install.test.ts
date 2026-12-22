import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../src/cli/read-cli-options.js';
import { runInit } from '../src/cli/run-init.js';
import { runPrompt, runRemove } from '../src/cli/run-simple-commands.js';
import { copyFixture, SKILL_SOURCE } from './helpers.js';

const init = (dir: string, ...flags: string[]) => runInit(readCliOptions(['init', '--dir', dir, ...flags]), SKILL_SOURCE);
const read = (dir: string, file: string) => readFileSync(join(dir, file), 'utf8');
const has = (dir: string, file: string) => existsSync(join(dir, file));
const REVIEW_LINE = '- After UI changes, use the `declaudify-review` skill: score the laws of UX and fix the lowest first.';
const FOLDERS = ['.claude/skills/declaudify-review', '.agents/skills/declaudify-review'];

describe('init --review', () => {
  it('is off by default', () => {
    const dir = copyFixture('plain-app');
    expect(init(dir)).toContain('Review: off');
    expect(FOLDERS.some((folder) => has(dir, folder))).toBe(false);
    expect(read(dir, 'CLAUDE.md')).not.toContain('declaudify-review');
    expect(read(dir, '.claude/skills/declaudify/references/project.md')).toContain('Review: off');
  });

  it('installs the review skill next to each skill copy and adds the block line', () => {
    const dir = copyFixture('plain-app');
    expect(init(dir, '--review')).toContain('Review: on');
    for (const folder of FOLDERS) {
      expect(has(dir, `${folder}/SKILL.md`)).toBe(true);
      expect(has(dir, `${folder}/references/review.md`)).toBe(true);
      expect(has(dir, `${folder}/references/laws.md`)).toBe(true);
      expect(has(dir, `${folder}/references/report.schema.json`)).toBe(true);
    }
    expect(read(dir, 'CLAUDE.md')).toContain(REVIEW_LINE);
    expect(read(dir, 'AGENTS.md')).toContain(REVIEW_LINE);
    expect(read(dir, '.agents/skills/declaudify/references/project.md')).toContain('Review: on');
  });

  it('is byte-identical on a second run, with and without --review', () => {
    for (const flags of [[], ['--review']]) {
      const dir = copyFixture('material-app');
      init(dir, ...flags);
      const files = ['CLAUDE.md', 'AGENTS.md', '.claude/skills/declaudify/references/project.md'];
      const before = files.map((file) => read(dir, file));
      init(dir, ...flags);
      expect(files.map((file) => read(dir, file))).toEqual(before);
    }
  });

  it('remembers the choice, and --no-review turns it off', () => {
    const dir = copyFixture('plain-app');
    init(dir, '--review');
    expect(init(dir)).toContain('Review: on');
    expect(has(dir, FOLDERS[0])).toBe(true);
    expect(init(dir, '--no-review')).toContain('Review: off');
    expect(FOLDERS.some((folder) => has(dir, folder))).toBe(false);
    expect(read(dir, 'CLAUDE.md')).not.toContain('declaudify-review');
    expect(init(dir)).toContain('Review: off');
  });

  it('rejects --review with --no-review', () => {
    expect(() => readCliOptions(['init', '--review', '--no-review'])).toThrow('not both');
  });

  it('removes the review copy of an agent that is not chosen anymore', () => {
    const dir = copyFixture('plain-app');
    init(dir, '--review');
    init(dir, '--agents', 'claude');
    expect(has(dir, FOLDERS[0])).toBe(true);
    expect(has(dir, '.agents')).toBe(false);
  });

  it('prompt honours --review and the remembered choice', () => {
    const dir = copyFixture('plain-app');
    expect(runPrompt(readCliOptions(['prompt', '--dir', dir]))).not.toContain(REVIEW_LINE);
    expect(runPrompt(readCliOptions(['prompt', '--dir', dir, '--review']))).toContain(REVIEW_LINE);
    init(dir, '--review');
    expect(runPrompt(readCliOptions(['prompt', '--dir', dir]))).toContain(REVIEW_LINE);
  });

  it('remove deletes the review folders too', () => {
    const dir = copyFixture('plain-app');
    init(dir, '--review');
    expect(runRemove(readCliOptions(['remove', '--dir', dir]))).toContain('declaudify-review');
    expect(['.claude', '.agents', 'CLAUDE.md', 'AGENTS.md'].some((path) => has(dir, path))).toBe(false);
  });

  it('works with --global', () => {
    const dir = copyFixture('new-project');
    const flags = ['init', '--global', '--home', dir];
    runInit(readCliOptions([...flags, '--review']), SKILL_SOURCE);
    for (const folder of ['.claude/skills', '.codex/skills', '.agents/skills']) expect(has(dir, `${folder}/declaudify-review/SKILL.md`)).toBe(true);
    runInit(readCliOptions(flags), SKILL_SOURCE);
    expect(has(dir, '.codex/skills/declaudify-review')).toBe(true);
    runInit(readCliOptions([...flags, '--no-review']), SKILL_SOURCE);
    expect(['.claude/skills/declaudify-review', '.codex/skills/declaudify-review', '.agents/skills/declaudify-review'].some((folder) => has(dir, folder))).toBe(false);
  });
});
