/** Tests for `init`: the files it writes, repeat runs and the agents choice. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../../src/cli/read-cli-options.js';
import { runInit } from '../../src/cli/run-init.js';
import { copyFixture, SKILL_SOURCE } from '../helpers.js';

const init = (dir: string, ...flags: string[]) => runInit(readCliOptions(['init', '--dir', dir, ...flags]), SKILL_SOURCE);
const read = (dir: string, file: string) => readFileSync(join(dir, file), 'utf8');

describe('init', () => {
  it('writes the skill copies, project.md and both blocks', () => {
    const dir = copyFixture('material-app');
    const summary = init(dir);
    expect(summary).toContain('guessed');
    for (const folder of ['.claude/skills/declaudify', '.agents/skills/declaudify']) {
      expect(existsSync(join(dir, folder, 'SKILL.md'))).toBe(true);
      expect(read(dir, `${folder}/references/project.md`)).toContain('Component library: Angular Material (Angular 21)');
    }
    expect(read(dir, 'CLAUDE.md')).toContain('Design system: Angular Material (Angular 21), Material 3 theme in src/styles.scss.');
    expect(read(dir, 'AGENTS.md')).toContain('<!-- declaudify:end -->');
  });

  it('is byte-identical on a second run, and keeps the preset', () => {
    const dir = copyFixture('material-app');
    init(dir, '--preset', 'docs', '--writing', 'plain');
    const before = ['CLAUDE.md', 'AGENTS.md', '.claude/skills/declaudify/references/project.md'].map((file) => read(dir, file));
    const summary = init(dir);
    expect(summary).not.toContain('guessed');
    expect(['CLAUDE.md', 'AGENTS.md', '.claude/skills/declaudify/references/project.md'].map((file) => read(dir, file))).toEqual(before);
    expect(before[0]).toContain('Product type: docs.');
  });

  it('rejects an unknown preset and an unknown agent', () => {
    const dir = copyFixture('plain-app');
    expect(() => init(dir, '--preset', 'blog')).toThrow('Unknown preset "blog". Use saas-app');
    expect(() => init(dir, '--agents', 'cursor')).toThrow('Unknown agent "cursor". Use claude, codex, vibe.');
  });

  it('removes the codex copy and deletes AGENTS.md when only the block was in it', () => {
    const dir = copyFixture('plain-app');
    init(dir);
    init(dir, '--agents', 'claude');
    expect(existsSync(join(dir, '.agents'))).toBe(false);
    expect(existsSync(join(dir, 'AGENTS.md'))).toBe(false);
    expect(existsSync(join(dir, '.claude/skills/declaudify/SKILL.md'))).toBe(true);
  });

  it('keeps AGENTS.md when it has other text', () => {
    const dir = copyFixture('plain-app');
    writeFileSync(join(dir, 'AGENTS.md'), '# Team rules\n\nBe kind.\n');
    init(dir);
    expect(read(dir, 'AGENTS.md')).toMatch(/^# Team rules\n\nBe kind\.\n\n<!-- declaudify:start -->/);
    init(dir, '--agents', 'claude');
    expect(read(dir, 'AGENTS.md')).toBe('# Team rules\n\nBe kind.\n');
  });

  it('works in a new project', () => {
    const dir = copyFixture('new-project');
    init(dir);
    expect(read(dir, 'CLAUDE.md')).toContain('- Style: material3. Use the components and theme of `references/styles/material3.md` of the skill.');
    const markdown = read(dir, '.claude/skills/declaudify/references/project.md');
    expect(markdown).toContain('New project: no code yet. Use the default style below.');
    expect(markdown).toContain('Style: material3');
    expect(markdown).toContain('else follow references/styles/material3.md.');
  });
});
