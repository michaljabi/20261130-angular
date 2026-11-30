import { Component } from '@angular/core';
import { SharedModule } from '../shared/shared.module';

interface Practice {
  title: string;
  items: string[];
}

@Component({
  selector: 'app-llm-good-practices',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/f-llm/llm-good-practices.component.ts" />
    <h2 class="is-3">Dobre praktyki pracy z agentami AI</h2>

    <div class="message is-warning">
      <div class="message-body">
        Agent to szybki, pewny siebie junior: pisze dużo, czasem zmyśla API. Odpowiedzialność za
        kod, który trafia do repo, zostaje po Twojej stronie.
      </div>
    </div>

    <div class="columns is-multiline">
      @for (p of practices; track p.title) {
        <div class="column is-half">
          <div class="box content" style="height: 100%">
            <h4 class="title is-5">{{ p.title }}</h4>
            <ul>
              @for (item of p.items; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </div>
        </div>
      }
    </div>
  `,
})
export class LlmGoodPracticesComponent {
  protected readonly practices: Practice[] = [
    {
      title: '1. Kontekst',
      items: [
        'Plik reguł w repo (AGENTS.md / CLAUDE.md) + serwer MCP Angular CLI.',
        'Wskaż konkretne pliki i istniejący wzorzec do naśladowania.',
        'Podaj wersję Angulara – inaczej dostaniesz styl sprzed lat.',
      ],
    },
    {
      title: '2. Małe kroki',
      items: [
        'Jedno zadanie na raz, np. „dodaj walidację email”, nie „zrób formularz”.',
        'Przy większej zmianie: najpierw plan, potem kod.',
        'Commit po każdym działającym kroku – łatwy powrót.',
      ],
    },
    {
      title: '3. Weryfikacja',
      items: [
        'Czytaj diff jak code review – każdą linię.',
        'Build, lint, testy po każdej zmianie (agent może je uruchomić sam).',
        'Nieznane API? Sprawdź w angular.dev – modele potrafią je wymyślić.',
      ],
    },
    {
      title: '4. Bezpieczeństwo',
      items: [
        'Nie wklejaj sekretów, haseł, danych klientów.',
        'Uważaj na komendy, które agent chce uruchomić (rm, push, instalacje).',
        'Nowa zależność z sugestii AI? Sprawdź, czy paczka istnieje i jest zaufana.',
      ],
    },
    {
      title: '5. Ucz się, nie kopiuj',
      items: [
        'Pytaj „dlaczego tak?” – wyjaśnienie bywa cenniejsze niż kod.',
        'Nie rozumiesz kodu → nie commituj go.',
        'Powtarzający się błąd agenta → nowa reguła w pliku kontekstu.',
      ],
    },
    {
      title: '6. Gdzie AI pomaga najbardziej',
      items: [
        'Testy, boilerplate, migracje (np. *ngIf → @if, @Input → input()).',
        'Wyjaśnianie cudzego kodu i komunikatów błędów.',
        'Szkice dokumentacji i opisów PR.',
      ],
    },
  ];
}
