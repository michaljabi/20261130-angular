import { Component, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { SharedModule } from '../shared/shared.module';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-signal-http-resource',
  imports: [SharedModule],
  template: `
    <app-source-file path="app/g-signals/signal-http-resource.ts" />
    <h2 class="is-3">Dane z API – <code>httpResource</code></h2>

    <div class="content">
      <p>
        <code>httpResource()</code> to GET jako sygnał. Podajesz funkcję z URL-em, a Angular sam:
      </p>
      <ul>
        <li>
          pobiera dane ponownie, gdy zmieni się sygnał użyty w URL-u (tu: <code>userId</code>),
        </li>
        <li>anuluje poprzednie, niedokończone żądanie (koniec z „wyścigiem” odpowiedzi),</li>
        <li>
          daje gotowe <code>value()</code>, <code>isLoading()</code>, <code>error()</code>: bez
          <code>subscribe</code> i ręcznych flag.
        </li>
      </ul>
      <p>
        Pod spodem to nadal <code>HttpClient</code>, więc interceptory i testy działają jak zwykle.
      </p>
    </div>

    <div class="box">
      <div class="is-flex is-align-items-center is-column-gap-3 mb-4">
        <button class="button" [disabled]="userId() <= 1" (click)="userId.update((id) => id - 1)">
          ←
        </button>
        <span class="title is-5 mb-0">Użytkownik #{{ userId() }}</span>
        <button class="button" [disabled]="userId() >= 10" (click)="userId.update((id) => id + 1)">
          →
        </button>
        <button class="button is-light is-small" (click)="user.reload()">reload</button>
      </div>

      @if (user.isLoading()) {
        <progress class="progress is-small is-info" max="100"></progress>
      } @else if (user.error()) {
        <p class="notification is-danger is-light">Błąd: {{ user.error()?.message }}</p>
      } @else if (user.hasValue()) {
        <p>
          <strong>{{ user.value().name }}</strong> – <code>{{ user.value().email }}</code>
        </p>
      }
    </div>

    <h3 class="is-4 mt-5">Kiedy co?</h3>
    <table class="table is-fullwidth is-striped">
      <thead>
        <tr>
          <th>Sytuacja</th>
          <th>Wybierz</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Odczyt danych do widoku, zależny od stanu (id, filtr, strona)</td>
          <td><code>httpResource</code></td>
        </tr>
        <tr>
          <td>Potrzebujesz loading / error w szablonie bez boilerplate'u</td>
          <td><code>httpResource</code></td>
        </tr>
        <tr>
          <td>Zapis: POST / PUT / DELETE, wysłanie formularza</td>
          <td><code>HttpClient</code> (resource może anulować lub powtórzyć żądanie)</td>
        </tr>
        <tr>
          <td>Żądanie „na kliknięcie”, jednorazowe, niepowiązane z widokiem</td>
          <td><code>HttpClient</code></td>
        </tr>
        <tr>
          <td>Operatory RxJS: retry, debounce, łączenie strumieni</td>
          <td><code>HttpClient</code> (albo <code>rxResource</code>)</td>
        </tr>
      </tbody>
    </table>
    <p class="help">Zasada: <strong>czytasz → resource, zmieniasz → HttpClient.</strong></p>
  `,
})
export class SignalHttpResource {
  readonly userId = signal(1);

  // URL czyta userId() → zmiana id = nowe żądanie (poprzednie zostaje anulowane).
  readonly user = httpResource<User>(
    () => `https://jsonplaceholder.typicode.com/users/${this.userId()}`,
  );
}
