import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ServerSideComparisonComponent } from './server-side-comparison.component';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { UsersService } from './users.service';
import { SharedModule } from '../../shared/shared.module';
import { UserDto } from './user-dto';

@Component({
  selector: 'app-data-from-server-side',
  template: `
    <app-source-file
      path="app/b-dependency-injection/data-from-server-side/data-from-server-side.component.ts"
    />
    <h2 class="is-3">Dane z serwera API</h2>
    <div>
      <p>
        Będziemy pobierać dane z serwera API. W tym celu użyjemy
        <code>provideHttpClient()</code> w konfiguracji aplikacji. Dzięki temu będziemy mogli
        korzystać z serwisu <code>HttpClient</code> umożliwiającego komunikację z serwerem API.
      </p>
      <p>
        <code>HttpClient</code> daje nam tylko dane albo błąd. Resztę robimy ręcznie: flagi
        ładowania i błędu, <code>subscribe</code>, anulowanie poprzedniego żądania i sprzątanie po
        zniszczeniu komponentu. Policz linie w klasie i porównaj z
        <code>/server-side-resource</code>.
      </p>
      <div class="panel is-link mt-6">
        <p class="panel-heading">Pobrani użytkownicy</p>
        @if (isLoading()) {
          <div class="panel-block">
            <progress class="progress is-small is-info" max="100"></progress>
          </div>
        } @else if (error(); as error) {
          <div class="panel-block has-text-danger">Błąd: {{ error.message }}</div>
        } @else {
          @for (user of users(); track user.id) {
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
          <button class="button is-link is-outlined is-fullwidth" (click)="loadUsers()">
            Pobierz ponownie
          </button>
        </div>
      </div>
      <app-server-side-comparison class="mt-5 is-block" current="http-client" />
    </div>
  `,
  imports: [SharedModule, ServerSideComparisonComponent],
  styles: ``,
})
export class DataFromServerSideComponent {
  // Korzystamy z Dependency Injection, aby uzyskać instancję UsersService.
  // Tutaj pokazane jest inne podejście do wstrzykiwania zależności, używając `inject` zamiast konstruktora.
  private readonly usersService = inject(UsersService);

  // 1. Stan trzymamy sami – trzy osobne pola.
  readonly users = signal<UserDto[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal<HttpErrorResponse | null>(null);

  // subskrypcja potrzebna do kontroli strumienia (cancel HTTP Request)
  private subscription?: Subscription;

  constructor() {
    // 2. Pierwsze pobranie odpalamy sami.
    this.loadUsers();

    // 3. Sprzątamy sami – żądanie w locie po opuszczeniu strony.
    inject(DestroyRef).onDestroy(() => this.subscription?.unsubscribe());
  }

  loadUsers() {
    // 4. Anulujemy sami poprzednie, niedokończone żądanie (szybkie klikanie w przycisk).
    this.subscription?.unsubscribe();

    // 5. Ustawiamy flagi sami: przed żądaniem…
    this.isLoading.set(true);
    this.error.set(null);

    this.subscription = this.usersService.getUsers().subscribe({
      // …i po nim – osobno dla sukcesu i dla błędu.
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(error);
        this.isLoading.set(false);
      },
    });
  }
}
