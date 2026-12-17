---
name: dems-plugin
description: Create, extend, debug, review and package custom plugins for VibeGenZero DEMS (Dein Event-Management-System) using its SDK and local Plugin-Studio. Use for DEMS plugin.json, register(ctx), register(ui), hooks, permissions, .dems builds and plugin migrations. Excludes generic Discord bots and unrelated editor plugins.
---

# DEMS plugin development

Work against the user's target DEMS checkout and version. Keep implementation changes in the custom plugin folder. Read the repo instructions. Use the local sources below first. If absent, consult the same paths at https://github.com/VibeGenZero/DEMS/tree/main and confirm version compatibility before promising support. For a new environment use a separate checkout with Node 22+ and `npm ci`. Never request production tokens for local development.

## Match the extension point

- Read `docs/wiki/howto/write-plugin.md` for the manifest, module formats, CLI and packaging. Check `plugin-sdk/types/dems-plugin.d.ts` for exact signatures and `plugin-sdk/manifest.js` for supported SDK levels and permission names.
- For hooks or state transitions read `docs/wiki/concepts/plugin-sdk.md`. Check lifecycle, payloads and idempotence. For editor and preview issues use `docs/wiki/howto/plugin-studio.md`.
- Compare with `plugins/event-submissions/` for a complete example. Do not copy its official ID or assume official-only APIs are available to custom plugins. If the requested operation lacks a public SDK method, explain the gap and find a supported alternative.

## Build a small working path

Run commands from the DEMS root. Inspect existing work first. For a new plugin choose a unique lowercase ID matching `^[a-z][a-z0-9-]{2,31}$` and an existing parent outside the official plugins directory. For example, with a sibling folder named extensions, run `npm run plugin -- new team-liste --dir ../extensions`. Reuse existing plugin folders without overwriting them.

1. Define who can perform the action, the smallest stored record and the expected success and failure cases. Add focused node:test coverage for the changed behavior outside the packaged folder. Test denied access and invalid input as applicable.
2. Keep the folder name and plugin.json id identical, use x.y.z versions and the minimum supported numeric sdk. Declare only required permissions. Put configuration in manifest settings. Use secret settings for secrets and never expose them in client code or logs.
3. Server modules use CommonJS and export register(ctx). Use ctx.routes with explicit access on every route, derive identity from the authenticated user and check ownership on the server. Validate bodies, return German errors via ctx.httpError, store plugin records through ctx.data and use userId for Discord member ownership. Use ctx.hooks and ctx.discord for supported integrations. Keep ctx named literally for the scanner. No direct database access, internal imports, raw Discord client or external dependencies.
4. Client modules export register(ui) as ES modules. Use ui.addPage, ui.api, ui.actions.register and ui.helpers.escapeHtml for dynamic markup. Use German UI copy, DEMS CSS tokens, Bootstrap Icons and client.css. No inline styles, handlers, scripts or CDNs. Keep optional browser assets one level deep under assets/.
5. Check migrations for existing installations, including deletion of personal data. Explain any new permissions or required administrator re-confirmation.

## Verify and hand off

Run `npm run plugin -- check ../extensions/team-liste` with the actual folder. Review all warnings, unused permissions and SDK changes even on exit 0. The scanner can miss dynamic calls. Run the tests and use `npm run plugin:studio` with a custom folder or `npm run plugin -- dev ../extensions/team-liste` in mock mode. Use a disposable DEV_SQLITE_PATH. Keep the Studio start URL private. Test the member and admin flows, hook retries and simulated Discord output as relevant.

For a requested package run `npm run plugin -- build ../extensions/team-liste` after saving files. Review any manifest diff before accepting changes. Report the package path, version, permissions, checks and anything untested. A .dems package executes trusted server code. Only install or activate on an explicitly authorized target. For a trusted package use `npm run plugin -- install <package.dems>`, restart DEMS and enable it under Admin › System › Plugins. Never force replacement or enable uploads implicitly.
