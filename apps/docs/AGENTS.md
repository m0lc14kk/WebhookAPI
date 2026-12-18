# Documentation Website Guidelines

Follow the [root guidelines](../../AGENTS.md) for repository-wide conventions, including [JSDoc documentation](../../AGENTS.md#jsdoc-documentation).

## Project Structure

This guide covers `apps/docs`, the Next.js documentation site for the Bedrock Discord TypeScript SDK.

- Put App Router pages and layouts in `src/app/`. Configure redirects in `next.config.ts`.
- Keep shared TypeScript models in `src/lib/` and global Tailwind styles and theme variables in `src/styles/GlobalStyles.css`.
- Store static assets in `public/assets/`. The fonts in `public/assets/fonts/` are registered in `src/app/LocalFonts.ts`.
- Keep Bun tests in `tests/` and container utilities in `scripts/docker/`.

## Build and Development

Use Bun 1.3 or newer. Run these commands from `apps/docs/`.

- `bun install --frozen-lockfile` installs the locked dependencies.
- `bun run dev` starts the Turbopack development server, usually on port 3000.
- `bun run build` creates a production build. Use `bun run start` to serve it locally.
- `bun run format:check` checks formatting with Oxfmt. Use `bun run format` to apply fixes.
- `bun run lint` runs Oxlint with TypeScript and React rules. Use `bun run lint:fix` to apply supported fixes.

## Coding Style and Naming

Use strict TypeScript with four-space indentation, double quotes, trailing commas where supported, and no semicolons. Use `import type` for type-only imports. Follow Next.js route filenames such as `page.tsx` and `layout.tsx`. Match local naming for components and interfaces, such as `RootLayout` and `IChildren.ts`.

## Testing

Add tests only when the user explicitly asks for them. To run the existing suite, use `bun run test:init` for setup, then `bun run test`. Bun discovers tests under `tests/` and preloads `tests/TestEnvironment.ts` through `bunfig.toml`. For UI changes, check the rendered layout and links on affected routes.

## Deployment and Releases

The deployment workflow builds the GHCR `docs` image from this directory. Keep container and Compose settings aligned when changing the production build or startup. The release notes list changes under `apps/docs/` in **Website**. Include screenshots in the pull request when they help explain visible changes.
