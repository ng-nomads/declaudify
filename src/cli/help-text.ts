export const HELP_TEXT = `declaudify: stop your app from looking like a default AI-built site.

Usage:
  declaudify init    [--dir .] [--preset <name>] [--style <name>] [--writing <name>] [--agents claude,codex,vibe] [--global]
      Copy the skill into the project, write references/project.md, and add a short rules block to CLAUDE.md and AGENTS.md.
  declaudify check   [paths...] [--dir .] [--strict] [--ignore rule1,rule2] [--json]
      Check UI files (default: src) for tells of the default AI look.
  declaudify prompt  [--dir .] [--preset <name>] [--style <name>] [--writing <name>]
      Print the rules block and the "Never" list, for claude --append-system-prompt-file or an API system prompt.
  declaudify remove  [--dir .] [--global]
      Remove the skill copies and the rules blocks.
  declaudify list
      List the presets, the styles and the writing standards (alias: presets).

Options:
  -d, --dir <dir>       Project folder (default: current folder).
  -p, --preset <name>   saas-app, marketing, shop, docs, forms or content. Default: the one already installed, else saas-app.
  -s, --style <name>    material3, ngnomads or tailwind: your default UI stack. Default: the one already installed, else material3.
  -w, --writing <name>  ste, plain, google or microsoft: the standard for UI text and docs. Default: the one already installed, else ste.
  -g, --global          init, remove: use the home folder of the user, for all projects. Claude: ~/.claude. Codex: $CODEX_HOME (~/.codex). Vibe: $VIBE_HOME (~/.vibe) and ~/.agents/skills.
  --home <dir>          With --global: another home folder (also DECLAUDIFY_HOME). For tests.
  --agents <list>       claude, codex, vibe (default: all). Example: --agents claude,vibe
  --strict              check: exit with code 1 when a finding has severity warn.
  --ignore <rules>      check: rule ids to skip. Comma list or repeated flag.
  --json                check: print a JSON array.
  -h, --help            Show this help.
  -v, --version         Show the version.

Suppress a finding: put "declaudify-ignore-next-line" on the line before, or "declaudify-ignore-file" anywhere in the file.
Project settings: <dir>/declaudify.json with { "ignore": ["rule-id"], "paths": ["src", "projects"] }.`;
