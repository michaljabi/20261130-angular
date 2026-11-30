import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

interface CliCommand {
  cmd: string;
  description: string;
  angularJson: string;
}

interface GenerateExample {
  title: string;
  cmd: string;
  files: string;
  code: string;
  note: string;
}

@Component({
  selector: 'app-cli-commands',
  imports: [SharedModule],
  template: `
    <section>
      <app-source-file path="app/a-all-in-one/cli-commands.component.ts" />
      <h2 class="is-3">Komendy CLI</h2>
      <div class="message is-info">
        <div class="message-body">
          <code>Angular CLI</code> (komenda <code>ng</code>) to narzędzie, którym tworzymy,
          uruchamiamy, budujemy, testujemy i rozbudowujemy projekt. Prawie każda komenda
          <strong>czyta</strong> konfigurację z pliku <code>angular.json</code> w katalogu głównym
          projektu.
          <p>
            W tym projekcie CLI jest zainstalowane lokalnie, więc wołamy je przez
            <code>npx ng ...</code> lub skrypty z <code>package.json</code> (np.
            <code>npm start</code> = <code>ng serve --open --port 4500</code>).
          </p>
        </div>
      </div>

      <div class="box content">
        <h3 class="is-4">1. Najważniejsze komendy</h3>
        <table class="table is-fullwidth is-striped is-narrow">
          <thead>
            <tr>
              <th>Komenda</th>
              <th>Co robi</th>
              <th>Związek z <code>angular.json</code></th>
            </tr>
          </thead>
          <tbody>
            @for (c of commands; track c.cmd) {
              <tr>
                <td>
                  <code>{{ c.cmd }}</code>
                </td>
                <td>{{ c.description }}</td>
                <td>{{ c.angularJson }}</td>
              </tr>
            }
          </tbody>
        </table>
        <p>
          Tip: dodaj <code>--help</code> do dowolnej komendy, np.
          <code>ng generate component --help</code>, żeby zobaczyć wszystkie opcje.
        </p>
      </div>

      <div class="box content">
        <h3 class="is-4">2. Jak CLI "czyta" <code>angular.json</code></h3>
        <p>
          Sekcja <code>architect</code> definiuje tzw. <em>targety</em>. Komenda
          <code>ng &lt;target&gt;</code> to skrót od
          <code>ng run &lt;projekt&gt;:&lt;target&gt;</code>. Każdy target ma
          <code>builder</code> (kto wykonuje pracę), <code>options</code> (domyślne opcje) i
          <code>configurations</code> (warianty, np. <code>production</code>,
          <code>development</code>).
        </p>
        <pre>{{ architectSnippet }}</pre>
        <ul>
          <li>
            <code>ng build</code> → target <code>build</code> →
            <code>defaultConfiguration: "production"</code>
          </li>
          <li><code>ng build -c development</code> → ten sam target, inna konfiguracja</li>
          <li>
            <code>ng serve</code> → target <code>serve</code> → domyślnie <code>development</code>
          </li>
          <li>
            <code>ng run ng-living-theory:build:development</code> → pełny zapis
            (projekt:target:konfiguracja)
          </li>
        </ul>
        <p>
          Sekcja <code>schematics</code> ustawia <strong>domyślne opcje generatorów</strong> dla
          <code>ng generate</code>. Dzięki temu nie trzeba za każdym razem pisać flag:
        </p>
        <pre>{{ schematicsSnippet }}</pre>
        <ul>
          <li>
            <code>inlineTemplate / inlineStyle: true</code> → brak osobnych plików
            <code>.html</code> / <code>.css</code>
          </li>
          <li><code>skipTests: true</code> → brak pliku <code>.spec.ts</code></li>
          <li>
            <code>type: "component"</code> → nazwa pliku z sufiksem <code>.component.ts</code>
          </li>
          <li>
            <code>"prefix": "app"</code> → selektor komponentu zaczyna się od <code>app-</code>
          </li>
        </ul>
        <p>
          Flaga podana w komendzie zawsze <strong>wygrywa</strong> z <code>angular.json</code>, np.
          <code>ng g c foo --inline-template=false</code> wygeneruje osobny plik <code>.html</code>.
        </p>
      </div>

      <div class="box content">
        <h3 class="is-4">3. Generowanie: <code>ng generate</code> (skrót <code>ng g</code>)</h3>
        <p>
          Zawsze warto najpierw sprawdzić efekt na sucho flagą <code>--dry-run</code> (skrót
          <code>-d</code>) – CLI pokaże co by utworzył, nic nie zapisując.
        </p>
        @for (g of generateExamples; track g.cmd) {
          <h4>{{ g.title }}</h4>
          <pre>{{ g.cmd }}</pre>
          <p>Wynik (przy ustawieniach z tego projektu):</p>
          <pre>{{ g.files }}</pre>
          <pre>{{ g.code }}</pre>
          <p>{{ g.note }}</p>
        }
      </div>
    </section>
  `,
})
export class CliCommandsComponent {
  protected readonly commands: CliCommand[] = [
    {
      cmd: 'ng version',
      description: 'Wersja CLI, Angulara, Node i zależności.',
      angularJson: '—',
    },
    {
      cmd: 'ng new my-app',
      description: 'Tworzy nowy projekt (pyta o style, SSR itp.).',
      angularJson: 'Tworzy angular.json od zera.',
    },
    {
      cmd: 'ng serve',
      description: 'Dev server z przeładowaniem na żywo (domyślnie :4200, tu --port 4500).',
      angularJson: 'architect.serve (+ buildTarget → architect.build).',
    },
    {
      cmd: 'ng build',
      description: 'Buduje aplikację do katalogu dist/.',
      angularJson: 'architect.build – outputPath, styles, assets, budgets.',
    },
    {
      cmd: 'ng test',
      description: 'Uruchamia testy jednostkowe (Vitest).',
      angularJson: 'architect.test (@angular/build:unit-test).',
    },
    {
      cmd: 'ng lint',
      description: 'Sprawdza kod ESLintem (tu: npm run lint → ng lint --fix).',
      angularJson: 'architect.lint – lintFilePatterns.',
    },
    {
      cmd: 'ng generate … / ng g …',
      description: 'Generuje component, service, pipe, directive, guard…',
      angularJson: 'schematics (domyślne opcje), prefix, sourceRoot.',
    },
    {
      cmd: 'ng add <paczka>',
      description: 'Instaluje bibliotekę i uruchamia jej konfigurator (np. ng add angular-eslint).',
      angularJson: 'Często sama dopisuje coś do angular.json (np. target lint).',
    },
    {
      cmd: 'ng update',
      description: 'Aktualizuje Angulara + automatyczne migracje kodu.',
      angularJson: 'Może migrować angular.json do nowego formatu.',
    },
    {
      cmd: 'ng config <ścieżka> [wartość]',
      description: 'Odczyt / zapis ustawień bez ręcznej edycji pliku.',
      angularJson: 'Bezpośrednio edytuje angular.json.',
    },
  ];

