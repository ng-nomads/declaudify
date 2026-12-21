/** The default UI stacks. Each one has a file in the skill: references/styles/<name>.md. */
export const STYLES = {
  material3: 'Angular Material 3 components and theme (default).',
  ngnomads: 'The clean look of ngnomads.dev: neutral surfaces, one blue accent, thin borders.',
  tailwind: 'Tailwind CSS utility classes with your own components.',
} as const;

export type StyleName = keyof typeof STYLES;

/** The names of all styles, in listing order. */
export const STYLE_NAMES = Object.keys(STYLES) as StyleName[];

/** The style that init uses when nobody names one. */
export const DEFAULT_STYLE: StyleName = 'material3';

/** Tells if a text is the name of a style. */
export function isStyle(value: string): value is StyleName {
  return (STYLE_NAMES as string[]).includes(value);
}
