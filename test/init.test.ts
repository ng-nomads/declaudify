import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../src/cli/read-cli-options.js';
import { runInit } from '../src/cli/run-init.js';
import { runList, runPrompt, runRemove } from '../src/cli/run-simple-commands.js';
import { copyFixture, SKILL_SOURCE } from './helpers.js';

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

  it('keeps the style of the last run, and rejects an unknown style', () => {
    const dir = copyFixture('plain-app');
    init(dir, '--style', 'tailwind');
    init(dir);
    expect(read(dir, 'CLAUDE.md')).toContain('Style: tailwind. Use the components and theme of `references/styles/tailwind.md`');
    expect(read(dir, '.agents/skills/declaudify/references/project.md')).toContain('Style: tailwind');
    expect(() => init(dir, '--style', 'bootstrap')).toThrow('Unknown style "bootstrap". Use material3, ngnomads, tailwind.');
  });

  it('uses ste by default, keeps the writing standard and rejects an unknown one', () => {
    const dir = copyFixture('plain-app');
    init(dir);
    expect(read(dir, 'CLAUDE.md')).toContain('- Writing: ste. Follow `references/writing/ste.md` of the skill for UI text and docs.');
    init(dir, '--writing', 'google');
    init(dir);
    expect(read(dir, 'CLAUDE.md')).toContain('- Writing: google. Follow `references/writing/google.md`');
    expect(read(dir, '.agents/skills/declaudify/references/project.md')).toContain('Writing: google');
    expect(() => init(dir, '--writing', 'legal')).toThrow('Unknown writing standard "legal". Use ste, plain, google, microsoft.');
  });

  it('prints the writing standard, also for -w and prompt', () => {
    const dir = copyFixture('plain-app');
    expect(init(dir, '-w', 'plain')).toContain('Writing: plain');
    expect(runPrompt(readCliOptions(['prompt', '--dir', dir, '--writing', 'microsoft']))).toContain('- Writing: microsoft.');
  });

  it('copies the writing folder of the real skill', () => {
    const dir = copyFixture('plain-app');
    runInit(readCliOptions(['init', '--dir', dir]));
    expect(read(dir, 'CLAUDE.md')).not.toContain('declaudify-review');
    expect(existsSync(join(dir, '.claude/skills/declaudify/references/review.md'))).toBe(false);
    expect(existsSync(join(dir, '.claude/skills/declaudify-review'))).toBe(false);
    for (const name of ['ste', 'plain', 'google', 'microsoft']) {
      expect(existsSync(join(dir, `.claude/skills/declaudify/references/writing/${name}.md`))).toBe(true);
    }
  });

  it('prints the prompt, lists presets and removes everything', () => {
    const dir = copyFixture('material-app');
    expect(runPrompt(readCliOptions(['prompt', '--dir', dir]))).toContain('Never:\n- gradient text');
    expect(runList()).toContain('tailwind');
    expect(runList()).toContain('Writing standards (--writing');
    expect(runList()).toContain('microsoft');
    expect(runList().split('\n')).toHaveLength(20);
    init(dir);
    expect(runRemove(readCliOptions(['remove', '--dir', dir]))).toContain('CLAUDE.md');
    expect(['.claude', '.agents', 'CLAUDE.md', 'AGENTS.md'].some((path) => existsSync(join(dir, path)))).toBe(false);
  });
});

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
