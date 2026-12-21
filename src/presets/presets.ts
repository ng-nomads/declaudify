/** The six product types. Each one has a preset file in the skill: references/presets/<name>.md. */
export const PRESETS = {
  'saas-app': 'Logged-in product: dashboards, tables, filters, settings and forms.',
  marketing: 'Landing pages and product sites that explain and sell.',
  shop: 'Catalog, product pages, cart and checkout.',
  docs: 'Documentation, guides and reference pages.',
  forms: 'Long forms, wizards, applications and onboarding.',
  content: 'Blogs, news and long articles to read.',
} as const;

export type PresetName = keyof typeof PRESETS;

/** The names of all presets, in listing order. */
export const PRESET_NAMES = Object.keys(PRESETS) as PresetName[];

/** The preset that init uses when nobody names one. */
export const DEFAULT_PRESET: PresetName = 'saas-app';

/** Tells if a text is the name of a preset. */
export function isPreset(value: string): value is PresetName {
  return (PRESET_NAMES as string[]).includes(value);
}

/** Writes "name  description" lines, padded. */
export function listNames(entries: Record<string, string>): string {
  const names = Object.keys(entries);
  const width = Math.max(...names.map((name) => name.length));
  return names.map((name) => `${name.padEnd(width)}  ${entries[name]}`).join('\n');
}
