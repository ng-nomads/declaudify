/** Reads the command line. */
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

export const COMMANDS = ['init', 'check', 'prompt', 'remove', 'list', 'report', 'help', 'version'] as const;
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
  if (values.review && values['no-review']) throw new Error('Use --review or --no-review, not both.');
  if (first === 'report' && paths.length > 1) throw new Error(`Unexpected argument "${paths[1]}".`);
  return { ...values, command, paths };
}

/** Reads --review and --no-review: true, false, or undefined when neither is given. */
export function readReviewFlag(options: { review?: boolean; 'no-review'?: boolean }): boolean | undefined {
  return options.review ? true : options['no-review'] ? false : undefined;
}

export type CliOptions = ReturnType<typeof readCliOptions>;

/** Reads the version of this package. */
export function readDeclaudifyVersion(): string {
  const text = readFileSync(new URL('../../package.json', import.meta.url), 'utf8');
  return (JSON.parse(text) as { version: string }).version;
}
