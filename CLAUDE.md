# ClimbLog

A bouldering logbook built with React 19 + Vite. **This is a school project.**

## Rule #1: the student writes the code

- The goal is to learn, not to have code generated. Claude does **not** write
  app code (anything in `src/`) unless the user says so for that specific task.
- By default, Claude explains, reviews, points out bugs and asks questions.
  It does not silently fix the code.
- When code is allowed, keep it small and explain why it is written that way.
- Tooling, config, docs and git work (like this file) are fine for Claude to do.

## Teach as you go

The student is an absolute beginner. Whenever Claude does something, it
explains it in plain words, without jargon, or explains the jargon the first time it comes up:

- **Git basics:** what a commit is (a saved snapshot with a note), staging
  (`git add` = choosing what goes into the snapshot), push/pull (syncing with
  GitHub), branches, and why small commits are easier to undo and review.
- **pnpm/Node basics:** what `package.json` and the lockfile are for, what
  `node_modules` is (downloaded libraries, never committed), and dev vs normal
  dependencies.
- **React/JS basics** as they come up: components, props, state, imports.
- Show the command, say what it does, and invite the student to run it
  themselves next time. Short explanations are better than long lectures.

## Git: atomic + Conventional Commits

- **One logical change per commit.** If a commit message needs "and", split it.
  Use `git add -p` to stage only part of a file.
- Message format: `type(scope): short summary in imperative mood`
  - `feat` new feature · `fix` bug fix · `refactor` same behaviour, cleaner code
  - `style` formatting only · `docs` · `chore` tooling/config · `test`
  - Example: `feat(entry-form): add grade dropdown`
- Unfinished work is fine, but say so: `feat(entry-form): scaffold form (wip)`.
- Commit and push only when asked. Branch: `master`, remote: `origin` (GitHub).

## Clean code and SOLID, explained simply

- **Names say what things are.** `deleteEntry`, not `DeleteEntry` or `doStuff`.
  Components are `PascalCase` (`EntryCard`), functions and variables are
  `camelCase`, constant lists are `UPPER_CASE` (`FONT_GRADES`).
- **Small pieces.** A function does one thing; a component shows one thing.
- **S**ingle responsibility: one reason to change per file/function.
- **O**pen/closed: add new behaviour by adding code, not by editing old code everywhere.
- **L**iskov: if something says it is an "entry", it behaves like every other entry.
- **I**nterface segregation: pass a component only the props it needs.
- **D**ependency inversion: the app logic does not care *where* data is saved
  (memory, localStorage, a server). It talks to a small "storage" function instead.

## Architecture: hexagonal ("ports and adapters"), beginner version

Think of the app as an onion with three layers. Inner layers never import outer ones.

```
src/
  domain/     The climbing rules. Plain JavaScript, no React, no browser.
              e.g. "an entry topped on attempt 1 is a flash", grade lists.
  adapters/   How we talk to the outside world: saving/loading entries
              (localStorage today, maybe a server later).
  ui/         React components. They show data and call domain/adapters.
```

- `domain/` is the heart: easy to test because it is just functions in, values out.
- Swapping localStorage for a real backend should only touch `adapters/`.
- The current code (`src/components`, `src/data`) is migrated into this shape
  step by step **by the student**, not in one big rewrite.

## Commands (pnpm, not npm)

The pnpm version is pinned in `package.json` (`packageManager`), and Corepack
picks it up. Never commit `package-lock.json`. The lockfile is `pnpm-lock.yaml`.

- `pnpm install`: download the libraries listed in `package.json`
- `pnpm dev`: start the app at http://localhost:5173
- `pnpm build`: make the final optimised version in `dist/`
- `pnpm lint`: check code style with oxlint
- `pnpm add <pkg>` / `pnpm add -D <pkg>`: add a library (`-D` = only needed while developing)

## Remote dev VM (planned, not set up yet)

The laptop is slow, so development will move to a Linux VM reached over
Tailscale SSH. When it exists:

1. `ssh <user>@<vm-tailscale-name>` (Tailscale handles auth).
2. `git clone https://github.com/shaina-salvia/climb-log.git && cd climb-log`
3. `corepack enable && pnpm install --frozen-lockfile` (installs the exact
   versions from `pnpm-lock.yaml`).
4. `pnpm dev --host` so the Vite server is reachable from the laptop at
   `http://<vm-tailscale-name>:5173`.

`.gitattributes` forces LF line endings so Windows and Linux checkouts match.
