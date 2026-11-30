# NgLivingTheory

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.0.2., but updated to version `22.x`

## Development server

To start a local development server, run:

```bash
npm start
```

Runs `ng serve --open --port 4500` — opens browser at `http://localhost:4500/`. App reloads automatically on source changes.

Plain `ng serve` uses default port `4200`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## SSR / SSG (hybrid rendering)

Added via `ng add @angular/ssr`. Render mode per route in `src/app/app.routes.server.ts` (Prerender = SSG, Server = SSR, Client = CSR).

```bash
npm start                           # dev server renders on server too
ng build                            # dist/ng-living-theory/{browser,server} + prerendered pages
npm run serve:ssr:ng-living-theory  # run production SSR server on http://localhost:4000
```

## Running unit tests

Unit tests run with [Vitest](https://vitest.dev) (via `@angular/build:unit-test` builder, `jsdom` environment):

```bash
ng test
```

Interactive [Vitest UI](https://vitest.dev/guide/ui) (browser dashboard, watch mode):

```bash
npm run test:ui
```

## Linting

```bash
npm run lint
```

Runs ESLint (`angular-eslint` + Prettier) with `--fix`.

## Running end-to-end tests

No e2e framework configured. Angular CLI doesn't ship one — add one (e.g. Playwright, Cypress) if needed.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
