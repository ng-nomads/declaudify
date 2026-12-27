#!/usr/bin/env node
/** The `declaudify` command. */
import { HELP_TEXT } from './help-text.js';
import { readCliOptions, readDeclaudifyVersion } from './read-cli-options.js';
import { runCheckCommand } from './run-check-command.js';
import { runInit } from './run-init.js';
import { runReportCommand } from '../review/run-report-command.js';
import { runDetect, runList, runPrompt, runRemove } from './run-simple-commands.js';

function main(): string {
  const options = readCliOptions(process.argv.slice(2));
  switch (options.command) {
    case 'help':
      return HELP_TEXT;
    case 'version':
      return readDeclaudifyVersion();
    case 'init':
      return runInit(options);
    case 'detect':
      return runDetect(options);
    case 'prompt':
      return runPrompt(options);
    case 'remove':
      return runRemove(options);
    case 'list':
      return runList();
    case 'report': {
      const { text, exitCode } = runReportCommand({ dir: options.dir, file: options.paths[0], min: options.min, json: options.json });
      process.exitCode = exitCode;
      return text;
    }
    case 'check': {
      const { text, exitCode } = runCheckCommand(options);
      process.exitCode = exitCode;
      return text;
    }
  }
}

try {
  process.stdout.write(`${main()}\n`);
} catch (error: unknown) {
  process.stderr.write(`declaudify: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
}
