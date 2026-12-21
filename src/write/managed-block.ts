import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

export const BLOCK_START = '<!-- declaudify:start -->';
export const BLOCK_END = '<!-- declaudify:end -->';

/** Writes the managed block into a file. Replaces the old block, or appends after one blank line. Creates the file. */
export function writeBlock(file: string, text: string): void {
  const block = `${BLOCK_START}\n${text.trim()}\n${BLOCK_END}`;
  const current = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const range = findBlock(current);
  const next = range ? current.slice(0, range.start) + block + current.slice(range.end) : appendBlock(current, block);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, next);
}

/** Removes the managed block. Deletes the file only when nothing else is left in it. */
export function removeBlock(file: string): boolean {
  if (!existsSync(file)) return false;
  const current = readFileSync(file, 'utf8');
  const range = findBlock(current);
  if (!range) return false;
  const rest = [current.slice(0, range.start).trimEnd(), current.slice(range.end).trimStart()].filter(Boolean).join('\n\n');
  if (rest === '') rmSync(file);
  else writeFileSync(file, `${rest}\n`);
  return true;
}

function appendBlock(current: string, block: string): string {
  return current.trim() === '' ? `${block}\n` : `${current.trimEnd()}\n\n${block}\n`;
}

function findBlock(text: string): { start: number; end: number } | null {
  const start = text.indexOf(BLOCK_START);
  const end = start < 0 ? -1 : text.indexOf(BLOCK_END, start);
  return end < 0 ? null : { start, end: end + BLOCK_END.length };
}
