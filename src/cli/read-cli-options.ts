/** Reads the command line. */
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { OPTIONAL_SKILLS, type OptionalChoices, type OptionalSkill } from '../write/optional/optional-skills.js';

export const COMMANDS = ['init', 'detect', 'check', 'prompt', 'remove', 'list', 'report', 'help', 'version'] as const;
export type CommandName = (typeof COMMANDS)[number];

const CLI_FLAGS = {
  dir: { type: 'string', short: 'd' },
  preset: { type: 'string', short: 'p' },
  style: { type: 'string', short: 's' },
  writing: { type: 'string', short: 'w' },
  global: { type: 'boolean', short: 'g' },
  home: { type: 'string' },
  agents: { type: 'string', multiple: true },
  strict: { type: 'boolean' },
  ignore: { type: 'string', multiple: true },
  json: { type: 'boolean' },
  review: { type: 'boolean' },
  'no-review': { type: 'boolean' },
  'ux-expert': { type: 'boolean' },
  'no-ux-expert': { type: 'boolean' },
  min: { type: 'string' },
  help: { type: 'boolean', short: 'h' },
  version: { type: 'boolean', short: 'v' },
} as const;

/** Reads the arguments into the command, its flags and (for check) its paths. */
export function readCliOptions(args: string[]) {
  const { values, positionals } = parseArgs({ args, allowPositionals: true, strict: true, options: CLI_FLAGS });
  const [word = 'help', ...paths] = positionals;
  const first = word === 'presets' ? 'list' : word;
  if (!(COMMANDS as readonly string[]).includes(first)) throw new Error(`Unknown command "${word}". Run "declaudify help".`);
  if (first !== 'check' && first !== 'report' && paths.length > 0) throw new Error(`Unexpected argument "${paths[0]}".`);
  const command: CommandName = values.version ? 'version' : values.help ? 'help' : (first as CommandName);
  checkOptionalFlags(values);
  if (first === 'report' && paths.length > 1) throw new Error(`Unexpected argument "${paths[1]}".`);
  return { ...values, command, paths };
}

type OptionalFlag = OptionalSkill['flag'];
type OptionalFlagValues = Partial<Record<OptionalFlag | `no-${OptionalFlag}`, boolean>>;

function checkOptionalFlags(values: OptionalFlagValues): void {
  for (const { flag } of OPTIONAL_SKILLS) if (values[flag] && values[`no-${flag}`]) throw new Error(`Use --${flag} or --no-${flag}, not both.`);
}

/** Reads the flags of the optional skills: true, false, or undefined when neither flag of a skill is given. */
export function readOptionalFlags(values: OptionalFlagValues): OptionalChoices {
  return Object.fromEntries(OPTIONAL_SKILLS.map(({ key, flag }) => [key, values[flag] ? true : values[`no-${flag}`] ? false : undefined]));
}

export type CliOptions = ReturnType<typeof readCliOptions>;

/** Reads the version of this package. */
export function readDeclaudifyVersion(): string {
  const text = readFileSync(new URL('../../package.json', import.meta.url), 'utf8');
  return (JSON.parse(text) as { version: string }).version;
}
