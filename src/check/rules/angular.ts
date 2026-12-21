import type { Rule, RuleContext } from '../check-types.js';
import { ALL_EXTENSIONS, MARKUP_EXTENSIONS } from './line-tools.js';
import { findMarkers, type LibraryMarkers } from './library-markers.js';

const NATIVE_CONTROL = /<(button|input|select)(?=[\s>/]|$)/;
const PLAIN_INPUT_TYPE = /\btype=["']?(checkbox|radio|hidden|file)\b/;
const OWN_FONT = /font-family:\s*['"]?(Inter|system-ui)\b|fontFamily[^\n]*['"]Inter['"]/i;

/** Reads the opening tag of the native control, even when it spans some lines. */
function readOpeningTag(match: RegExpExecArray, context: RuleContext): string {
  const text = context.lookAhead(6).slice(match.index);
  const end = text.indexOf('>');
  return end < 0 ? text : text.slice(0, end);
}

function findProblem(kind: string, tag: string, markers: LibraryMarkers, library: string): string | null {
  if (kind === 'button' && !markers.button.test(tag)) return `Native <button>. Use ${library} ${markers.buttonName}.`;
  if (kind === 'select' && markers.select && !markers.select.test(tag)) return `Native <select>. Use ${library} ${markers.selectName}.`;
  if (kind === 'input' && !PLAIN_INPUT_TYPE.test(tag) && !markers.input.test(tag)) return `Native <input>. Use ${library} ${markers.inputName}.`;
  return null;
}

const handRolledControl: Rule = {
  id: 'hand-rolled-control',
  severity: 'warn',
  extensions: MARKUP_EXTENSIONS,
  test(line, context) {
    const { library } = context.project;
    const markers = findMarkers(library);
    const match = NATIVE_CONTROL.exec(line);
    if (!markers || !library || !match) return null;
    return findProblem(match[1] as string, readOpeningTag(match, context), markers, library);
  },
};

const defaultFont: Rule = {
  id: 'default-font',
  severity: 'info',
  extensions: ALL_EXTENSIONS,
  test(line, context) {
    const { library, fonts } = context.project;
    if (library !== null || fonts.length > 0) return null;
    return OWN_FONT.test(line) ? 'Default font. Pick a typeface that fits the product and set it once as a font token.' : null;
  },
};

export const angularRules: Rule[] = [handRolledControl, defaultFont];
