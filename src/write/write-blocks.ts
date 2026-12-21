import { writeBlock } from './managed-block.js';
import { removeBlockAndFolders } from './remove-install.js';
import { listBlockFiles, pickBlockFiles, type Agent, type InstallScope } from './targets.js';

/** Writes the block into the files of the chosen agents, and removes it from the files of the others. Gives the written files. */
export function writeBlocks(scope: InstallScope, agents: Agent[], text: string): string[] {
  const wanted = pickBlockFiles(scope, agents);
  for (const file of listBlockFiles(scope)) if (!wanted.includes(file)) removeBlockAndFolders(scope, file);
  for (const file of wanted) writeBlock(file, text);
  return wanted;
}
