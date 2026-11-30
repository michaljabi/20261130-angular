import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

// Ramka porównania pokazywana na obu stronach: /server-side i /server-side-resource.
@Component({
  selector: 'app-server-side-comparison',
  imports: [SharedModule, RouterLink],
  template: `
    <div class="notification is-warning is-light">
      <p class="title is-5 icon-text">
        <span class="icon"><fa-icon icon="scale-balanced" /></span>
        <span>Porównaj: ta sama funkcja, różna ilość pracy</span>
      </p>
      <p class="mb-3">
        Obie strony robią to samo: pobierają, pokazują ładowanie i błąd, mają ponowne pobranie.
        Różnica jest w tym, <strong>kto wykonuje pracę</strong>: Ty czy Angular.
      </p>

      <table class="table is-fullwidth is-narrow comparison">
        <thead>
          <tr>
            <th>Zadanie</th>
            <th [class.has-background-warning]="current() === 'http-client'">
              <span class="icon-text">
                <span class="icon has-text-danger"><fa-icon icon="hand" /></span>
                <span>HttpClient (ręcznie)</span>
              </span>
            </th>
            <th [class.has-background-warning]="current() === 'resource'">
              <span class="icon-text">
                <span class="icon has-text-success"><fa-icon icon="wand-magic-sparkles" /></span>
                <span>httpResource (Angular)</span>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows; track row.task) {
            <tr>
              <td>{{ row.task }}</td>
              <td>
                <code>{{ row.manual }}</code>
              </td>
              <td>
                <span class="icon has-text-success"><fa-icon icon="check" /></span>
                @if (row.resource) {
                  <code>{{ row.resource }}</code>
                } @else {
                  automatycznie
                }
              </td>
            </tr>
          }
        </tbody>
      </table>

      <p class="icon-text">
        <span class="icon"><fa-icon icon="arrow-right" /></span>
        @if (current() === 'http-client') {
          <span>
            Zobacz, jak to wygląda z resource:
            <a routerLink="/server-side-resource">Dane z serwera API (resource)</a>
          </span>
        } @else {
          <span>
            Zobacz, ile pracy to wymaga ręcznie:
            <a routerLink="/server-side">Dane z serwera API</a>
          </span>
        }
      </p>
    </div>
  `,
  styles: `
    /* Tabela w ramce: kolory z ramki (ciemny tekst na jasnym tle), niezależnie od motywu. */
    .comparison {
      background: transparent;
      color: inherit;
    }
    .comparison th,
    .comparison td {
      color: inherit;
      border-color: rgb(0 0 0 / 15%);
    }
    .comparison code {
      background: rgb(0 0 0 / 8%);
      color: #a3122e;
    }
  `,
})
export class ServerSideComparisonComponent {
  // Która strona jest teraz otwarta → ta kolumna jest podświetlona.
  readonly current = input.required<'http-client' | 'resource'>();

  protected readonly rows = [
    {
      task: 'Stan: dane / ładowanie / błąd',
      manual: '3 × signal() + set()',
      resource: 'value() / isLoading() / error()',
    },
    { task: 'Pierwsze pobranie', manual: 'loadUsers() w konstruktorze', resource: '' },
    { task: 'Ponowne pobranie', manual: 'loadUsers()', resource: 'reload()' },
    { task: 'Anulowanie poprzedniego żądania', manual: 'subscription.unsubscribe()', resource: '' },
    { task: 'Sprzątanie po zniszczeniu', manual: 'DestroyRef.onDestroy(...)', resource: '' },
  ];
}
