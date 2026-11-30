import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

interface NpmCommand {
  cmd: string;
  description: string;
}

interface NpmCommandGroup {
  title: string;
  commands: NpmCommand[];
}

interface SemverRule {
  range: string;
  meaning: string;
  example: string;
}

@Component({
  selector: 'app-npm-basics',
  imports: [SharedModule],
  template: `
    <section>
      <app-source-file path="app/a-all-in-one/npm-basics.component.ts" />
      <h2 class="is-3">Używanie NPM</h2>
      <div class="message is-info">
        <div class="message-body">
          <code>npm</code> (Node Package Manager) instaluje się razem z <code>Node.js</code>.
          Pobiera paczki z rejestru <code>npmjs.com</code> do katalogu <code>node_modules/</code>, a
          listę zależności i skrypty trzyma w <code>package.json</code>.
          <p>Sprawdź wersje: <code>node -v</code> i <code>npm -v</code>.</p>
        </div>
      </div>

      <div class="box content">
        <h3 class="is-4">1. Trzy pliki / katalogi, które trzeba znać</h3>
        <table class="table is-fullwidth is-striped is-narrow">
          <tbody>
            <tr>
              <td><code>package.json</code></td>
              <td>
                Opis projektu: nazwa, wersja, <code>scripts</code>, <code>dependencies</code>,
                <code>devDependencies</code>. Edytujemy go (ręcznie lub przez
                <code>npm install</code>). <strong>Commitujemy.</strong>
              </td>
            </tr>
            <tr>
              <td><code>package-lock.json</code></td>
              <td>
                Dokładne wersje <strong>całego drzewa</strong> zależności. Gwarantuje, że każdy
                dostanie te same paczki. Generowany automatycznie, nie edytujemy ręcznie.
                <strong>Commitujemy.</strong>
              </td>
            </tr>
            <tr>
              <td><code>node_modules/</code></td>
              <td>
                Pobrane paczki. Duży, odtwarzalny z dwóch plików powyżej.
                <strong>Nie commitujemy</strong> (jest w <code>.gitignore</code>).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="box content">
        <h3 class="is-4">2. <code>dependencies</code> vs <code>devDependencies</code></h3>
        <ul>
          <li>
            <code>dependencies</code> – potrzebne aplikacji w działaniu (np. Angular,
            <code>rxjs</code>, <code>bulma</code>).
          </li>
          <li>
            <code>devDependencies</code> – tylko do budowania / testów / lintowania (np. CLI,
            TypeScript, Vitest, ESLint). Dodajemy flagą <code>-D</code>.
          </li>
        </ul>
        <p>Fragment <code>package.json</code> z tego projektu:</p>
        <pre>{{ packageJsonSnippet }}</pre>
      </div>

      <div class="box content">
        <h3 class="is-4">3. Wersje (semver): <code>MAJOR.MINOR.PATCH</code></h3>
        <p>
          <code>MAJOR</code> – zmiany łamiące API, <code>MINOR</code> – nowe funkcje,
          <code>PATCH</code> – poprawki. Prefiks określa, na jakie aktualizacje się zgadzamy:
        </p>
        <table class="table is-fullwidth is-striped is-narrow">
          <thead>
            <tr>
              <th>Zapis</th>
              <th>Znaczenie</th>
              <th>Przykład</th>
            </tr>
          </thead>
          <tbody>
            @for (r of semverRules; track r.range) {
              <tr>
                <td>
                  <code>{{ r.range }}</code>
                </td>
                <td>{{ r.meaning }}</td>
                <td>{{ r.example }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="box content">
        <h3 class="is-4">4. Najważniejsze komendy</h3>
        @for (g of commandGroups; track g.title) {
          <h4>{{ g.title }}</h4>
          <table class="table is-fullwidth is-striped is-narrow">
            <tbody>
              @for (c of g.commands; track c.cmd) {
                <tr>
                  <td style="width: 40%">
                    <code>{{ c.cmd }}</code>
                  </td>
                  <td>{{ c.description }}</td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>

      <div class="box content">
        <h3 class="is-4">5. Skrypty: <code>npm run</code></h3>
        <p>
          Sekcja <code>scripts</code> to aliasy komend. Paczki z <code>node_modules/.bin</code> są w
          nich dostępne bez <code>npx</code> – dlatego <code>"start": "ng serve"</code> działa bez
          globalnego CLI.
        </p>
        <pre>{{ scriptsSnippet }}</pre>
        <ul>
          <li>
            <code>start</code> i <code>test</code> mają skróty: <code>npm start</code>,
            <code>npm test</code>. Pozostałe: <code>npm run lint</code>.
          </li>
          <li>
            Argumenty do skryptu po <code>--</code>: <code>npm run lint -- --fix</code>,
            <code>npm start -- --port 4600</code>.
          </li>
        </ul>
      </div>

      <div class="box content">
        <h3 class="is-4">6. <code>npx</code> – uruchom bez instalowania globalnie</h3>
        <ul>
          <li>
            <code>npx ng version</code> – użyje lokalnego CLI z <code>node_modules</code> projektu.
          </li>
          <li>
            <code>npx &#64;angular/cli new my-app</code> – pobierze CLI tymczasowo, gdy nie ma go
            lokalnie.
          </li>
        </ul>
      </div>

      <div class="message is-warning">
        <div class="message-body">
          <strong>Dobre praktyki:</strong>
          <ul>
            <li>Po <code>git clone</code> / <code>git pull</code> → <code>npm install</code>.</li>
            <li>Na CI → <code>npm ci</code> (szybciej, ściśle wg lock, błąd przy niezgodności).</li>
            <li>
              Problemy z zależnościami → usuń <code>node_modules</code> i zrób
              <code>npm install</code> (lock zostaw).
            </li>
            <li>Nie edytuj <code>node_modules</code> – zmiany znikną przy następnej instalacji.</li>
            <li>
              Angulara aktualizuj przez <code>ng update</code>, nie <code>npm update</code> –
              uruchamia migracje kodu.
            </li>
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class NpmBasicsComponent {
  protected readonly packageJsonSnippet = `{
  "name": "ng-living-theory",
  "version": "3.0.0",
  "scripts": { "start": "ng serve --open --port 4500", "test": "ng test" },
  "dependencies": {
    "@angular/core": "^22.3.0",
    "rxjs": "~7.8.2"
  },
  "devDependencies": {
    "@angular/cli": "^22.3.0",
    "typescript": "~6.0.3",
    "vitest": "^5.1.2"
  }
}`;

  protected readonly scriptsSnippet = `"scripts": {
  "start": "ng serve --open --port 4500",
  "build": "ng build",
  "test": "ng test",
  "lint": "ng lint"
}`;

  protected readonly semverRules: SemverRule[] = [
    {
      range: '^22.3.0',
      meaning: 'MINOR i PATCH (bez zmiany MAJOR) – domyślne przy npm install',
      example: '22.3.0 … 22.x.x, ale nie 23.0.0',
    },
    {
      range: '~7.8.2',
      meaning: 'tylko PATCH',
      example: '7.8.2 … 7.8.x, ale nie 7.9.0',
    },
    {
      range: '7.8.2',
      meaning: 'dokładnie ta wersja',
      example: 'tylko 7.8.2',
    },
    {
      range: 'latest / *',
      meaning: 'najnowsza – unikaj w projektach',
      example: 'cokolwiek',
    },
  ];

  protected readonly commandGroups: NpmCommandGroup[] = [
    {
      title: 'Start projektu',
      commands: [
        { cmd: 'npm init -y', description: 'Tworzy package.json z domyślnymi wartościami.' },
        {
          cmd: 'npm install  (npm i)',
          description: 'Instaluje wszystko z package.json / package-lock.json.',
        },
        {
          cmd: 'npm ci',
          description: 'Czysta instalacja dokładnie wg package-lock.json (CI, odtwarzalność).',
        },
      ],
    },
    {
      title: 'Dodawanie i usuwanie paczek',
      commands: [
        { cmd: 'npm i bulma', description: 'Dodaje do dependencies (z prefiksem ^).' },
        { cmd: 'npm i -D prettier', description: 'Dodaje do devDependencies.' },
        { cmd: 'npm i rxjs@7.8.2', description: 'Konkretna wersja.' },
        { cmd: 'npm i -g @angular/cli', description: 'Globalnie (komenda ng w systemie).' },
        { cmd: 'npm uninstall bulma', description: 'Usuwa paczkę z node_modules i package.json.' },
      ],
    },
    {
      title: 'Informacje i aktualizacje',
      commands: [
        { cmd: 'npm ls --depth=0', description: 'Zainstalowane paczki (najwyższy poziom).' },
        { cmd: 'npm outdated', description: 'Co ma nowsze wersje (current / wanted / latest).' },
        { cmd: 'npm update', description: 'Aktualizuje w granicach zakresów z package.json.' },
        { cmd: 'npm view rxjs versions', description: 'Dostępne wersje paczki w rejestrze.' },
        { cmd: 'npm audit  /  npm audit fix', description: 'Znane podatności i ich naprawa.' },
      ],
    },
    {
      title: 'Uruchamianie',
      commands: [
        { cmd: 'npm start  /  npm test', description: 'Skróty dla skryptów start i test.' },
        { cmd: 'npm run build', description: 'Dowolny skrypt z sekcji scripts.' },
        { cmd: 'npm run', description: 'Lista dostępnych skryptów.' },
        {
          cmd: 'npx <komenda>',
          description: 'Uruchamia binarkę z paczki bez instalacji globalnej.',
        },
      ],
    },
  ];
}
