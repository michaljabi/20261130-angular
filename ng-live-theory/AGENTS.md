- In all interactions and commit messages, be extremely concise and sacrifice grammar for the sake of concision

# AGENTS.md — ng-living-theory

Angular 22 training app ("Angular Live Theory"): every route is a lesson demonstrating one concept.
UI text is **Polish**, code/identifiers are **English**. Do not "modernize away" didactic code or its
comments — the comments are the teaching material.

## Adding a lesson (three places, all easy to miss)

1. Component in the matching `src/app/<section>/` folder — standalone, `inlineTemplate` +
   `inlineStyle`, and it must start with `<app-source-file path="app/<...>/<file>.ts" />`
   (path relative to `src/`, no `src/` prefix). `<app-source-file>` and FontAwesome come from
   `shared/shared.module.ts`; register any new icon there.
2. Route in `src/app/app.routes.ts` — lazy `loadComponent` +
   `data: { docs: [...] satisfies DocLink[] }`. `<app-doc-links>` renders those docs globally from
   the leaf route's `data`.
3. Menu entry in `src/app/common/menu.component.ts` — hand-maintained `sections` array
   (`Część 0 / A…H`), so a new route is invisible until you add it here.

Then choose a render mode in `src/app/app.routes.server.ts`: default is `RenderMode.Prerender`;
`Server` for per-request data, `Client` for browser-only pages.


## Plan Mode

- Make the plan extremely concise. Sacrifice grammar for the sake of concision.
- At the end of each plan, give me a list of unresolved questions to answer, if any.