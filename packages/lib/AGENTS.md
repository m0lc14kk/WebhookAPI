# Bedrock Discord - a library for Script API in Bedrock Add-ons

Point of this library/extension is to allow developers to connect with Discord API, such as sending webhook messages, fetching Discord channels, etc. directly from add-ons.

## Sources of truth

When implementing or changing Discord-related behavior, treat these as authoritative:

- Discord API reference, especially the Gateway (WebSocket) API: https://docs.discord.com/developers/reference#gateway-websocket-api
- [discord.js](https://discord.js.org/) for API shapes, naming, and usage patterns

Prefer aligning models and client behavior with those sources over inventing parallel conventions.

## Source layout

| Directory            | What belongs there                                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `src/sdk/client/`    | Shared SDK client behavior, such as authentication, REST requests, and client-owned caches in `DiscordRestClient`.              |
| `src/sdk/<feature>/` | Resource classes and managers grouped by Discord feature, such as emojis, stickers, and webhooks.                               |
| `src/sdk/builders/`  | Classes that construct Discord payloads. Group message and component builders by payload family, following the existing layout. |
| `src/sdk/data/`      | Discord-specific value utilities, such as snowflake and image data handling.                                                    |
| `src/sdk/globals/`   | SDK-wide definitions such as the shared `Routes` class.                                                                         |
| `src/internal/`      | Transport implementations and private feature helpers, such as HTTP bridging and emoji validation.                              |
| `src/data/`          | General-purpose data utilities, such as `CacheManager`.                                                                         |
| `src/models/`        | Interfaces, type aliases, and enums, organized by their owning layer and feature.                                               |

Keep related classes in their feature directory. Follow the local layout for managers and base classes. For example, emoji managers live in `src/sdk/emojis/managers/`, and sticker managers sit alongside sticker resources in `src/sdk/stickers/`. Export intended package APIs through `src/index.ts`, using existing feature barrels where applicable.

## Model placement

- Declare interfaces, type aliases, and enums under `src/models/`, one declaration per file. Import them into the implementation that uses them.
- Follow the owning layer and feature. Use `src/models/sdk/` for Discord-facing contracts, `src/models/internal/` for transport and private implementation contracts, and `src/models/data/` for general data utilities.
- Within a feature, use its existing subdivisions. For example, sticker resource shapes and enums live under `src/models/sdk/stickers/base/`, and sticker request options, response envelopes, and upload adapter contracts live under `src/models/sdk/stickers/client/`.
- Use `interfaces/`, `types/`, and `enums/` for their corresponding declarations. For component models, follow the applicable component family, such as `src/models/sdk/components/buttons/enums/ButtonStyle.ts`.

## JSDoc documentation

Document symbols with JSDoc in the style already used in this package.

- Every documented symbol needs both `@summary` and `@description`.
- `@description` must **not** repeat `@summary`. It should add more context (role, behavior, constraints).
- Public classes outside `src/internal` must include `@example` showing basic usage of the class.
- Classes and modules under `src/internal` do not require `@example` (internal transport plumbing, not consumer API).

## `src/internal`

`src/internal` holds the transport/request layer that lets the pack send HTTP requests from:

- **BDS** with `@minecraft/server-net` enabled (direct HTTP via `HttpClient` / `CommunicationMode`)
- **Script debugger bridge** when server-net is unavailable (`DebuggerHttpTransport`): send/receive only — requests are queued in `bedrock-discordRequest*` dynamic properties and completed through `bedrock-discord:respond` / `bedrock-discord:set` / `bedrock-discord:purpose` script events for the library’s own debugger/API microservice

Treat that directory as environment-bridging internals, not as the public Discord surface. Do not couple to third-party Hive Mind servers; the wire protocol is inspired by that pattern but uses `bedrock-discord` prefixes. There is no multi-world sync.
