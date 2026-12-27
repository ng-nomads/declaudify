/** Tests for `detect`: it prints the project.md text and writes no file. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../src/cli/read-cli-options.js';
import { runInit } from '../src/cli/run-init.js';
import { runDetect } from '../src/cli/run-simple-commands.js';
import { HELP_TEXT } from '../src/cli/help-text.js';
import { copyFixture, SKILL_SOURCE } from './helpers.js';

const detect = (dir: string, ...flags: string[]) => runDetect(readCliOptions(['detect', '--dir', dir, ...flags]));

describe('detect', () => {
  it('prints the same text that init writes, and writes no file', () => {
    const dir = copyFixture('material-app');
    const text = detect(dir);
    expect(existsSync(join(dir, '.claude'))).toBe(false);
    expect(existsSync(join(dir, 'CLAUDE.md'))).toBe(false);
    runInit(readCliOptions(['init', '--dir', dir]), SKILL_SOURCE);
    expect(`${text}\n`).toBe(readFileSync(join(dir, '.claude/skills/declaudify/references/project.md'), 'utf8'));
  });

  it('accepts --preset, --style and --writing', () => {
    const text = detect(copyFixture('material-app'), '--preset', 'docs', '--style', 'tailwind', '--writing', 'google');
    expect(text).toContain('Preset: docs\nStyle: tailwind\nWriting: google');
  });

  it('is in the help text', () => {
    expect(HELP_TEXT).toContain('declaudify detect');
  });
});
