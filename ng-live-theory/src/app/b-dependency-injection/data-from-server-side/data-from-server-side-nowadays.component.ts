import { Component } from '@angular/core';
import { ServerSideComparisonComponent } from './server-side-comparison.component';
import { SharedModule } from '../../shared/shared.module';
import { injectUsersResource } from './users.resource';

@Component({
  selector: 'app-data-from-server-side-nowadays',
  template: `
    <app-source-file
      path="app/b-dependency-injection/data-from-server-side/data-from-server-side-nowadays.component.ts"
    />
    <app-source-file path="app/b-dependency-injection/data-from-server-side/users.resource.ts" />
    <h2 class="is-3">Dane z serwera API (httpResource)</h2>
    <div>
      <p>
        Ten sam widok co w <code>/server-side</code>, ale przez <code>httpResource()</code>. Stan
        ładowania, błąd i dane dostajemy gotowe jako sygnały: <code>isLoading()</code>,
        <code>error()</code>, <code>value()</code>. Bez RxJS, <code>async</code> i własnego typu
        stanu.
      </p>
      <p>
        <code>httpResource</code> opakowujemy w fabrykę <code>injectUsersResource()</code> (osobny
        plik): komponent nie zna URL-a ani typu odpowiedzi. Ponowne pobranie to po prostu
        <code>users.reload()</code>.
      </p>
      <div class="panel is-link mt-6">
        <p class="panel-heading">Pobrani użytkownicy</p>
        @if (users.isLoading()) {
          <div class="panel-block">
            <progress class="progress is-small is-info" max="100"></progress>
          </div>
        } @else if (users.error(); as error) {
          <div class="panel-block has-text-danger">Błąd: {{ error.message }}</div>
        } @else {
          @for (user of users.value(); track user.id) {
            <div class="panel-block">
              <span class="panel-icon">
                <i class="fas fa-user" aria-hidden="true"></i>
              </span>
              {{ user.name }} ({{ user.email }})
            </div>
          } @empty {
            <div class="panel-block">Brak użytkowników</div>
          }
        }
        <div class="panel-block">
          <button class="button is-link is-outlined is-fullwidth" (click)="users.reload()">
            Pobierz ponownie
          </button>
        </div>
      </div>
      <app-server-side-comparison class="mt-5 is-block" current="resource" />
    </div>
  `,
  imports: [SharedModule, ServerSideComparisonComponent],
  styles: ``,
})
export class DataFromServerSideNowadaysComponent {
  // Fabryka woła `httpResource` → musi być w kontekście wstrzykiwania (tu: inicjalizacja pola).
  readonly users = injectUsersResource();
}
