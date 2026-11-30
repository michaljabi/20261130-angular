import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

interface RenderModeRow {
  mode: string;
  renderMode: string;
  when: string;
  pros: string;
  cons: string;
  useFor: string;
}

@Component({
  selector: 'app-rendering-modes',
  imports: [SharedModule, RouterLink],
  template: `
    <app-source-file path="app/h-rendering/rendering-modes.component.ts" />
    <h2 class="is-3">Tryby renderowania: CSR, SSR, SSG</h2>

    <div class="content">
      <p>
        Pytanie brzmi: <strong>kto i kiedy zamienia komponenty na HTML?</strong> Przeglądarka po
        pobraniu JS (CSR), serwer przy każdym żądaniu (SSR), czy build raz, z góry (SSG)?
      </p>
    </div>

    <table class="table is-fullwidth is-striped is-narrow">
      <thead>
        <tr>
          <th>Tryb</th>
          <th>HTML powstaje</th>
          <th>Plusy</th>
          <th>Minusy</th>
          <th>Dla</th>
        </tr>
      </thead>
      <tbody>
        @for (r of modes; track r.mode) {
          <tr>
            <td>
              <strong>{{ r.mode }}</strong><br /><code>{{ r.renderMode }}</code>
            </td>
            <td>{{ r.when }}</td>
            <td>{{ r.pros }}</td>
            <td>{{ r.cons }}</td>
            <td>{{ r.useFor }}</td>
          </tr>
        }
      </tbody>
    </table>

    <div class="box content">
      <h4 class="title is-5">Hybrid – każda ścieżka po swojemu</h4>
      <p>
        Angular nie każe wybierać jednego trybu dla całej aplikacji. W
        <code>app.routes.server.ts</code> przypisujemy tryb do ścieżki. W tym projekcie:
      </p>
      <app-source-file path="app/app.routes.server.ts" />
      <pre>{{ serverRoutesSnippet }}</pre>
      <p>
        Po wejściu do aplikacji kolejne przejścia z menu to już zwykłe
        <strong>SPA (CSR)</strong> – tryb dotyczy tylko <strong>pierwszego żądania</strong> (wpisany
        URL, F5, link z zewnątrz, robot Google).
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">Jak to włączyć – „Angular way”</h4>
      <pre>{{ setupSnippet }}</pre>
      <ul>
        <li>
          <code>ng add &#64;angular/ssr</code> – do istniejącego projektu (tak zrobiono tutaj),
        </li>
        <li><code>ng new my-app --ssr</code> – od razu w nowym projekcie.</li>
      </ul>
      <p>Schematic dodaje m.in.:</p>
      <ul>
        <li>
          <code>main.server.ts</code> + <code>app.config.server.ts</code> – bootstrap na serwerze,
        </li>
        <li><code>app.routes.server.ts</code> – tryby per ścieżka,</li>
        <li><code>server.ts</code> – serwer Express (Node), który renderuje SSR,</li>
        <li>
          <code>provideClientHydration()</code> w <code>app.config.ts</code> –
          <a routerLink="/hydration">hydracja</a>.
        </li>
      </ul>
    </div>

    <div class="message is-info">
      <div class="message-body">
        <strong>Sprawdź sam:</strong> odśwież (F5) i zajrzyj w źródło strony (<code>Ctrl+U</code>):
        <a routerLink="/npm-basics">NPM</a> (SSG), <a routerLink="/server-side">Dane z API</a> (SSR)
        i <a routerLink="/signal-effect">Efekty uboczne</a> (CSR – w źródle tylko pusty
        <code>&lt;app-root&gt;</code>).
      </div>
    </div>
  `,
})
export class RenderingModesComponent {
  protected readonly modes: RenderModeRow[] = [
    {
      mode: 'CSR (SPA)',
      renderMode: 'RenderMode.Client',
      when: 'w przeglądarce, po pobraniu i uruchomieniu JS',
      pros: 'prosty hosting (pliki statyczne), brak serwera Node',
      cons: 'pusty HTML na starcie: wolniejszy pierwszy widok, słabsze SEO',
      useFor: 'panele po zalogowaniu, kod zależny od window / localStorage',
    },
    {
      mode: 'SSR',
      renderMode: 'RenderMode.Server',
      when: 'na serwerze, przy każdym żądaniu',
      pros: 'gotowa treść od razu, świeże dane, SEO',
      cons: 'potrzebny serwer Node, koszt CPU per żądanie',
      useFor: 'dane zmienne / per użytkownik (sklep, profil, wyniki)',
    },
    {
      mode: 'SSG (prerender)',
      renderMode: 'RenderMode.Prerender',
      when: 'raz, w czasie ng build',
      pros: 'najszybciej (plik z CDN), SEO, brak serwera',
      cons: 'dane zamrożone do następnego builda',
      useFor: 'treść stała: blog, dokumentacja, landing page',
    },
  ];

  protected readonly serverRoutesSnippet = `export const serverRoutes: ServerRoute[] = [
  { path: 'server-side', renderMode: RenderMode.Server },   // świeże dane z API
  { path: 'signal-effect', renderMode: RenderMode.Client }, // localStorage
  { path: '**', renderMode: RenderMode.Prerender },         // reszta: statyczna
];`;

  protected readonly setupSnippet = `ng add @angular/ssr

npm start                               # dev: ng serve renderuje też po stronie serwera
ng build                                # browser/ + server/ + prerenderowane .html
npm run serve:ssr:ng-living-theory      # produkcyjnie: node dist/ng-living-theory/server/server.mjs`;
}
