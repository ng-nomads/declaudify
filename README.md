# @ng-nomads/declaudify

A CLI that makes AI coding agents (Claude Code, Codex, Mistral Vibe) build Angular UI with your design system instead of the default AI look, and finds what slipped through.

[![skills.sh](https://skills.sh/b/ng-nomads/declaudify)](https://skills.sh/ng-nomads/declaudify)

Site: [declaudify.ngnomads.dev](https://declaudify.ngnomads.dev)

## Quick start

```sh
npx @ng-nomads/declaudify init      # in your Angular project: the agent now reads the rules before it builds UI
npx @ng-nomads/declaudify check     # find the tells of the default AI look in src
npx @ng-nomads/declaudify init --global --style material3   # optional: your default style for all projects
```

`init` writes the skill and a short rules block into the project. `check` prints one line for each finding, with file, line, rule and fix. Needs Node 20 or later. No runtime dependencies.

## Install with the skills CLI

You can also install the skills with the [skills CLI](https://skills.sh). Use one of these two commands:

```sh
npx skills add ng-nomads/declaudify          # from GitHub
npx skills add declaudify.ngnomads.dev       # from the site
```

To install for one agent only, add `-a`:

```sh
npx skills add ng-nomads/declaudify -a claude-code
```

You get three skills: `declaudify`, `declaudify-review` and `declaudify-ux`. The CLI lets you choose.

The skills CLI copies the skill folders only. It does not write `references/project.md`, `CLAUDE.md` or `AGENTS.md`. The first time that the agent uses the skill, it runs this command and reads the output:

```sh
npx @ng-nomads/declaudify detect
```

Which one to use:

- Use `init` when you want the project file and the short rules block in `CLAUDE.md` and `AGENTS.md`. The agent then reads the rules before it builds UI.
- Use `npx skills add` when you manage your skills with the skills CLI, or when you do not want declaudify to change your files.

## Contents

- [Why](#why)
- [What init writes](#what-init-writes) and [Global install](#global-install)
- [Styles](#styles), [Writing standards](#writing-standards) and [Presets](#presets)
- [UX review (optional)](#ux-review-optional)
- [UX expert (optional)](#ux-expert-optional)
- [Check](#check)
- [Use it without the files](#use-it-without-the-files) and [Remove](#remove)
- [Commands and options](#commands-and-options)
- [Contributing](#contributing)

## Why

Not every site built with an AI agent should look like one. Each AI coding agent has its own default look: with Claude Code, sites drift to cream and orange; with Codex, to indigo and purple; Mistral Vibe has its own default too. declaudify gives Claude Code, Codex and Mistral Vibe something better to follow:

1. **Your project's own design system:** its component library, theme, colors and fonts, found automatically.
2. **Your default style**, used when a project has none: Angular Material 3, the ngnomads.dev look, or Tailwind.
3. **Real-world UX patterns** for the type of product: admin app, marketing site, shop, docs, forms or content.

Then `declaudify check` finds what slipped through.

## What init writes

| File | What it is |
| --- | --- |
| `.claude/skills/declaudify/` | The skill, for Claude Code. |
| `.agents/skills/declaudify/` | The same skill, for Codex and Mistral Vibe. |
| `references/project.md` (in each skill copy) | What declaudify found: component library, theme, tokens, fonts, style and preset. |
| A block in `CLAUDE.md` and `AGENTS.md` | Short lines that tell the agent to use the skill. |
| `.claude/skills/declaudify-review/` and `.agents/skills/declaudify-review/` | The optional UX review skill. Only with `--review`. |
| `.claude/skills/declaudify-ux/` and `.agents/skills/declaudify-ux/` | The optional UX expert skill. Only with `--ux-expert`. |

The block sits between `<!-- declaudify:start -->` and `<!-- declaudify:end -->`. declaudify changes only that block. It writes no dates or branch names, so a second run changes nothing unless your project changed.

Choose the agents with `--agents claude,codex,vibe`. A later run with fewer agents removes the files of the others.

### Global install

`--global` writes to your home folder instead of a project:

| Agent | Rules block | Skill |
| --- | --- | --- |
| Claude Code | `~/.claude/CLAUDE.md` | `~/.claude/skills/declaudify/` |
| Codex | `~/.codex/AGENTS.md` (or `$CODEX_HOME`) | `~/.codex/skills/declaudify/` |
| Mistral Vibe | `~/.vibe/AGENTS.md` (or `$VIBE_HOME`) | `~/.agents/skills/declaudify/` |

A project with its own design system always wins over your global default.

## Styles

| Style | Use it for |
| --- | --- |
| `material3` (default) | Angular Material 3 components and its theme, with one brand palette. |
| `ngnomads` | The look of ngnomads.dev: neutral surfaces, one blue accent, thin borders, light and dark. |
| `tailwind` | Tailwind CSS with neutral grays and one brand color, never the default indigo. |

A new project with no code uses the style as it is. The agent does not build a component library or tokens first.

## Writing standards

`--writing` sets how the agent writes UI text and docs. This covers labels, buttons, errors, empty states, help text, alt text, README, JSDoc, CLI help and changelogs. Default: `ste`.

| Standard | Use it for |
| --- | --- |
| `ste` (default) | ASD-STE100 Simplified Technical English: short sentences, one meaning for each word, active voice. |
| `plain` | Plain language (ISO 24495-1): for readers who are not experts. |
| `google` | Google developer documentation style: conversational, second person, present tense. |
| `microsoft` | Microsoft Writing Style Guide: warm and crisp, short words, sentence-case headings. |

The skill has one file for each standard in `references/writing/`. The agent reads the file before it writes text. The files are short summaries in our own words, not the official guides.

## UX review (optional)

The UX review is a separate skill, `declaudify-review`. It is off by default. Turn it on:

```sh
npx @ng-nomads/declaudify init --review            # this project
npx @ng-nomads/declaudify init --global --review   # all your projects
```

`init` then copies the skill next to `declaudify`, in the same folders for the same agents, and adds one line to the rules block. A later `init` keeps the choice. Use `--no-review` to turn it off and remove the folders.

After the agent builds a screen, it names the screen type (landing page, form, dashboard, settings) and counts sections, nav items, buttons and words. It scores the 30 laws of UX from [lawsofux.com](https://lawsofux.com) from 1 to 5, in five categories: choices and decisions, memory and attention, perception and layout, expectations, interaction and time. The counts are signals, not hard limits: a dashboard can have one main action in each panel. The agent ranks the screens from the lowest score and fixes the top problems with a short list of approved patterns.

The agent writes the result to `ux-review.json` at the project root, and prints a short summary. The file follows a JSON Schema (draft 2020-12): `skill-review/references/report.schema.json` in the package, and in each installed `declaudify-review` folder. It has a score for each law, each category and the site, with what is violated (element, file, line, reason) and what to improve.

`declaudify report` checks the file: all 30 laws once, valid scores, and category and site scores that match the law scores (difference at most 0.05). Use `--min` in CI. Exit code 0 is ok, 1 is an invalid file, 2 is a site score below `--min`.

```sh
npx @ng-nomads/declaudify report              # ux-review.json
npx @ng-nomads/declaudify report --min 3.5    # exit code 2 below 3.5
```

```
Site score: 3.32

Category       Score
  choices       3.40
  memory        3.29
  layout        3.00
  expectations  3.40
  interaction   3.50

  Law                           Category      Score  Violation / improvement
  Hick's Law                    choices       2      5 buttons compete i... 1 primary button + 1 ...
  Chunking                      memory        2      Some friction in Ch... Apply the usual fix o...
  Cognitive Load                memory        2      Some friction in Co... Apply the usual fix o...
  Law of Common Region          layout        2      Some friction in La... Apply the usual fix o...
  Law of Uniform Connectedness  layout        2      Some friction in La... Apply the usual fix o...
  Postel's Law                  expectations  2      Some friction in Po... Apply the usual fix o...
  Fitts's Law                   interaction   2      Touch targets are 2... Use 44 px targets
  Choice Overload               choices       3      Some friction in Ch... Apply the usual fix o...
  Tesler's Law                  choices       3      Some friction in Te... Apply the usual fix o...
  Working Memory                memory        3      Some friction in Wo... Apply the usual fix o...
  ...
```

## UX expert (optional)

The UX expert is a second optional skill, `declaudify-ux`. The review scores a screen. The UX expert changes the code: it removes UI slop and checks the result. It is off by default. Turn it on:

```sh
npx @ng-nomads/declaudify init --ux-expert                      # this project
npx @ng-nomads/declaudify init --global --ux-expert             # all your projects
npx @ng-nomads/declaudify init --ux-expert --review             # both optional skills
```

As with the review, `init` copies the skill next to `declaudify`, adds one line to the rules block and keeps the choice for the next run. `--no-ux-expert` removes it.

The agent uses it when it builds or changes UI, and when you ask to "clean up the UI", "remove UI slop" or "make it look professional". It works in four steps:

| Step | What the agent does |
| --- | --- |
| Audit | Goes through six areas on each screen: text, visual noise, layout, type and spacing, interactions, consistency. |
| Plan | Sorts the problems by their effect on the user. Small fixes go ahead. A new screen structure gets three options, and the agent waits for your choice. |
| Change | Fixes shared components first, then the pages, and removes the code that the removed elements leave behind. |
| Verify | Looks at the rendered screens at 1440, 1280, 1024, 768 and 390 px, checks the loading, empty, error and disabled states, runs your tests and `declaudify check`. |

The design system of your project still wins: the skill uses your components and tokens, and never adds a new library. It never removes a feature, hides essential information in a tooltip or makes accessibility worse. At the end it gives a report: the problems per page, what it removed, the old and new text, before and after screenshots and the open questions for you.

## Presets

`--preset` adds UX patterns for the type of product. Default: `saas-app`.

`saas-app`, `marketing`, `shop`, `docs`, `forms`, `content`. Run `declaudify list` to see them.

## Check

```sh
npx @ng-nomads/declaudify check            # src by default
npx @ng-nomads/declaudify check --strict   # exit code 1 on a warning, for CI
```

```
src/app/home.html:12  emoji-icons          Emoji used as an icon. Use an icon from the icon set of the project.
src/app/home.html:30  hand-rolled-control  Native <button>. Use Angular Material mat-button.
```

| Rule | Finds |
| --- | --- |
| `gradient-text` | Text with a gradient fill. |
| `purple-gradient` | Purple, indigo, violet or pink gradients. |
| `default-indigo` | The framework default indigo used as a brand color. |
| `claude-palette` | Cream backgrounds and terracotta accents. |
| `emoji-icons` | Emoji as icons, in buttons or headings. |
| `glass-blur` | Backdrop blur and big blurred color blobs. |
| `hover-lift` | Cards that move up or grow on hover. |
| `card-overuse` | Many rounded cards with shadows in one file. |
| `border-left-accent` | Thick colored left borders as decoration. |
| `fade-in-up` | Content that fades and slides in on scroll. |
| `buzzwords` | Seamless, supercharge, unlock, elevate and similar. |
| `placeholder-people` | John Doe, lorem ipsum, fake stats. |
| `default-font` | One default font and no font of your own. |
| `hand-rolled-control` | Native button, input or select when you have a component library. |

The check knows your project. It does not report colors that your style files define as tokens. It reports `hand-rolled-control` only when you have a component library, and never reports Roboto in an Angular Material app.

To skip a line, put `declaudify-ignore-next-line` on the line before it. To skip a file, put `declaudify-ignore-file` in it. For project settings, add `declaudify.json`:

```json
{ "ignore": ["hover-lift"], "paths": ["src", "projects"] }
```

## Use it without the files

`declaudify prompt` prints the rules as plain text. Give them to an agent or an API:

```sh
npx @ng-nomads/declaudify prompt > ui-rules.md
claude --append-system-prompt-file ui-rules.md
```

## Remove

```sh
npx @ng-nomads/declaudify remove            # this project
npx @ng-nomads/declaudify remove --global   # your home folder
```

It removes the skill copies and the blocks. It deletes `CLAUDE.md` or `AGENTS.md` only when nothing else is left in it.

## Commands and options

| Command | What it does |
| --- | --- |
| `init` | Copy the skill into the project (or `--global`), write `references/project.md` and the rules block. |
| `detect` | Print the text of `references/project.md`. It writes no file. |
| `check [paths...]` | Check UI files (default: `src`) for tells of the default AI look. |
| `report [file]` | Check `ux-review.json` (or `file`) and print the site score. Exit code 1: invalid. Exit code 2: below `--min`. |
| `prompt` | Print the rules as plain text for `claude --append-system-prompt-file` or an API system prompt. |
| `remove` | Remove the skill copies and the rules blocks. |
| `list` | List the presets, the styles and the writing standards (alias: `presets`). |
| `help`, `version` | Show the help or the version (also `-h`, `-v`). |


| Option | Commands | Meaning |
| --- | --- | --- |
| `--dir <dir>`, `-d` | all | The project folder. Default: the current folder. |
| `--style <name>`, `-s` | `init`, `detect`, `prompt` | `material3`, `ngnomads` or `tailwind`. Default: the installed one, else `material3`. |
| `--writing <name>`, `-w` | `init`, `detect`, `prompt` | `ste`, `plain`, `google` or `microsoft`. Default: the installed one, else `ste`. |
| `--preset <name>`, `-p` | `init`, `detect`, `prompt` | The product type. Default: the installed one, else `saas-app`. |
| `--agents <list>` | `init` | `claude`, `codex`, `vibe`. Default: all. |
| `--review` | `init`, `detect`, `prompt` | Install the optional UX review skill. Default: off, or the choice of the last run. |
| `--no-review` | `init`, `detect`, `prompt` | Turn the UX review skill off and remove its folders. |
| `--ux-expert` | `init`, `detect`, `prompt` | Install the optional UX expert skill. Default: off, or the choice of the last run. |
| `--no-ux-expert` | `init`, `detect`, `prompt` | Turn the UX expert skill off and remove its folders. |
| `--min <score>` | `report` | Exit code 2 when the site score is below this (1 to 5). |
| `--global`, `-g` | `init`, `remove` | Your home folder, for all projects. |
| `--strict` | `check` | Exit code 1 on a warning. |
| `--ignore <rules>` | `check` | Rule ids to skip. |
| `--json` | `check`, `report` | Print JSON. |
| `--home <dir>` | `init`, `remove` | With `--global`: another home folder (also `DECLAUDIFY_HOME`). For tests. |

## Contributing

Source and issues: [github.com/ng-nomads/declaudify](https://github.com/ng-nomads/declaudify). Build and try the CLI:

```sh
npm ci && npm run build && node dist/cli/main.js help
```

## License

MIT
