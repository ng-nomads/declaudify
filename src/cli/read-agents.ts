import { AGENTS, type Agent } from '../write/targets.js';

/** Reads --agents values: comma lists and repeated flags, lowercase. Gives all agents when none are named. */
export function readAgents(values: string[] | undefined): Agent[] {
  const agents = values?.flatMap((value) => value.split(',')).map((agent) => agent.trim().toLowerCase()).filter(Boolean);
  const unknown = agents?.find((agent) => !(AGENTS as readonly string[]).includes(agent));
  if (unknown) throw new Error(`Unknown agent "${unknown}". Use ${AGENTS.join(', ')}.`);
  return agents && agents.length > 0 ? (agents as Agent[]) : [...AGENTS];
}
