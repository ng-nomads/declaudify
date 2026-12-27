/**
 * Makes the discovery files of `npx skills add declaudify.ngnomads.dev`:
 * index.json and one <name>.tar.gz for each skill.
 * Usage: node scripts/build-well-known.mjs [output folder]
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = resolve(import.meta.dirname, '..');
const SKILL_FOLDERS = ['skill', 'skill-review', 'skill-ux'];
const SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';
const BLOCK = 512;

/** Gives the file paths below a folder, relative and sorted. It skips hidden files. */
function listFiles(folder, prefix = '') {
  const entries = readdirSync(join(folder, prefix), { withFileTypes: true }).filter((entry) => !entry.name.startsWith('.'));
  const paths = entries.flatMap((entry) => (entry.isDirectory() ? listFiles(folder, `${prefix}${entry.name}/`) : [`${prefix}${entry.name}`]));
  return paths.sort();
}

/** Makes one ustar header. The time and the owner are 0, so the bytes do not change. */
function makeHeader(path, size) {
  if (Buffer.byteLength(path) > 100) throw new Error(`Path too long for tar: ${path}`);
  const header = Buffer.alloc(BLOCK);
  const octal = (value, offset, length) => header.write(`${value.toString(8).padStart(length - 1, '0')}\0`, offset);
  header.write(path, 0);
  octal(0o644, 100, 8);
  octal(0, 108, 8);
  octal(0, 116, 8);
  octal(size, 124, 12);
  octal(0, 136, 12);
  header.fill(' ', 148, 156);
  header.write('0', 156);
  header.write('ustar\0' + '00', 257);
  octal(header.reduce((sum, byte) => sum + byte, 0), 148, 7);
  return header;
}

/** Makes a .tar.gz of a folder, with its files at the archive root. */
function makeArchive(folder) {
  const blocks = listFiles(folder).flatMap((path) => {
    const content = readFileSync(join(folder, path));
    const padding = Buffer.alloc((BLOCK - (content.length % BLOCK)) % BLOCK);
    return [makeHeader(path, content.length), content, padding];
  });
  return gzipSync(Buffer.concat([...blocks, Buffer.alloc(BLOCK * 2)]), { level: 9 });
}

/** Reads one line of the frontmatter of a SKILL.md file. */
function readField(text, field) {
  const frontmatter = /^---\n([\s\S]*?)\n---/.exec(text)?.[1] ?? '';
  const value = new RegExp(`^${field}: (.+)$`, 'm').exec(frontmatter)?.[1];
  if (!value) throw new Error(`SKILL.md has no "${field}" line.`);
  return value.trim();
}

/** Writes the archive of one skill and gives its index entry. */
function writeSkill(folder, output) {
  const text = readFileSync(join(folder, 'SKILL.md'), 'utf8');
  const name = readField(text, 'name');
  const archive = makeArchive(folder);
  writeFileSync(join(output, `${name}.tar.gz`), archive);
  const digest = `sha256:${createHash('sha256').update(archive).digest('hex')}`;
  return { name, type: 'archive', description: readField(text, 'description'), url: `${name}.tar.gz`, digest };
}

const output = resolve(process.argv[2] ?? join(ROOT, 'landing', '.well-known', 'agent-skills'));
mkdirSync(output, { recursive: true });
const skills = SKILL_FOLDERS.map((folder) => writeSkill(join(ROOT, folder), output));
writeFileSync(join(output, 'index.json'), `${JSON.stringify({ $schema: SCHEMA, skills }, null, 2)}\n`);
