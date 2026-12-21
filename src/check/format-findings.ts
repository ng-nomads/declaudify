import type { Finding } from './check-types.js';

/** Writes findings as text: grouped by file, then a count per rule and a hint. */
export function formatFindings(findings: Finding[]): string {
  if (findings.length === 0) return 'declaudify check: no tells found.';
  return [formatGroups(findings), formatCounts(findings), 'Run in the agent: read the declaudify skill, tells.md#<id>'].join('\n\n');
}

function formatGroups(findings: Finding[]): string {
  const files = [...new Set(findings.map((finding) => finding.file))];
  const groups = files.map((file) => findings.filter((finding) => finding.file === file).map((finding) => `${finding.file}:${finding.line}  ${finding.rule}  ${finding.message}`).join('\n'));
  return groups.join('\n\n');
}

function formatCounts(findings: Finding[]): string {
  const counts = new Map<string, number>();
  for (const finding of findings) counts.set(finding.rule, (counts.get(finding.rule) ?? 0) + 1);
  const rows = [...counts].map(([rule, count]) => `  ${rule}: ${count}`);
  return `${findings.length} findings:\n${rows.join('\n')}`;
}
