# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-22

### Added

- `init` writes the skill and a rules block for Claude Code, Codex and Mistral Vibe, in a project or in your home folder with `--global`.
- Three styles: `material3` (default), `ngnomads` and `tailwind`.
- Presets for the type of product: `saas-app`, `marketing`, `shop`, `docs`, `forms` and `content`.
- `check` finds the AI look in your code with 14 rules, with `--strict`, `--json`, ignore comments and `declaudify.json`.
- `prompt` prints the rules as plain text, to use without the files.
- `remove` takes the skill copies and the rules blocks out again.

[0.1.0]: https://github.com/ng-nomads/declaudify/releases/tag/v0.1.0
