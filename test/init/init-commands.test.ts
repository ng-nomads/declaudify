/** Tests for the `prompt`, `list` and `remove` commands after `init`. */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../../src/cli/read-cli-options.js';
import { runInit } from '../../src/cli/run-init.js';
import { runList, runPrompt, runRemove } from '../../src/cli/run-simple-commands.js';
import { copyFixture, SKILL_SOURCE } from '../helpers.js';

const init = (dir: string, ...flags: string[]) => runInit(readCliOptions(['init', '--dir', dir, ...flags]), SKILL_SOURCE);

describe('init commands', () => {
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
