# OpenSwarm-exploration-20260526

This repo is a learning experiment by Steven Li based on [unohee/OpenSwarm](https://github.com/unohee/OpenSwarm).

It is not affiliated with the original project. It records one day's experiment with the codebase.

## What's different from upstream

- Added `validateRequiredEnv` function in `src/adapters/base.ts`. It checks a map of adapter names to required environment variables (claude -> ANTHROPIC_API_KEY, gpt -> OPENAI_API_KEY) and throws an informative error if any are missing.
- Called `validateRequiredEnv` at the top of `spawnCli` before any process is spawned, so the error surfaces immediately with a clear message listing the missing variables.
- Added a new test file `src/adapters/__tests__/base.test.ts` with unit tests covering all cases: missing vars, present vars, unknown adapters, local adapter (no required vars), multiple missing vars.
- 2 files changed, roughly 70 lines added.

## Status

This repo is not maintained. Issues filed here will not be addressed. If you want the maintained version of the project, use [the upstream repo](https://github.com/unohee/OpenSwarm).

If something here is useful, port it upstream yourself or open an issue on the upstream repo with a link to this work.

The original project workflow files are stored in `UPSTREAM_WORKFLOWS_DISABLED/` for reference. They are not active in this snapshot.

## License

The original LICENSE file is preserved verbatim in this repository.

## Upstream attribution

Original project: unohee/OpenSwarm
Upstream commit at fork time: 583654b73d38de85ab6d9266771dbc4547782f51
