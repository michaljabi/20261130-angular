import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

interface ToolFiles {
  tool: string;
  rules: string;
  mcp: string;
}

@Component({
  selector: 'app-llm-context',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/f-llm/llm-context.component.ts" />
    <h2 class="is-3">Kontekst projektu dla LLM</h2>

    <div class="content">
      <p>
        Agent nie pamięta poprzednich rozmów. Plik z regułami w repo jest
        <strong>wczytywany automatycznie przy każdej sesji</strong> – to „instrukcja dla nowego
        członka zespołu”, tylko krótsza.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">Jakie pliki tworzy <code>ng generate ai-config</code></h4>
      <table class="table is-fullwidth is-striped is-narrow">
        <thead>
          <tr>
            <th><code>--tool</code></th>
            <th>Reguły</th>
            <th>MCP</th>
          </tr>
        </thead>
        <tbody>
          @for (t of toolFiles; track t.tool) {
            <tr>
              <td>
                <code>{{ t.tool }}</code>
              </td>
              <td>
                <code>{{ t.rules }}</code>
              </td>
              <td>
                <code>{{ t.mcp }}</code>
              </td>
            </tr>
          }
        </tbody>
      </table>
      <p class="help">
        <code>AGENTS.md</code> to wspólny standard – czyta go większość narzędzi. Pliki commitujemy:
        cały zespół i każdy agent dostaje te same reguły.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">Co jest w środku (fragment wygenerowanego pliku)</h4>
      <pre>{{ generatedSnippet }}</pre>
    </div>

    <div class="box content">
      <h4 class="title is-5">Dopisz reguły <strong>swojego</strong> projektu</h4>
      <p>
        Wygenerowany plik to ogólne best practices. Największą wartość dają reguły, których model
        nie zgadnie sam – np. dla tego repo:
      </p>
      <pre>{{ projectRulesSnippet }}</pre>
      <ul>
        <li>
          <strong>Krótko i konkretnie</strong> – lista reguł, nie esej. Każda linia kosztuje
          kontekst.
        </li>
        <li>
          <strong>Komendy</strong> – jak zbudować, przetestować, zlintować (agent może to
          uruchomić).
        </li>
        <li>
          <strong>Konwencje</strong> – nazwy, struktura folderów, język UI, wzorce do naśladowania.
        </li>
        <li><strong>Czego nie robić</strong> – zakazy są dla modelu bardzo czytelne.</li>
        <li>Aktualizuj, gdy agent powtarza ten sam błąd – dopisz regułę.</li>
      </ul>
    </div>
  `,
})
export class LlmContextComponent {
  protected readonly toolFiles: ToolFiles[] = [
    { tool: 'claude-code', rules: 'CLAUDE.md', mcp: '.mcp.json' },
    { tool: 'cursor', rules: 'AGENTS.md', mcp: '.cursor/mcp.json' },
    { tool: 'vscode', rules: 'AGENTS.md', mcp: '.vscode/mcp.json' },
    { tool: 'open-ai-codex', rules: 'AGENTS.md', mcp: '.codex/config.toml' },
    { tool: 'gemini-cli', rules: '.gemini/GEMINI.md', mcp: '.gemini/settings.json' },
  ];

  protected readonly generatedSnippet = `You are an expert in TypeScript, Angular, and scalable web application development...

## Angular Best Practices
- Always use standalone components over NgModules
- Use signals for state management
- Implement lazy loading for feature routes

## Components
- Use \`input()\` and \`output()\` functions instead of decorators
- Use \`model()\` for two-way bound properties with \`[(prop)]\` syntax
- Prefer Signal Forms (\`@angular/forms/signals\`) for new forms

## Templates
- Use native control flow (\`@if\`, \`@for\`, \`@switch\`) instead of \`*ngIf\`, \`*ngFor\`

## Services
- Use the \`inject()\` function instead of constructor injection`;

  protected readonly projectRulesSnippet = `## Projekt: ng-living-theory (materiał szkoleniowy)

- Treść UI po polsku, kod i nazwy po angielsku
- Jedna lekcja = jeden komponent z inline template, na górze <app-source-file path="..." />
- Nowa lekcja: route w app.routes.ts (loadComponent + data.docs) + wpis w menu.component.ts
- Tryb renderowania nowej ścieżki: app.routes.server.ts (domyślnie Prerender)
- Kod tylko-przeglądarkowy (localStorage, window) → afterNextRender

## Komendy
- npm start | npm test | npm run lint

## Nie rób
- Nie edytuj node_modules ani dist/
- Bez NgModules w nowym kodzie (wyjątek: istniejący SharedModule)`;
}
