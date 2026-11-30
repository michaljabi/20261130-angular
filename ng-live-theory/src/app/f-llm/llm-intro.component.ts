import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

interface McpTool {
  name: string;
  description: string;
}

@Component({
  selector: 'app-llm-intro',
  imports: [SharedModule, RouterLink],
  template: `
    <app-source-file path="app/f-llm/llm-intro.component.ts" />
    <h2 class="is-3">LLM i Angular – start</h2>

    <div class="content">
      <p>
        Asystent AI (Claude Code, Copilot, Cursor, Gemini…) pisze kod na podstawie tego, czego się
        nauczył. Angular zmienia się szybko, więc bez kontekstu model często podaje
        <strong>stary styl</strong>:
      </p>
      <table class="table is-narrow is-striped">
        <thead>
          <tr>
            <th>Model „z pamięci”</th>
            <th>Angular dziś</th>
          </tr>
        </thead>
        <tbody>
          @for (row of oldVsNew; track row[0]) {
            <tr>
              <td>
                <code>{{ row[0] }}</code>
              </td>
              <td>
                <code>{{ row[1] }}</code>
              </td>
            </tr>
          }
        </tbody>
      </table>
      <p>
        Rozwiązanie: <strong>dać modelowi kontekst</strong>. Angular CLI ma do tego dwa wbudowane
        narzędzia.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">1. <code>ng generate ai-config</code> – pliki z regułami</h4>
      <pre>{{ aiConfigSnippet }}</pre>
      <p>
        Tworzy plik z regułami Angulara (best practices dla aktualnej wersji) oraz konfigurację
        serwera MCP dla wybranego narzędzia. Szczegóły:
        <a routerLink="/llm-context">Kontekst projektu dla LLM</a>.
      </p>
    </div>

    <div class="box content">
      <h4 class="title is-5">2. <code>ng mcp</code> – serwer MCP Angular CLI</h4>
      <p>
        <strong>MCP</strong> (Model Context Protocol) to standard, przez który agent AI woła
        zewnętrzne narzędzia. Angular CLI ma własny serwer MCP: agent może przeszukać aktualną
        dokumentację, pobrać best practices czy uruchomić build / testy.
      </p>
      <pre>{{ mcpSnippet }}</pre>
      <table class="table is-fullwidth is-striped is-narrow">
        <thead>
          <tr>
            <th>Narzędzie MCP</th>
            <th>Co daje agentowi</th>
          </tr>
        </thead>
        <tbody>
          @for (t of mcpTools; track t.name) {
            <tr>
              <td>
                <code>{{ t.name }}</code>
              </td>
              <td>{{ t.description }}</td>
            </tr>
          }
        </tbody>
      </table>
      <p class="help">
        Flagi: <code>--read-only</code> (tylko narzędzia bez zmian w projekcie),
        <code>--local-only</code> (bez internetu).
      </p>
    </div>

    <div class="message is-info">
      <div class="message-body">
        <strong>Bez MCP / dla dowolnego czatu:</strong> angular.dev udostępnia
        <code>llms.txt</code> (spis dokumentacji dla LLM) i <code>llms-full.txt</code> (pełna treść)
        – link w
        <a
          href="https://angular.dev/ai/develop-with-ai#providing-context-with-llmstxt"
          target="_blank"
          >Develop with AI → llms.txt</a
        >. Wklej / podlinkuj w czacie jako kontekst.
      </div>
    </div>
  `,
})
export class LlmIntroComponent {
  protected readonly oldVsNew: [string, string][] = [
    ['@NgModule({ declarations })', 'standalone (domyślnie)'],
    ['*ngIf / *ngFor', '@if / @for'],
    ['@Input() / @Output()', 'input() / output() / model()'],
    ['constructor(private http: HttpClient)', 'inject(HttpClient)'],
    ['zone.js + ręczne subscribe', 'signals, computed, resource'],
    ['Karma + Jasmine', 'Vitest'],
  ];

  protected readonly aiConfigSnippet = `ng generate ai-config --tool=claude-code
# CREATE CLAUDE.md
# CREATE .mcp.json

# --tool: claude-code | cursor | gemini-cli | open-ai-codex | vscode`;

  protected readonly mcpSnippet = `// .mcp.json (Claude Code) – wygenerowane przez ng g ai-config
{
  "mcpServers": {
    "angular-cli": {
      "command": "npx",
      "args": ["-y", "@angular/cli", "mcp"]
    }
  }
}`;

  protected readonly mcpTools: McpTool[] = [
    { name: 'get_best_practices', description: 'aktualne reguły pisania kodu Angular' },
    {
      name: 'search_documentation',
      description: 'wyszukiwanie w angular.dev (dla wersji z projektu)',
    },
    { name: 'list_projects', description: 'struktura workspace: aplikacje, biblioteki, ścieżki' },
    { name: 'run_target', description: 'uruchamia targety z angular.json, np. build, test, lint' },
    { name: 'devserver_start / _stop / _wait_for_build', description: 'sterowanie ng serve' },
    { name: 'onpush_zoneless_migration', description: 'plan migracji do OnPush / zoneless' },
    { name: 'ai_tutor', description: 'interaktywna nauka Angulara z AI' },
  ];
}
