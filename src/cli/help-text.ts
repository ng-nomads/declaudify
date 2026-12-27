export const HELP_TEXT = `declaudify: stop your app from looking like a default AI-built site.

Usage:
  declaudify init    [--dir .] [--preset <name>] [--style <name>] [--writing <name>] [--agents claude,codex,vibe] [--global] [--review] [--ux-expert]
      Copy the skill into the project, write references/project.md, and add a short rules block to CLAUDE.md and AGENTS.md.
      With --review: also install the optional declaudify-review skill (UX review that writes ux-review.json).
      With --ux-expert: also install the optional declaudify-ux skill (a UX engineer that removes UI slop and verifies the result).
  declaudify detect  [--dir .] [--preset <name>] [--style <name>] [--writing <name>] [--review] [--ux-expert]
      Print the text of references/project.md. It writes no file. Use it when you installed the skills with "npx skills add".
  declaudify check   [paths...] [--dir .] [--strict] [--ignore rule1,rule2] [--json]
      Check UI files (default: src) for tells of the default AI look.
  declaudify report  [file] [--dir .] [--min <score>] [--json]
      Check ux-review.json (default) and print the site score, the categories and the laws. Exit 1: invalid. Exit 2: site score below --min.
  declaudify prompt  [--dir .] [--preset <name>] [--style <name>] [--writing <name>] [--review] [--ux-expert]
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
  --review              init, detect, prompt: install the optional UX review skill (declaudify-review). Default: off, or the choice of the last run.
  --no-review           init, detect, prompt: turn the UX review skill off.
  --ux-expert           init, detect, prompt: install the optional UX engineer skill (declaudify-ux). Default: off, or the choice of the last run.
  --no-ux-expert        init, detect, prompt: turn the UX engineer skill off.
  --min <score>         report: exit with code 2 when the site score is below this (1 to 5).
  --strict              check: exit with code 1 when a finding has severity warn.
  --ignore <rules>      check: rule ids to skip. Comma list or repeated flag.
  --json                check, report: print JSON.
  -h, --help            Show this help.
  -v, --version         Show the version.

Suppress a finding: put "declaudify-ignore-next-line" on the line before, or "declaudify-ignore-file" anywhere in the file.
Project settings: <dir>/declaudify.json with { "ignore": ["rule-id"], "paths": ["src", "projects"] }.`;
