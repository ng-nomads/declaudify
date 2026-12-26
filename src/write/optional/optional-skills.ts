/** The optional skills that `init` can install next to the main skill. Each entry holds all the facts of one skill. */
export const OPTIONAL_SKILLS = [
  {
    key: 'review',
    /** The command line flag. `--no-<flag>` turns the skill off. */
    flag: 'review',
    /** The folder name of the installed skill. */
    folder: 'declaudify-review',
    /** The folder of this package that holds the skill. */
    source: 'skill-review',
    /** The name in the summary and in references/project.md. */
    label: 'Review',
    /** The line of the managed block when the skill is on. */
    blockLine: '- After UI changes, use the `declaudify-review` skill: score the laws of UX and fix the lowest first.',
  },
  {
    key: 'ux',
    flag: 'ux-expert',
    folder: 'declaudify-ux',
    source: 'skill-ux',
    label: 'UX expert',
    blockLine: '- When you build or change UI, use the `declaudify-ux` skill: remove UI slop, fix the layout and verify the rendered screens.',
  },
] as const;

export type OptionalSkill = (typeof OPTIONAL_SKILLS)[number];

/** Which optional skills are on. A missing key is off. */
export type OptionalChoices = Partial<Record<OptionalSkill['key'], boolean>>;

/** Gives the optional skills that are on, in the order of the list. */
export function pickChosenSkills(choices: OptionalChoices): OptionalSkill[] {
  return OPTIONAL_SKILLS.filter((skill) => choices[skill.key] === true);
}

/** Gives one `Label: on|off` line for each optional skill. */
export function describeChoices(choices: OptionalChoices): string[] {
  return OPTIONAL_SKILLS.map((skill) => `${skill.label}: ${choices[skill.key] ? 'on' : 'off'}`);
}
