import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LAWS } from '../src/review/laws.js';
import { runReportCommand } from '../src/review/run-report-command.js';

const FIXTURE = resolve(import.meta.dirname, 'fixtures', 'ux-review.json');
const LAWS_MD = resolve(import.meta.dirname, '..', 'skill-review', 'references', 'laws.md');
const SCHEMA = resolve(import.meta.dirname, '..', 'skill-review', 'references', 'report.schema.json');

type Report = { site: { score: number; categories: Record<string, number> }; laws: { law: string; score: number | null }[] };
const load = (): Report => JSON.parse(readFileSync(FIXTURE, 'utf8')) as Report;

function runWith(change: (report: Report) => void, options: { min?: string; json?: boolean } = {}) {
  const report = load();
  change(report);
  const dir = mkdtempSync(join(tmpdir(), 'declaudify-report-'));
  writeFileSync(join(dir, 'ux-review.json'), JSON.stringify(report));
  return runReportCommand({ dir, ...options });
}

describe('report', () => {
  it('accepts the valid fixture', () => {
    const { text, exitCode } = runReportCommand({ file: FIXTURE });
    expect(exitCode).toBe(0);
    expect(text).toContain('Site score: 3.32');
    expect(text.split('\n').every((line) => line.length <= 100)).toBe(true);
  });

  it('reads ux-review.json in --dir by default', () => {
    expect(runWith(() => undefined).exitCode).toBe(0);
  });

  it('sorts the laws by score and puts n/a last', () => {
    const lines = runReportCommand({ file: FIXTURE }).text.split('\n');
    const first = lines.findIndex((line) => line.includes("Hick's Law"));
    expect(first).toBeGreaterThan(0);
    expect(lines[lines.length - 1]).toContain('n/a');
  });

  it('fails when a law is missing', () => {
    const { text, exitCode } = runWith((report) => report.laws.pop());
    expect(exitCode).toBe(1);
    expect(text).toContain('Missing law "Peak-End Rule".');
  });

  it('fails when a law name is wrong', () => {
    const { text, exitCode } = runWith((report) => (report.laws[0].law = 'Hick Law'));
    expect(exitCode).toBe(1);
    expect(text).toContain('Unknown law "Hick Law".');
  });

  it('fails when a category average is wrong', () => {
    const { text, exitCode } = runWith((report) => (report.site.categories.choices = 5));
    expect(exitCode).toBe(1);
    expect(text).toContain('Category choices: the file says 5, the laws give 3.4.');
  });

  it('fails when a score is out of range', () => {
    expect(runWith((report) => (report.laws[0].score = 6)).exitCode).toBe(1);
  });

  it('gives exit code 2 below --min, and 0 at or above it', () => {
    const low = runWith(() => undefined, { min: '3.5' });
    expect(low.exitCode).toBe(2);
    expect(low.text).toContain('below the minimum 3.5');
    expect(runWith(() => undefined, { min: '3.3' }).exitCode).toBe(0);
    expect(() => runWith(() => undefined, { min: 'high' })).toThrow('--min must be a number');
  });

  it('prints JSON with --json', () => {
    const result = JSON.parse(runReportCommand({ file: FIXTURE, json: true }).text) as { valid: boolean; site: { score: number }; laws: unknown[]; errors: string[] };
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.site.score).toBe(3.32);
    expect(result.laws).toHaveLength(30);
  });

  it('reports a missing file', () => {
    expect(() => runReportCommand({ dir: tmpdir(), file: 'nope-ux-review.json' })).toThrow('Report not found');
  });
});

describe('laws list', () => {
  it('matches the tables of laws.md', () => {
    const keys = ['choices', 'memory', 'layout', 'expectations', 'interaction'];
    let category = -1;
    const rows: { law: string; category: string }[] = [];
    for (const line of readFileSync(LAWS_MD, 'utf8').split('\n')) {
      const heading = /^## (\d)\./.exec(line);
      if (heading) category = Number(heading[1]) - 1;
      const row = /^\| (.+?) \|/.exec(line);
      if (category >= 0 && row && row[1] !== 'Law' && !row[1].startsWith('---')) rows.push({ law: row[1], category: keys[category] });
    }
    expect(rows).toEqual([...LAWS]);
  });

  it('matches the enum of the schema', () => {
    const schema = JSON.parse(readFileSync(SCHEMA, 'utf8')) as { $defs: { law: { properties: { law: { enum: string[] } } } } };
    expect(schema.$defs.law.properties.law.enum).toEqual(LAWS.map((entry) => entry.law));
  });
});
