/** Tests for scripts/build-well-known.mjs: the index and the archives. */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';

interface Entry {
  name: string;
  type: string;
  description: string;
  url: string;
  digest: string;
}

const script = resolve(import.meta.dirname, '..', 'scripts', 'build-well-known.mjs');
const build = () => {
  const output = mkdtempSync(join(tmpdir(), 'declaudify-wk-'));
  execFileSync(process.execPath, [script, output]);
  return output;
};
const readSkills = (output: string) => (JSON.parse(readFileSync(join(output, 'index.json'), 'utf8')) as { skills: Entry[] }).skills;
const tar = (args: string[]) => execFileSync('tar', args, { encoding: 'utf8' });

describe('build-well-known', () => {
  let output = '';
  beforeAll(() => {
    output = build();
  });

  it('lists the three skills with valid fields', () => {
    const skills = readSkills(output);
    expect(skills.map((skill) => skill.name)).toEqual(['declaudify', 'declaudify-review', 'declaudify-ux']);
    for (const skill of skills) {
      expect(skill.type).toBe('archive');
      expect(skill.url).toBe(`${skill.name}.tar.gz`);
      expect(skill.description.length).toBeGreaterThan(0);
      expect(skill.description.length).toBeLessThanOrEqual(1024);
    }
  });

  it('gives the digest of the archive bytes', () => {
    for (const skill of readSkills(output)) {
      const hash = createHash('sha256').update(readFileSync(join(output, skill.url))).digest('hex');
      expect(skill.digest).toBe(`sha256:${hash}`);
    }
  });

  it('puts SKILL.md at the archive root, with the same name', () => {
    for (const skill of readSkills(output)) {
      const archive = join(output, skill.url);
      expect(tar(['-tzf', archive]).split('\n')).toContain('SKILL.md');
      expect(tar(['-xzOf', archive, 'SKILL.md'])).toContain(`\nname: ${skill.name}\n`);
    }
  });

  it('gives the same bytes on each run', () => {
    expect(readSkills(build())).toEqual(readSkills(output));
  });
});
