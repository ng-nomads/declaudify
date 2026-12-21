import { resolve } from 'node:path';
import { isNewProject } from './find-new-project.js';
import { findLibrary, readMajor, readStyling } from './find-library.js';
import { findStyleFiles } from './styles/find-style-files.js';
import type { ProjectFacts } from './project-types.js';
import { readDependencies } from './read-dependencies.js';
import { readStyleFacts } from './styles/read-style-facts.js';

const MIN_TOKENS_FOR_DESIGN_SYSTEM = 3;
const MAX_SHOWN_TOKENS = 24;

/** Reads the design system facts of a project folder: library, styling, tokens, fonts and theme. */
export function detectProject(dir: string): ProjectFacts {
  const root = resolve(dir);
  const dependencies = readDependencies(root);
  const label = findLibrary(dependencies);
  const library = label === 'Angular CDK' ? null : label;
  const styleFiles = findStyleFiles(root);
  const facts = readStyleFacts(root, styleFiles);
  const hasDesignSystem = library !== null || facts.tokens.length >= MIN_TOKENS_FOR_DESIGN_SYSTEM || facts.theme !== null;
  return {
    dir: root,
    angularMajor: readMajor(dependencies['@angular/core']),
    library,
    hasCdk: label === 'Angular CDK',
    styling: readStyling(dependencies),
    styleFiles,
    tokens: facts.tokens.slice(0, MAX_SHOWN_TOKENS),
    tokenCount: facts.tokens.length,
    fonts: facts.fonts,
    theme: facts.theme,
    tokenHexes: facts.tokenHexes,
    hasDesignSystem,
    isNewProject: isNewProject(root),
  };
}
