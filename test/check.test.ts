import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readCliOptions } from '../src/cli/read-cli-options.js';
import { runCheckCommand } from '../src/cli/run-check-command.js';
import { RULE_IDS, runChecks } from '../src/index.js';
import { copyFixture } from './helpers.js';

const rulesOf = (dir: string, file?: string) => [...new Set(runChecks({ dir }).filter((finding) => !file || finding.file === file).map((finding) => finding.rule))];

describe('check on material-app', () => {
  const dir = copyFixture('material-app');
  const findings = runChecks({ dir });

  it('finds the tells of home.html', () => {
    const html = rulesOf(dir, 'src/app/home.html');
    expect(html).toEqual(expect.arrayContaining(['gradient-text', 'emoji-icons', 'hand-rolled-control', 'buzzwords', 'placeholder-people', 'glass-blur']));
  });

  it('reports the native button and input, not the Material button', () => {
    const lines = findings.filter((finding) => finding.rule === 'hand-rolled-control').map((finding) => finding.line);
    expect(lines).toEqual([2, 3]);
  });

  it('skips a line after declaudify-ignore-next-line', () => {
    expect(findings.some((finding) => finding.file === 'src/app/home.html' && finding.line === 9)).toBe(false);
  });

  it('does not report the token color, but reports another indigo', () => {
    const lines = findings.filter((finding) => finding.rule === 'default-indigo').map((finding) => `${finding.file}:${finding.line}`);
    expect(lines).toEqual(['src/app/home.css:2']);
  });

  it('does not run default-font with a library', () => {
    expect(findings.some((finding) => finding.rule === 'default-font')).toBe(false);
  });
});

describe('check on plain-app', () => {
  const dir = copyFixture('plain-app');
  const rules = rulesOf(dir);

  it('finds the style and Tailwind tells', () => {
    expect(rules).toEqual(expect.arrayContaining(['gradient-text', 'purple-gradient', 'default-indigo', 'claude-palette', 'glass-blur', 'hover-lift', 'card-overuse', 'border-left-accent', 'fade-in-up', 'default-font']));
  });

  it('does not run hand-rolled-control without a library', () => {
    expect(rules).not.toContain('hand-rolled-control');
  });

  it('counts the cards once', () => {
    const cards = runChecks({ dir }).filter((finding) => finding.rule === 'card-overuse');
    expect(cards).toHaveLength(1);
    expect(cards[0]?.message).toContain('4 card-like');
  });

  it('keeps purple gradients out of default-indigo', () => {
    const lines = runChecks({ dir }).filter((finding) => finding.rule === 'default-indigo').map((finding) => `${finding.file}:${finding.line}`);
    expect(lines).toEqual(['src/app/page.html:6']);
  });

  it('honors --ignore and declaudify.json', () => {
    expect(runChecks({ dir, ignore: ['default-font'] }).some((finding) => finding.rule === 'default-font')).toBe(false);
    writeFileSync(join(dir, 'declaudify.json'), JSON.stringify({ ignore: ['claude-palette'] }));
    expect(rulesOf(dir)).not.toContain('claude-palette');
    expect(() => runChecks({ dir, ignore: ['nope'] })).toThrow('Unknown rule "nope"');
  });

  it('exits 1 with --strict, 0 without', () => {
    expect(runCheckCommand(readCliOptions(['check', '--dir', dir])).exitCode).toBe(0);
    expect(runCheckCommand(readCliOptions(['check', '--dir', dir, '--strict'])).exitCode).toBe(1);
    expect(runCheckCommand(readCliOptions(['check', '--dir', dir, '--strict', '--ignore', RULE_IDS.join(',')])).exitCode).toBe(0);
  });

  it('prints JSON', () => {
    const { text } = runCheckCommand(readCliOptions(['check', '--dir', dir, '--json']));
    expect(JSON.parse(text)[0]).toMatchObject({ file: expect.any(String), line: expect.any(Number), rule: expect.any(String), severity: expect.any(String) });
  });

  it('ignores a whole file and skips skill folders', () => {
    writeFileSync(join(dir, 'src/app/page.css'), '/* declaudify-ignore-file */\n.a { color: #faf9f5; }\n');
    writeFileSync(join(dir, 'src/app/page.html'), '');
    expect(runChecks({ dir })).toEqual([]);
  });
});

describe('skill folders', () => {
  it('are never scanned', () => {
    const dir = copyFixture('new-project');
    mkdirSync(join(dir, '.claude/skills/declaudify'), { recursive: true });
    writeFileSync(join(dir, '.claude/skills/declaudify/x.html'), '<p>seamless</p>\n');
    expect(runChecks({ dir, paths: ['.'] })).toEqual([]);
  });
});

describe('check on a new project', () => {
  it('prints No UI files found and exits 0', () => {
    const result = runCheckCommand(readCliOptions(['check', '--dir', copyFixture('new-project'), '--strict']));
    expect(result).toEqual({ text: 'No UI files found', exitCode: 0 });
  });
});

describe('cream backgrounds', () => {
  it('reports a warm cream background, but not white, cool paper or a project token', () => {
    const dir = copyFixture('new-project');
    mkdirSync(join(dir, 'src'), { recursive: true });
    writeFileSync(join(dir, 'src', 'a.css'), 'body { background: #fbf8f3; }\n.b { background-color: #ffffff; }\n.c { background: #f6f8fb; }\n.d { border-color: #fbf8f3; }\n:root { --bg: #fdfaf4; }\n');
    const lines = runChecks({ dir }).filter((finding) => finding.rule === 'claude-palette').map((finding) => finding.line);
    expect(lines).toEqual([1, 5]);
  });
});
