import type { ProjectFacts } from './project-types.js';

/** Writes the library and the Angular version, for example "Angular Material (Angular 21)". Null when no full library. */
export function describeLibrary(project: ProjectFacts): string | null {
  if (project.library === null) return null;
  return project.angularMajor === null ? project.library : `${project.library} (Angular ${project.angularMajor})`;
}
