/** Tests for `init --global` and `remove --global` in a home folder. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../../src/cli/read-cli-options.js';
import { runInit } from '../../src/cli/run-init.js';
import { runRemove } from '../../src/cli/run-simple-commands.js';
import { copyFixture, SKILL_SOURCE } from '../helpers.js';

const read = (dir: string, file: string) => readFileSync(join(dir, file), 'utf8');

describe('init --global', () => {
  const home = () => copyFixture('new-project');
  const initGlobal = (dir: string, ...flags: string[]) => runInit(readCliOptions(['init', '--global', '--home', dir, ...flags]), SKILL_SOURCE);

  it('installs for Claude, Codex and Vibe in the home folder', () => {
    const dir = home();
    initGlobal(dir, '--style', 'ngnomads', '--preset', 'docs');
    for (const folder of ['.claude/skills/declaudify', '.codex/skills/declaudify', '.agents/skills/declaudify']) {
      const markdown = read(dir, `${folder}/references/project.md`);
      expect(markdown).toContain('Global default. In a project with its own design system, that wins.');
      expect(markdown).toContain('Preset: docs\nStyle: ngnomads');
    }
    for (const file of ['.claude/CLAUDE.md', '.codex/AGENTS.md', '.vibe/AGENTS.md']) {
      expect(read(dir, file)).toContain('Style: ngnomads. Use the components and theme of `references/styles/ngnomads.md`');
    }
  });

  it('is byte-identical on a second run and keeps style and preset', () => {
    const dir = home();
    initGlobal(dir, '--style', 'tailwind', '--preset', 'shop');
    const before = read(dir, '.codex/AGENTS.md');
    initGlobal(dir);
    expect(read(dir, '.codex/AGENTS.md')).toBe(before);
    expect(before).toContain('Product type: shop.');
  });

  it('removes what an unchosen agent had, and keeps other text', () => {
    const dir = home();
    writeFileSync(join(dir, 'README.md'), 'keep');
    mkdirSync(join(dir, '.claude'), { recursive: true });
    writeFileSync(join(dir, '.claude/CLAUDE.md'), '# Mine\n');
    initGlobal(dir);
    initGlobal(dir, '--agents', 'claude');
    expect(existsSync(join(dir, '.codex'))).toBe(false);
    expect(existsSync(join(dir, '.vibe'))).toBe(false);
    expect(existsSync(join(dir, '.agents'))).toBe(false);
    expect(read(dir, '.claude/CLAUDE.md')).toContain('# Mine');
  });

  it('removes everything and leaves other files', () => {
    const dir = home();
    mkdirSync(join(dir, '.claude'), { recursive: true });
    writeFileSync(join(dir, '.claude/CLAUDE.md'), '# Mine\n');
    initGlobal(dir);
    runRemove(readCliOptions(['remove', '--global', '--home', dir]));
    expect(read(dir, '.claude/CLAUDE.md')).toBe('# Mine\n');
    expect(['.claude/skills', '.codex', '.vibe', '.agents'].some((path) => existsSync(join(dir, path)))).toBe(false);
  });

  it('uses DECLAUDIFY_HOME', () => {
    const dir = home();
    process.env.DECLAUDIFY_HOME = dir;
    try {
      runInit(readCliOptions(['init', '--global', '--agents', 'claude']), SKILL_SOURCE);
    } finally {
      delete process.env.DECLAUDIFY_HOME;
    }
    expect(existsSync(join(dir, '.claude/CLAUDE.md'))).toBe(true);
  });
});
