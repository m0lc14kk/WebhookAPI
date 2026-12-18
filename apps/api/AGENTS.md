# World API Guidelines

Follow the [root guidelines](../../AGENTS.md) for repository-wide conventions, including [JSDoc documentation](../../AGENTS.md#jsdoc-documentation).

## Project Structure

This directory contains `@bedrock-discord/api`, the World API microservice for Bedrock Discord. `src/Main.ts` is the entry point. Express middleware belongs in `src/api/middlewares/`, application and environment setup lives in `src/globals/`, and shared types, errors, and response builders live in `src/models/`. Keep static assets in `public/` and tests in `tests/`.

## Build, Test, and Development

Use Bun 1.3 or newer and run these commands from `apps/api`:

- `bun install --frozen-lockfile` installs dependencies from the API lockfile.
- `bun run dev` runs `src/Main.ts`. The current entry point prints a greeting and exits.
- `bun run build` bundles the API into `dist/Main.js`. Run `bun run start` after building to execute the bundle.
- `bun run format:check` checks formatting with Oxfmt. Use `bun run format` to apply it.
- `bun run lint` checks the API with Oxlint and the shared repository rules.

Use `.env.example` as the template for local `.env` settings such as `NODE_ENV` and `APP_PORT`. Keep local values out of Git.

## Coding Style and Naming

Use strict TypeScript and ES modules. Follow Oxfmt with four-space indentation, double quotes, trailing commas where supported, and no semicolons. Match nearby names, such as `AcceptHeaderMiddleware.ts` for classes and `IBaseResponse.ts` for interfaces. Use `import type` for type-only imports.

## Testing

Add tests only when the user explicitly asks for them. To run the existing suite, use `bun run test:init` for setup, then `bun run test`. Bun discovers tests under `tests/` and preloads `tests/TestEnvironment.ts` through `bunfig.toml`.

## Deployment and Releases

The deployment workflow builds the GHCR `api` image from this directory. Keep the Dockerfile and Compose configuration aligned when changing ports, environment variables, or health checks. The release notes list changes under `apps/api/` in **World API**. Document any endpoint compatibility or deployment steps in the pull request.
