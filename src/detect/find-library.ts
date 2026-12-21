/** Component libraries, first match wins. */
const LIBRARIES: Array<[label: string, matches: (names: string[]) => boolean]> = [
  ['Angular Material', (names) => names.includes('@angular/material')],
  ['PrimeNG', (names) => names.includes('primeng')],
  ['Taiga UI', (names) => names.includes('@taiga-ui/core')],
  ['NG-ZORRO', (names) => names.includes('ng-zorro-antd')],
  ['Spartan', (names) => names.some((name) => name.startsWith('@spartan-ng/'))],
  ['ng-bootstrap', (names) => names.includes('@ng-bootstrap/ng-bootstrap')],
  ['Bootstrap', (names) => names.includes('bootstrap')],
  ['Angular CDK', (names) => names.includes('@angular/cdk')],
];

/** Finds the component library of a project from its dependencies. "Angular CDK" is no full library. */
export function findLibrary(dependencies: Record<string, string>): string | null {
  const names = Object.keys(dependencies);
  return LIBRARIES.find(([, matches]) => matches(names))?.[0] ?? null;
}

/** Reads the first number of a version range, for example "^21.0.1" gives 21. */
export function readMajor(range: string | undefined): number | null {
  const match = /\d+/.exec(range ?? '');
  return match ? Number(match[0]) : null;
}

/** Names the CSS framework, for example "Tailwind CSS 4". */
export function readStyling(dependencies: Record<string, string>): string | null {
  const range = dependencies.tailwindcss;
  if (range === undefined) return null;
  const major = readMajor(range);
  return major === null ? 'Tailwind CSS' : `Tailwind CSS ${major}`;
}
