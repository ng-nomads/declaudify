/** Tests for `init` style and writing choices, and the `prompt` command. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../../src/cli/read-cli-options.js';
import { runInit } from '../../src/cli/run-init.js';
import { runPrompt } from '../../src/cli/run-simple-commands.js';
import { copyFixture, SKILL_SOURCE } from '../helpers.js';

const init = (dir: string, ...flags: string[]) => runInit(readCliOptions(['init', '--dir', dir, ...flags]), SKILL_SOURCE);
const read = (dir: string, file: string) => readFileSync(join(dir, file), 'utf8');

describe('init style and writing', () => {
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
});