  protected readonly architectSnippet = `"architect": {
  "build": {
    "builder": "@angular/build:application",
    "options": { "outputPath": "dist/ng-living-theory", "styles": ["src/styles.css"] },
    "configurations": { "production": { ... }, "development": { ... } },
    "defaultConfiguration": "production"
  },
  "serve": {
    "builder": "@angular/build:dev-server",
    "defaultConfiguration": "development"
  },
  "test": { "builder": "@angular/build:unit-test" },
  "lint": { "builder": "@angular-eslint/builder:lint" }
}`;

  protected readonly schematicsSnippet = `"prefix": "app",
"schematics": {
  "@schematics/angular:component": {
    "inlineStyle": true,
    "inlineTemplate": true,
    "skipTests": true,
    "type": "component"
  },
  "@schematics/angular:service": {
    "type": "service"
  }
}`;

  protected readonly generateExamples: GenerateExample[] = [
    {
      title: 'Komponent',
      cmd: `ng generate component products/product-card
ng g c products/product-card --dry-run`,
      files: `CREATE src/app/products/product-card/product-card.component.ts`,
      code: `@Component({
  imports: [],
  selector: 'app-product-card',
  styles: \`\`,
  template: \` <p>product-card works!</p> \`,
})
export class ProductCardComponent {}`,
      note:
        'Ścieżka jest względna do src/app. Bez ustawień z angular.json dostalibyśmy 4 pliki: .ts, .html, .css, .spec.ts. ' +
        'Przydatne flagi: --flat (bez osobnego folderu), --skip-tests, --inline-template, --style=scss.',
    },
    {
      title: 'Serwis',
      cmd: `ng generate service products/products
ng g s products/products`,
      files: `CREATE src/app/products/products.service.ts
CREATE src/app/products/products.service.spec.ts`,
      code: `import { Service } from '@angular/core';

@Service()
export class ProductsService {}`,
      note:
        'Serwis NIE tworzy folderu (jest "flat"). Plik .spec.ts powstaje, bo skipTests ustawiliśmy tylko dla komponentów – ' +
        'można dodać --skip-tests. Od Angular 22 CLI generuje @Service() – krótszy zapis dla ' +
        '@Injectable({ providedIn: "root" }), czyli jedna instancja na całą aplikację (singleton).',
    },
    {
      title: 'Pipe',
      cmd: `ng generate pipe shared/shorten
ng g p shared/shorten --skip-tests`,
      files: `CREATE src/app/shared/shorten-pipe.ts
CREATE src/app/shared/shorten-pipe.spec.ts   (brak przy --skip-tests)`,
      code: `@Pipe({
  name: 'shorten',
})
export class ShortenPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}`,
      note:
        'Nazwa w template to "shorten" (bez prefixu): {{ text | shorten }}. Pipe nie ma wpisu w schematics, ' +
        'więc dostaje domyślną nazwę pliku (shorten-pipe.ts). Pipe trzeba dodać do imports komponentu, który go używa.',
    },
  ];
}
